import {useNetInfo} from '@react-native-community/netinfo';
import {useFocusEffect} from '@react-navigation/core';
import moment from 'moment';
import React, {useCallback} from 'react';
import {useEffect, useMemo, useReducer, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  all,
  commonCat,
  customCat,
  favCat,
  packageCat,
  restCat,
} from '~/constants';
import {formatDate3, groupBy} from '~/functions';
import {navigate, goBack} from '~/navigation/Methods';
import {getDatadb} from '~/services/sqllite/db';
import {getServerSideProps} from '~/services/supabase/diet';
import {table} from '~/services/supabase/tableName';
import {RootState} from '~/store';
import {customFoodTempModel} from '~/store/customFoodTemp/customFoodTempSlice';
import {dietModel, setAddValue} from '~/store/diet/dietSlice';
import {addFavFood, removeFavFood} from '~/store/favFood/favFoodSlice';
import {weeklyChekinModel} from '~/store/weeklyChekin/weeklyChekinSlice';
import uuid from 'react-native-uuid';
import {
  saveDietDB,
  syncDeletedFavFood,
  syncFavFood,
} from '~/functions/savaDataDiet';

export const useDiet = () => {
  const data = useSelector((state: RootState) => state?.diet.value);

  const dataOnboarding = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );
  const {targetWeight, weight, created_at, id} = dataOnboarding;
  const [showEndDiet, setShowEndDiet] = useState(false);
  const [showEndMyDiet, setShowEndMyDiet] = useState(false);
  const [dataWeeklyChekin, setDataWeeklyChekin] = useState<weeklyChekinModel[]>(
    [],
  );
  const [dataWeeklyItems, setDataWeeklyItems] = useState<
    {y: number | null; x: string}[]
  >([]);

  const {mu} = useSelector((state: RootState) => state?.user?.value);

  const [weightLoss, setWeightLoss] = useState<number>();
  const [isBlur, setBlur] = useState(false);
  useEffect(() => {
    const handleData = async () => {
      const weeklyCheckins = await getDatadb(
        `${table.weekly_checkin}`,
        `WHERE onboardingId = '${id}'`,
      );
      if (Array.isArray(weeklyCheckins) && weeklyCheckins.length > 0) {
        setDataWeeklyChekin(
          weeklyCheckins.sort(
            (a, b) =>
              new Date(a.created_at).getTime() -
              new Date(b.created_at).getTime(),
          ),
        );
      }
    };
    handleData();
  }, [id]);
  useEffect(() => {
    if (!dataOnboarding || !dataOnboarding.dietStartDate) {
      return;
    }
    const formatStartDate = formatDate3(dataOnboarding.dietStartDate);
    let dataWeekly = [
      {
        y: weight,
        x: moment(created_at).format('MMMM DD'),
      },
    ];
    dataWeeklyChekin?.forEach(element => {
      dataWeekly.push({
        y: element.weight,
        x: moment(formatStartDate).format('MMMM DD'),
      });
    });
    const numWeeks = dataOnboarding?.dietEndDate?.split('~')[1].split(' ')[0];
    const now = new Date(formatStartDate);
    const year = new Date(
      now.setDate(now.getDate() + numWeeks * 7),
    ).getFullYear();
    const formatEndDate = formatDate3(
      dataOnboarding?.dietEndDate?.split('(')[0] + ',' + year,
    );
    dataWeekly.push({
      y: Number(targetWeight) || 0,
      x: moment(formatEndDate).format('MMMM DD'),
    });
    setDataWeeklyItems(dataWeekly);
    if (dataWeekly.length > 0) {
      const weightLossItems =
        (dataWeekly[0].y || 0) -
        dataWeekly
          .map(item => {
            return item.y || 0;
          })
          .reduce((prev, curr) => (prev.y < curr.y ? prev : curr));
      setWeightLoss(weightLossItems);
    }
  }, [created_at, dataOnboarding, dataWeeklyChekin, targetWeight, weight]);
  const dateToday = moment(new Date()).format('ddd MMM DD, yyyy');
  const dataToday = useMemo(() => {
    return data.filter(p => p.day === dateToday);
  }, [data, dateToday]);
  const afterTodayDatas = useMemo(() => {
    return data.filter(p => p.index <= dataToday[dataToday.length - 1]?.index);
  }, [data, dataToday]);
  const afterTodayByFoodDatas = useMemo(() => {
    return afterTodayDatas.filter(p => p.food != null && p.food !== '');
  }, [afterTodayDatas]);
  const longestDatas = useMemo(() => {
    return data.filter(
      p =>
        p.food != null &&
        p.food !== '' &&
        Math.abs(p.fat - p.fatT) <= 5 &&
        Math.abs(p.protein - p.proteinT) <= 5 &&
        Math.abs(p.carbs - p.carbsT) <= 5,
    );
  }, [data]);
  const allDays = useMemo(() => {
    return [
      ...new Set(
        data
          .filter(p => !p.isDelete)
          .slice()
          .sort((a, b) => a.index - b.index)
          .map(function (item) {
            return item['day'];
          }),
      ),
    ];
  }, [data]);
  const todayIndex = useMemo(() => {
    return allDays.findIndex(p => p === dateToday);
  }, [allDays, dateToday]);
  const cmplatedDays = useMemo(() => {
    return allDays.filter((p, index) => index < todayIndex);
  }, [allDays, todayIndex]);

  return {
    setBlur,
    longestDatas,
    afterTodayByFoodDatas,
    afterTodayDatas,
    weight,
    targetWeight,
    mu,
    weightLoss,
    data,
    dataWeeklyChekin,
    dataWeeklyItems,
    cmplatedDays,
    allDays,
    setShowEndDiet,
    showEndDiet,
    setShowEndMyDiet,
    showEndMyDiet,
    isBlur,
  };
};
interface Props {
  setShowThreeOption: (val: boolean) => void;
}
export const useDietDay = (props: Props) => {
  const bottomSheetRef = useRef(null);
  const [selectedMeal, setSelectedMeal] = useState<dietModel | null>(null);
  const [showEditDiet, setShowEditDiet] = useState(false);
  const [showAddCombo, setShowAddCombo] = useState(false);
  const [showUpdateWeeklychekin, setShowUpdateWeeklychekin] = useState(false);
  const [isScroll, setIsScroll] = useState(false);
  const data = useSelector((state: RootState) => state?.diet.value);
  const {workoutTime, sleepTime, busyTime} = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );
  const allDays = useMemo(() => {
    return [
      ...new Set(
        data
          .filter(p => !p.isDelete)
          .slice()
          .sort((a, b) => a.index - b.index)
          .map(function (item) {
            return item['day'];
          }),
      ),
    ];
  }, [data]);
  const dateToday = moment(new Date()).format('ddd MMM DD, yyyy');
  const [Event, updateEvent] = useReducer(
    (
      prev: {
        index: number;
        listData: dietModel[];
        sumFatT: number;
        sumProteinT: number;
        sumCarbsT: number;
        sumFat: number;
        sumProtein: number;
        sumCarbs: number;
        wakeUpTime: string;
        sleepTime: string;
        workoutStartTime: string;
        workoutEndTime: string;
        busyStartTime: string;
        busyEndTime: string;
      },
      next: {
        index?: number;
        listData?: dietModel[];
        sumFatT?: number;
        sumProteinT?: number;
        sumCarbsT?: number;
        sumFat?: number;
        sumProtein?: number;
        sumCarbs?: number;
        wakeUpTime?: string;
        sleepTime?: string;
        workoutStartTime?: string;
        workoutEndTime?: string;
        busyStartTime?: string;
        busyEndTime?: string;
      },
    ) => {
      return {...prev, ...next};
    },
    {
      index: allDays.find(p => p === dateToday)
        ? allDays.findIndex(p => p === dateToday)
        : 0,
      listData: [],
      sumFatT: 0,
      sumProteinT: 0,
      sumCarbsT: 0,
      sumFat: 0,
      sumProtein: 0,
      sumCarbs: 0,
      wakeUpTime: '',
      sleepTime: '',
      workoutStartTime: '',
      workoutEndTime: '',
      busyStartTime: '',
      busyEndTime: '',
    },
  );
  React.useEffect(() => {
    const dayC = allDays[Event.index]?.split(' ')[0];
    const sleepTimeDay =
      sleepTime &&
      JSON.parse(sleepTime)?.find(p => p.selectDays.includes(dayC));
    const workoutTimeDay =
      workoutTime &&
      JSON.parse(workoutTime).find(p => p.selectDays.includes(dayC));
    const busyTimeDay =
      busyTime && JSON.parse(busyTime).find(p => p.selectDays.includes(dayC));
    const items = data.filter(
      p => p.day === allDays[Event.index] && !p.isDelete,
    );
    updateEvent({
      sumProteinT: items
        .map(item => item.proteinT)
        .reduce((prev, next) => prev + next),
      sumFatT: items.map(item => item.fatT).reduce((prev, next) => prev + next),
      sumCarbsT: items
        .map(item => item.carbsT)
        .reduce((prev, next) => prev + next),

      sumProtein: items
        .map(item => (item.protein ? item.protein : 0))
        .reduce((prev, next) => prev + next),
      sumFat: items
        .map(item => (item.fat ? item.fat : 0))
        .reduce((prev, next) => prev + next),
      sumCarbs: items
        .map(item => (item.carbs ? item.carbs : 0))
        .reduce((prev, next) => prev + next),
      listData: items.sort((a, b) => a.index - b.index),
      wakeUpTime: sleepTimeDay?.timeEnd,
      sleepTime: sleepTimeDay?.timeStart,
      workoutStartTime: workoutTimeDay && workoutTimeDay.timeStart,
      workoutEndTime: workoutTimeDay && workoutTimeDay.timeEnd,
      busyStartTime: busyTimeDay && busyTimeDay.timeStart,
      busyEndTime: busyTimeDay && busyTimeDay.timeEnd,
    });
  }, [Event.index, allDays, busyTime, data, sleepTime, workoutTime]);
  useFocusEffect(
    React.useCallback(() => {
      return () => bottomSheetRef.current?.forceClose();
    }, []),
  );
  const mealPress = useCallback(
    (item: dietModel, indexItem: number) => {
      const index = indexItem + 1;
      const daySelected = allDays[Event.index];
      const newItem = {...item, index, daySelected};
      setSelectedMeal(newItem);
      if (item.food) {
        setShowEditDiet(true);
        props.setShowThreeOption(false);
      } else {
        bottomSheetRef?.current?.present();
      }
    },
    [Event.index, allDays, props],
  );
  const editMeal = useCallback(() => {
    if (selectedMeal?.food) {
      navigate('FoodRoot', {
        screen: 'FoodScreen',
        params: {
          selectedMeal: selectedMeal,
          items: JSON.parse(selectedMeal?.food),
          name: `Meal ${selectedMeal?.index}`,
        },
      });
    }
    setTimeout(() => {
      setShowEditDiet(false);
      props.setShowThreeOption(true);
    }, 500);
  }, [props, selectedMeal]);
  const comboMeal = useCallback(() => {
    setShowEditDiet(false);
    props.setShowThreeOption(false);
    setTimeout(() => {
      setShowAddCombo(true);
    }, 200);
  }, [props]);

  const handleScroll = useCallback((event: any) => {
    if (event.nativeEvent.contentOffset.y <= 0) {
      setIsScroll(false);
    } else {
      setIsScroll(true);
    }
  }, []);
  const checkWarning = useMemo(() => {
    return (
      Event.sumProteinT < Event.sumProtein ||
      Event.sumFatT < Event.sumFat ||
      Event.sumCarbsT < Event.sumCarbs
    );
  }, [
    Event.sumCarbs,
    Event.sumCarbsT,
    Event.sumFat,
    Event.sumFatT,
    Event.sumProtein,
    Event.sumProteinT,
  ]);
  return {
    showEditDiet,
    showAddCombo,
    Event,
    handleScroll,
    data,
    mealPress,
    checkWarning,
    bottomSheetRef,
    isScroll,
    showUpdateWeeklychekin,
    setShowUpdateWeeklychekin,
    selectedMeal,
    comboMeal,
    editMeal,
    setShowEditDiet,
    setShowAddCombo,
    allDays,
    updateEvent,
  };
};
interface PropsMacro {
  route: any;
}
export const useMoveMacro = (props: PropsMacro) => {
  const netInfo = useNetInfo();
  const selectedMeal = props.route?.params?.selectedMeal;
  const [items, setItems] = useState<dietModel[]>(
    props.route?.params?.items.sort(
      (a: {index: number}, b: {index: number}) => a.index - b.index,
    ),
  );
  let data = useSelector((state: RootState) => state?.diet.value);
  const [isScroll, setIsScroll] = useState(false);
  const dispatch = useDispatch();
  const [Event, updateEvent] = useReducer(
    (
      prev: {
        sumFatT: number;
        sumProteinT: number;
        sumCarbsT: number;
        sumFatC: number;
        sumProteinC: number;
        sumCarbsC: number;
        ItemsC: dietModel[];
        isSaveDBItems: boolean;
      },
      next: {
        sumFatT?: number;
        sumProteinT?: number;
        sumCarbsT?: number;
        sumFatC?: number;
        sumProteinC?: number;
        sumCarbsC?: number;
        ItemsC?: dietModel[];
        isSaveDBItems?: boolean;
      },
    ) => {
      return {...prev, ...next};
    },
    {
      sumFatT: 0,
      sumProteinT: 0,
      sumCarbsT: 0,
      sumFatC: 0,
      sumProteinC: 0,
      sumCarbsC: 0,
      ItemsC: [],
      isSaveDBItems: false,
    },
  );
  React.useEffect(() => {
    const allItems = props.route?.params?.items.map((obj: any) =>
      selectedMeal.id === obj.id
        ? {...obj, proteinT: 0, fatT: 0, carbsT: 0}
        : obj,
    );
    const sumProteinItem = items
      .map((item: {proteinT: number}) => item.proteinT)
      .reduce((prev: number, next: number) => prev + next);
    const sumFatItem = items
      .map((item: dietModel) => item.fatT)
      .reduce((prev: number, next: number) => prev + next);
    const sumCarbsItem = items
      .map(item => item.carbsT)
      .reduce((prev, next) => prev + next);
    updateEvent({
      sumProteinT: sumProteinItem,
      sumFatT: sumFatItem,
      sumCarbsT: sumCarbsItem,
      sumProteinC: sumProteinItem - selectedMeal.proteinT,
      sumFatC: sumFatItem - selectedMeal.fatT,
      sumCarbsC: sumCarbsItem - selectedMeal.carbsT,
      ItemsC: allItems,
      isSaveDBItems: false,
    });
  }, [
    items,
    props.route?.params?.items,
    selectedMeal.carbsT,
    selectedMeal.fatT,
    selectedMeal.id,
    selectedMeal.proteinT,
  ]);
  const submit = useCallback(() => {
    if (
      Event.sumCarbsC <= Event.sumCarbsT &&
      Event.sumProteinC <= Event.sumProteinT &&
      Event.sumFatC <= Event.sumFatT
    ) {
      let dataRes;
      for (let index = 0; index < Event.ItemsC.length; index++) {
        dataRes = data.map(obj =>
          obj.id === Event.ItemsC[index].id
            ? {
                ...obj,
                proteinT: Event.ItemsC[index].proteinT,
                fatT: Event.ItemsC[index].fatT,
                carbsT: Event.ItemsC[index].carbsT,
                isDelete:
                  Event.ItemsC[index].proteinT === 0 &&
                  Event.ItemsC[index].fatT === 0 &&
                  Event.ItemsC[index].carbsT === 0,
                isSaveDB: false,
              }
            : obj,
        );
      }
      const dataSort = dataRes?.sort((a, b) => a.index - b.index);
      dispatch(setAddValue(dataSort));
      updateEvent({
        isSaveDBItems: true,
      });
      setTimeout(() => {
        props.route.params?.isGoBack
          ? goBack()
          : navigate('DietRoot', {
              screen: 'DietScreen',
              params: {
                selectedMeal: selectedMeal,
                items: props.route?.params?.dataFood,
                name: `Meal ${selectedMeal?.index}`,
              },
            });
      }, 1000);
    }
  }, [
    Event.ItemsC,
    Event.sumCarbsC,
    Event.sumCarbsT,
    Event.sumFatC,
    Event.sumFatT,
    Event.sumProteinC,
    Event.sumProteinT,
    data,
    dispatch,
    props.route.params?.dataFood,
    props.route.params?.isGoBack,
    selectedMeal,
  ]);
  React.useEffect(() => {
    if (
      Event.isSaveDBItems &&
      netInfo.isConnected &&
      netInfo.isInternetReachable
    ) {
      saveDietDB();
    }
  }, [Event.isSaveDBItems, netInfo.isConnected, netInfo.isInternetReachable]);
  const checkSave = useMemo(() => {
    return (
      Event.sumCarbsC === Event.sumCarbsT &&
      Event.sumProteinC === Event.sumProteinT &&
      Event.sumFatC === Event.sumFatT
    );
  }, [
    Event.sumCarbsC,
    Event.sumCarbsT,
    Event.sumFatC,
    Event.sumFatT,
    Event.sumProteinC,
    Event.sumProteinT,
  ]);
  const handleScroll = useCallback((event: any) => {
    if (event.nativeEvent.contentOffset.y <= 0) {
      setIsScroll(false);
    } else {
      setIsScroll(true);
    }
  }, []);
  return {
    Event,
    checkSave,
    items,
    handleScroll,
    selectedMeal,
    setItems,
    updateEvent,
    submit,
    isScroll,
  };
};

interface FoodItem {
  item_name: string;
  brand_name: string;
  item_id: number;
  id: string;
  images: string;
  fat: number;
  carb: number;
  protein: number;
  fat_grams: number;
  carb_grams: number;
  protein_grams: number;
  isActive: boolean;
  category: number;
  servingS: string;
  sculp_foods: string;
  isFav?: boolean;
}
interface CustomFoodItem extends customFoodTempModel {
  isFav?: boolean;
}

export const useFoodData = ({
  category,
  searchTxt,
  sortBy,
  direction,
  selectedMeal,
  setBlur,
  itemsSelected,
}: {
  category: number;
  searchTxt?: string;
  sortBy?: number;
  direction?: number;
  selectedMeal: dietModel;
  setBlur: (value: boolean) => void;
  itemsSelected?: FoodItem[] | CustomFoodItem[];
}) => {
  const netInfo = useNetInfo();
  const dispatch = useDispatch();
  const [restD, setRestD] = useState<FoodItem[] | CustomFoodItem[]>([]);
  const [filterData, setFilterData] = useState<FoodItem[] | CustomFoodItem[]>(
    [],
  );
  const [listItemSelected, setListItemSelected] = useState<
    FoodItem[] | CustomFoodItem[]
  >(itemsSelected && itemsSelected.length > 0 ? itemsSelected : []);
  const favouritList = useSelector(
    (state: RootState) => state?.favFood.favList,
  );
  const CustomFoodState = useSelector(
    (state: RootState) => state?.customFoodTemp?.value,
  );
  const {userId} = useSelector((state: RootState) => state?.user?.value);

  const [countItem, setCountItem] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [loadMore, setLoadMore] = useState(false);
  const [page, setPage] = useState(0);

  const getTableNJoin = useCallback(
    (tableType?: number) => {
      let tableN;
      let joinTable = '';
      let filter;
      if (category === restCat || tableType === 0) {
        tableN = table.RestaurantFood;
        joinTable = ',RestaurantBrandV3(name,logo)';
      } else if (category === packageCat || tableType === 1) {
        tableN = table.GroceryFood;
        joinTable = ',GroceryBrandV3(name)';

        // joinTable = ',thumbnail,GroceryBrandV3(name)'; //,logo
      } else if (category < packageCat || tableType === 2) {
        tableN = table.CommonFood;
        joinTable = '';

        filter =
          category === 0 || tableType === 2
            ? null
            : `${
                category === 2
                  ? '1,2,3,4'
                  : category === 3
                  ? '5,6'
                  : category === 4
                  ? '7,8'
                  : '0'
              }`;
      } else if (category === customCat) {
        //fetchcustom
        // result = await fetchSculp();
      }
      return {
        tableN: tableN,
        joinTable: joinTable,
        filter: filter,
      };
    },
    [category],
  );

  const fetchDataServer = useCallback(
    async ({tableType, afterPage}: {tableType?: number; afterPage: number}) => {
      const {tableN, joinTable, filter} = getTableNJoin(tableType);

      let itemsFavouritList;
      if (tableType != null) {
        itemsFavouritList = groupBy(
          favouritList.filter(p => !p.isDeleted),
          'tableName',
        );
      }
      const result = await getServerSideProps(
        afterPage,
        tableN,
        joinTable,
        searchTxt,
        sortBy,
        direction,
        tableType != null
          ? tableType === 0
            ? itemsFavouritList['RestaurantFoodV3']?.map(item => {
                return item.tableId;
              })
            : tableType === 1
            ? itemsFavouritList['GroceryFoodV3']?.map(item => {
                return item.tableId;
              })
            : itemsFavouritList['CommonFoodV3']?.map(item => {
                return item.tableId;
              })
          : null,
        filter,
      );
      return result;
    },
    [direction, favouritList, getTableNJoin, searchTxt, sortBy],
  );
  const ListDataFormat = useCallback(
    (data: any[], isFav: boolean) => {
      let resData: FoodItem[] = [];
      let resDataFav: FoodItem[] = [];
      data?.map(i => {
        const itemCategory = i.category ? i.category : category;
        const sculpCat = itemCategory < packageCat ? true : false;
        const dataItem = {
          item_name: sculpCat ? i?.food_name : i?.item_name,
          brand_name:
            itemCategory === restCat
              ? i?.RestaurantBrandV3?.name
              : itemCategory === packageCat
              ? i?.GroceryBrandV3?.name
              : itemCategory === commonCat
              ? ''
              : 'Sculp',
          item_id: sculpCat ? i?.id : i.item_id,
          id: i?.id,
          images:
            itemCategory === restCat
              ? i?.RestaurantBrandV3?.logo
              : itemCategory === packageCat
              ? i?.thumbnail
              : i?.logo,
          fat: i?.nf_total_fat || 0,
          carb: i?.nf_total_carbohydrate || 0,
          protein: i?.nf_protein || 0,
          fat_grams:
            parseFloat(
              (i?.nf_total_fat / i?.serving_weight_grams).toFixed(5),
            ) || 0,
          carb_grams:
            parseFloat(
              (i?.nf_total_carbohydrate / i?.serving_weight_grams).toFixed(5),
            ) || 0,
          protein_grams:
            parseFloat((i?.nf_protein / i?.serving_weight_grams).toFixed(5)) ||
            0,
          isActive: false,
          category: itemCategory,
          servingS: i?.serving_weight_grams,
          sculp_foods: i?.sculp_foods,
          isFav: false,
        };
        const exist = favouritList?.find(
          p =>
            !p.isDeleted &&
            p.tableId === dataItem.id &&
            p.tableName ===
              (itemCategory === restCat
                ? table.RestaurantFood
                : itemCategory === packageCat
                ? table.GroceryFood
                : table.CommonFood),
        );
        dataItem['isFav'] = (exist ? true : false) || isFav;
        resDataFav.push(dataItem);
      });

      return resDataFav.concat(resData);
    },
    [category, favouritList],
  );
  const handleData = useCallback(
    async (afterPage: number) => {
      let result: any;
      let resData: FoodItem[] = [];
      setBlur(false);
      if (category === favCat) {
        const itemsFavouritList = groupBy(
          favouritList.filter(p => !p.isDeleted),
          'tableName',
        );
        let itemsFav = [];
        if (itemsFavouritList['RestaurantFoodV3']?.length > 0) {
          const res1 = await fetchDataServer({
            tableType: 0,
            afterPage: afterPage,
          });
          const newItems = res1.data.map(item => {
            const rescCategory = restCat;
            return {...item, rescCategory};
          });
          itemsFav.push(...newItems);
        }
        if (itemsFavouritList['GroceryFoodV3']?.length > 0) {
          const res1 = await fetchDataServer({
            tableType: 1,
            afterPage: afterPage,
          });
          const newItems = res1.data.map(item => {
            const packageCategory = packageCat;
            return {...item, packageCategory};
          });
          itemsFav.push(...newItems);
        }
        if (itemsFavouritList['CommonFoodV3']?.length > 0) {
          const res1 = await fetchDataServer({
            tableType: 2,
            afterPage: afterPage,
          });
          const newItems = res1.data.map(item => {
            const allCategory = all;
            return {...item, allCategory};
          });
          itemsFav.push(...newItems);
        }

        if (itemsFav.length > 0) {
          resData = ListDataFormat(itemsFav, true);
          if (!loadMore) {
            setRestD(resData);
          }
          setFilterData(resData);
          setLoaded(true);
        } else {
          setRestD([]);
          setFilterData([]);
          setLoaded(true);
        }
      } else {
        if (category !== customCat && category !== favCat) {
          result = await fetchDataServer({afterPage: afterPage});
        }
        if (result?.count) {
          setCountItem(result?.count);
        }
        if (category === customCat) {
          const resDataCustomFood = [...CustomFoodState];
          if (!result?.data) {
            if (!loadMore) {
              setRestD([...resDataCustomFood]);
            }
            setFilterData([...resDataCustomFood]);
          }
        }
        if (result?.data) {
          const data = result?.data || [];
          if (data) {
            resData = ListDataFormat(data, false);
          }
        }
        if (!loadMore) {
          setRestD(resData);
        }
        setFilterData(resData);
      }

      setLoaded(true);
      setLoadMore(false);
    },
    [
      CustomFoodState,
      ListDataFormat,
      category,
      favouritList,
      fetchDataServer,
      loadMore,
      setBlur,
    ],
  );
  useEffect(() => {
    if (loadMore) {
      setLoaded(false);
      handleData(0);
    }
  }, [handleData, loadMore]);
  useEffect(() => {
    setLoadMore(false);
    setLoaded(false);
    handleData(0);
  }, [handleData]);
  useEffect(() => {
    if (category === customCat) {
      handleData(0);
    }
  }, [category, handleData]);
  const changeToFav = React.useCallback(
    (item: FoodItem) => {
      let itemFav = restD?.find(
        p => p.item_id === item.item_id && item.category === p.category,
      );
      if (!itemFav?.isFav) {
        const id = uuid.v4();
        dispatch(
          addFavFood({
            tableId: item?.id,
            tableName:
              item.category === restCat
                ? table.RestaurantFood
                : item.category === packageCat
                ? table.GroceryFood
                : table.CommonFood,
            isDeleted: false,
            isSaveDB: false,
            id: id,
          }),
        );
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncFavFood(
            {
              tableId: item?.id,
              tableName:
                item.category === restCat
                  ? table.RestaurantFood
                  : item.category === packageCat
                  ? table.GroceryFood
                  : table.CommonFood,
              id: id.toString(),
              isDeleted: false,
              isSaveDB: false,
            },
            userId,
          );
        }
      }
      if (itemFav?.isFav) {
        const itemFavFood = favouritList.find(
          p =>
            !p.isDeleted &&
            p.tableId === item?.id &&
            p.tableName ===
              (item.category === restCat
                ? table.RestaurantFood
                : item.category == packageCat
                ? table.GroceryFood
                : table.CommonFood),
        );
        dispatch(removeFavFood(itemFavFood?.id));
        if (
          netInfo.isConnected &&
          netInfo.isInternetReachable &&
          itemFavFood?.id
        ) {
          syncDeletedFavFood(itemFavFood?.id);
        }
      }

      const index = restD.findIndex(
        p => p.item_id === item.item_id && item.category === p.category,
      );
      restD[index].isFav = !restD[index].isFav;
      setRestD([...restD] as FoodItem[] | CustomFoodItem[]);
      setFilterData([...restD] as FoodItem[] | CustomFoodItem[]);
    },
    [
      dispatch,
      favouritList,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      restD,
      userId,
    ],
  );
  const addselectFood = ({
    item,
    isActive,
  }: {
    item: FoodItem | CustomFoodItem;
    isActive: boolean;
  }) => {
    if (isActive) {
      setListItemSelected(
        listItemSelected.filter(
          p => !(p.item_id === item.item_id && item.category === p.category),
        ),
      );
    } else {
      setListItemSelected([...listItemSelected, item] as
        | FoodItem[]
        | CustomFoodItem[]);
    }
  };

  const fetchMoreData = React.useCallback(() => {
    if (countItem > 1000 && page < countItem / 1000) {
      setPage(page + 1);
      handleData(page + 1);
    }
  }, [countItem, handleData, page]);

  const addFoods = () => {
    navigate('FoodRoot', {
      screen: 'FoodScreen',
      params: {
        selectedMeal: selectedMeal,
        items: listItemSelected.filter(
          (value, index, self) =>
            index ===
            self.findIndex(
              t => t.item_id === value.item_id && t.category === value.category,
            ),
        ),
        name: `Meal ${selectedMeal?.index || ''}`,
      },
    });
  };
  return {
    loaded,
    filterData,
    changeToFav,
    addselectFood,
    fetchMoreData,
    setLoadMore,
    loadMore,
    page,
    listItemSelected,
    setListItemSelected,
    addFoods,
  };
};
