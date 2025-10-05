import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  all,
  customCat,
  packageCat,
  restCat,
  favCat,
  commonCat,
} from '~/constants';
import {getFavServerSide, getServerSideProps} from '~/services/supabase/diet';
import {table} from '~/services/supabase/tableName';
import {addFavFood, removeFavFood} from '~/store/favFood/favFoodSlice';
import {useNetInfo} from '@react-native-community/netinfo';
import {groupBy} from '~/functions';
import uuid from 'react-native-uuid';
import {navigate} from '~/navigation/Methods';
import {syncDeletedFavFood, syncFavFood} from '~/functions/savaDataDiet';

export default function index(
  category,
  searchTxt,
  sortBy,
  direction,
  selectedMeal,
  setBlur,
  itemsSelected,
) {
  const netInfo = useNetInfo();
  const dispatch = useDispatch();
  const [restD, setRestD] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [listItemSelected, setListItemSelected] = useState(
    itemsSelected && itemsSelected.length > 0 ? itemsSelected : [],
  );
  const favouritList = useSelector(state => state?.favFood.favList);
  const CustomFoodState = useSelector(state => state?.customFoodTemp?.value);
  const {userId} = useSelector(state => state?.user?.value);

  const [countItem, setCountItem] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [loadMore, setLoadMore] = useState(false);
  const [page, setPage] = useState(0);
  useEffect(() => {
    if (loadMore) {
      setLoaded(false);
      handleData(0);
    }
  }, [loadMore]);
  useEffect(() => {
    setLoadMore(false);
    setLoaded(false);
    handleData(0);
  }, [category, sortBy, direction, searchTxt]);
  useEffect(() => {
    if (category == customCat) {
      handleData(0);
    }
  }, [CustomFoodState]);
  const getTableNJoin = tableType => {
    let tableN;
    let joinTable = '';
    let filter;
    if (category == restCat || tableType == 0) {
      tableN = table.RestaurantFood;
      joinTable = ',RestaurantBrandV3(name,logo)';
    } else if (category == packageCat || tableType == 1) {
      tableN = table.GroceryFood;
      joinTable = ',GroceryBrandV3(name)';

      // joinTable = ',thumbnail,GroceryBrandV3(name)'; //,logo
    } else if (category < packageCat || tableType == 2) {
      tableN = table.CommonFood;
      joinTable = '';

      filter =
        category == 0 || tableType == 2
          ? null
          : `${
              category == 2
                ? '1,2,3,4'
                : category == 3
                ? '5,6'
                : category == 4
                ? '7,8'
                : '0'
            }`;
    } else if (category == customCat) {
      //fetchcustom
      // result = await fetchSculp();
    }
    return {
      tableN: tableN,
      joinTable: joinTable,
      filter: filter,
    };
  };
  const fetchFavServer = async () => {
    const {tableN, joinTable, filter} = getTableNJoin();
    const result = await getFavServerSide(
      tableN,
      joinTable,
      searchTxt,
      sortBy,
      direction,
      favouritList,
    );
    return result;
  };

  const fetchDataServer = async ({
    tableType,
    afterPage,
  }: {
    tableType?: number;
    afterPage: number;
  }) => {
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
        ? tableType == 0
          ? itemsFavouritList['RestaurantFoodV3']?.map(item => {
              return item.tableId;
            })
          : tableType == 1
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
  };
  const ListDataFormat = (data, isFav) => {
    let resData: any = [];
    let resDataFav: any = [];
    data?.map(i => {
      const itemCategory = i.category ? i.category : category;
      const sculpCat = itemCategory < packageCat ? true : false;
      const dataItem = {
        item_name: sculpCat ? i?.food_name : i?.item_name,
        brand_name:
          itemCategory == restCat
            ? i?.RestaurantBrandV3?.name
            : itemCategory == packageCat
            ? i?.GroceryBrandV3?.name
            : itemCategory == commonCat
            ? ''
            : 'Sculp',
        item_id: sculpCat ? i?.id : i.item_id,
        id: i?.id,
        images:
          itemCategory == restCat
            ? i?.RestaurantBrandV3?.logo
            : itemCategory == packageCat
            ? i?.thumbnail
            : i?.logo,
        fat: i?.nf_total_fat || 0,
        carb: i?.nf_total_carbohydrate || 0,
        protein: i?.nf_protein || 0,
        fat_grams:
          parseFloat((i?.nf_total_fat / i?.serving_weight_grams).toFixed(5)) ||
          0,
        carb_grams:
          parseFloat(
            (i?.nf_total_carbohydrate / i?.serving_weight_grams).toFixed(5),
          ) || 0,
        protein_grams:
          parseFloat((i?.nf_protein / i?.serving_weight_grams).toFixed(5)) || 0,
        isActive: false,
        category: itemCategory,
        servingS: i?.serving_weight_grams,
        sculp_foods: i?.sculp_foods,
      };
      const exist = favouritList?.find(
        p =>
          !p.isDeleted &&
          p.tableId == dataItem.id &&
          p.tableName ==
            (itemCategory == restCat
              ? table.RestaurantFood
              : itemCategory == packageCat
              ? table.GroceryFood
              : table.CommonFood),
      );
      dataItem['isFav'] = (exist ? true : false) || isFav;
      resDataFav.push(dataItem);
    });

    return resDataFav.concat(resData);
  };
  const handleData = async afterPage => {
    let result: any;
    let resData = [];
    setBlur(false);
    if (category == favCat) {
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
          const category = restCat;
          return {...item, category};
        });
        itemsFav.push(...newItems);
      }
      if (itemsFavouritList['GroceryFoodV3']?.length > 0) {
        const res1 = await fetchDataServer({
          tableType: 1,
          afterPage: afterPage,
        });
        const newItems = res1.data.map(item => {
          const category = packageCat;
          return {...item, category};
        });
        itemsFav.push(...newItems);
      }
      if (itemsFavouritList['CommonFoodV3']?.length > 0) {
        const res1 = await fetchDataServer({
          tableType: 2,
          afterPage: afterPage,
        });
        const newItems = res1.data.map(item => {
          const category = all;
          return {...item, category};
        });
        itemsFav.push(...newItems);
      }

      if (itemsFav.length > 0) {
        resData = ListDataFormat(itemsFav, true);
        if (!loadMore) setRestD(resData);
        setFilterData(resData);
        setLoaded(true);
      } else {
        setRestD([]);
        setFilterData([]);
        setLoaded(true);
      }
    } else {
      if (category != customCat && category != favCat) {
        result = await fetchDataServer({afterPage: afterPage});
      }
      if (result?.count) {
        setCountItem(result?.count);
      }
      if (category == customCat) {
        resData = [...CustomFoodState];
        if (!result?.data) {
          if (!loadMore) setRestD([...resData]);
          setFilterData([...resData]);
        }
      }
      if (result?.data) {
        const data = result?.data || [];
        if (data) {
          resData = ListDataFormat(data, false);
        }
      }
      if (!loadMore) setRestD(resData);
      setFilterData(resData);
    }

    setLoaded(true);
    setLoadMore(false);
  };
  const changeToFav = React.useCallback(
    item => {
      let itemFav = restD?.find(
        p => p.item_id == item.item_id && item.category == p.category,
      );
      if (!itemFav?.isFav) {
        const id = uuid.v4();
        dispatch(
          addFavFood({
            tableId: item?.id,
            tableName:
              item.category == restCat
                ? table.RestaurantFood
                : item.category == packageCat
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
            p.tableId == item?.id &&
            p.tableName ==
              (item.category == restCat
                ? table.RestaurantFood
                : item.category == packageCat
                ? table.GroceryFood
                : table.CommonFood),
        );
        dispatch(removeFavFood(itemFavFood.id));
        if (netInfo.isConnected && netInfo.isInternetReachable) {
          syncDeletedFavFood(itemFavFood.id);
        }
      }

      const index = restD.findIndex(
        p => p.item_id == item.item_id && item.category == p.category,
      );
      restD[index].isFav = !restD[index].isFav;
      setRestD([...restD]);
      setFilterData([...restD]);
    },
    [restD, favouritList],
  );
  const addselectFood = ({item, isActive}) => {
    if (isActive)
      setListItemSelected(
        listItemSelected.filter(
          p => !(p.item_id == item.item_id && item.category == p.category),
        ),
      );
    else setListItemSelected([...listItemSelected, item]);
  };

  const fetchMoreData = React.useCallback(() => {
    if (countItem > 1000 && page < countItem / 1000) {
      setPage(page + 1);
      handleData(page + 1);
    }
  }, [page, countItem]);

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
        name: `Meal ${selectedMeal.index}`,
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
}
