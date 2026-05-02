import React, { memo, useCallback, useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { CheckInfoSvg, PlusSvg } from '~/assets/icons';
import {
  AllPortion,
  BlurViewHeader,
  CloseFood,
  DeleteFood,
  ImageBackground,
  UserFood,
} from '~/components';
import { navigate } from '~/navigation/Methods';
import { update as updateFood } from '~/store/diet/dietSlice';
import { useNetInfo } from '@react-native-community/netinfo';
import { WarningSvg } from '~/assets/icons';
import {
  headerSize,
  space_12,
  space_20,
  space_24,
  space_28,
  space_32,
  space_4,
} from '~/constants';
import { Gstyles } from '~/style/Gstyles';
import { scale, verticalScale } from '~/utils/styles';
import { RootState } from '~/store';
import { syncManager } from '~/middleware/syncMiddleware';
import { setAlertMsg } from '~/store/alertToast/alertSlice';

interface Props {
  route: any;
  navigation: any;
}
interface FoodItem {
  brand_name: string;
  carb: number;
  carb_grams: number;
  category: number;
  fat: number;
  fat_grams: number;
  id: number;
  idMeal: string;
  images: string;
  isActive: boolean;
  isFav: boolean;
  item_id: number;
  item_name: string;
  protein: number;
  protein_grams: number;
  sculp_foods: number;
  servingS: number;
}
const FoodScreen: React.FC<Props> = memo((props: Props) => {
  props.navigation.setOptions({ swipeEnabled: false });
  const netInfo = useNetInfo();
  const dispatch = useDispatch();
  const selectedMeal = props.route?.params?.selectedMeal;
  const { proteinT, carbsT, fatT, id } = props.route?.params?.selectedMeal;
  const [itemsValP, setItemsValP] = useState(0);
  const [itemsValC, setItemsValC] = useState(0);
  const [itemsValF, setItemsValF] = useState(0);
  const [isScroll, setIsScroll] = useState(false);
  const [close, setClose] = useState(false);
  const [dataFood, setDataFood] = useState<FoodItem[]>(
    props.route?.params?.items ? props.route?.params?.items : [],
  );
  const { userId } = useSelector((state: RootState) => state?.user?.value);
  const diets = useSelector((state: RootState) => state?.diet.value);

  const [removeItem, setRemoveItem] = useState<{
    show: boolean;
    item: FoodItem | null;
  }>({
    show: false,
    item: null,
  });
  React.useEffect(() => {
    setDataFood(props.route?.params?.items ? props.route?.params?.items : []);
    setClose(false);
    setIsScroll(false);
  }, [props.route?.params?.items]);
  React.useEffect(() => {
    let valP = 0;
    let valC = 0;
    let valF = 0;
    dataFood?.forEach((element: FoodItem) => {
      valP = valP + Math.round(element?.protein_grams * element.servingS);
      valC = valC + Math.round(element?.carb_grams * element.servingS);
      valF = valF + Math.round(element?.fat_grams * element.servingS);
    });
    setItemsValP(Math.round(valP / 5) * 5);
    setItemsValC(Math.round(valC / 5) * 5);
    setItemsValF(Math.round(valF / 5) * 5);
  }, [dataFood]);
  const dataDiet = useSelector((state: RootState) => state?.diet.value);
  const checkNetwork = useCallback(
    (message = 'No internet connection!\nPlease try again when online.') => {
      if (!syncManager.isOnline) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: message,
          }),
        );
        return false; // ❌ offline
      }
      return true; // ✅ online
    },
    [dispatch],
  );

  const logMeal = useCallback(() => {
    if (!checkNetwork()) return;
    const food = dataFood.length > 0 ? JSON.stringify(dataFood) : null;

    const protein = Math.round(itemsValP);
    const carbs = Math.round(itemsValC);
    const fat = Math.round(itemsValF);
    const status_food = true;
    const isSaveDB = false;
    dispatch(
      updateFood({
        ...dataDiet.find(p => p.id === id),
        id: id,
        food: food,
        protein: protein,
        carbs: carbs,
        fat: fat,
        status_food: status_food,
        isSaveDB: isSaveDB,
      }),
    );
    navigate('DietRoot', {
      screen: 'DietScreen',
    });
  }, [
    dataDiet,
    dataFood,
    dispatch,
    id,
    itemsValC,
    itemsValF,
    itemsValP,
    checkNetwork,
  ]);
  const changeValueGrm = useCallback(
    (value: number, idItem: number) => {
      const index = dataFood.findIndex(p => p.item_id === idItem);
      dataFood[index].servingS = value;
      let valP = 0;
      let valC = 0;
      let valF = 0;
      dataFood?.forEach((element: FoodItem) => {
        valP = valP + Math.round(element?.protein_grams * element.servingS);
        valC = valC + Math.round(element?.carb_grams * element.servingS);
        valF = valF + Math.round(element?.fat_grams * element.servingS);
      });
      setItemsValP(Math.round(valP / 5) * 5);
      setItemsValC(Math.round(valC / 5) * 2.5);
      setItemsValF(Math.round(valF / 5) * 5);
    },
    [dataFood],
  );
  const deleteItem = useCallback(
    (item: FoodItem) => {
      setDataFood([
        ...dataFood.filter(
          (p: { item_id: number }) => p.item_id !== item.item_id,
        ),
      ]);
      setRemoveItem({
        show: false,
        item: null,
      });
    },
    [dataFood],
  );

  const clickWarning = useCallback(() => {
    const namePage = selectedMeal.daySelected?.split(',')[0];
    navigate('MoveMacroRoot', {
      screen: 'MoveMacroScreen',
      params: {
        items: dataDiet.filter(p => p.day === selectedMeal.daySelected),
        selectedMeal: selectedMeal,
        name: namePage,
        isGoBack: true,
        dataFood: dataFood,
      },
    });
  }, [dataDiet, dataFood, selectedMeal]);
  const onClickAddFood = useCallback(() => {
    navigate('FoodStack', {
      screen: 'AddFoodRoot',
      params: {
        screen: 'AddFoodScreen', //onboardingDiet.step,
        params: {
          selectedMeal: selectedMeal,
          items: dataFood.filter(p => p.category !== 9),
          name: `Meal ${selectedMeal.index}`,
        },
      },
    });
  }, [dataFood, selectedMeal]);
  const checkWarning = useMemo(() => {
    return itemsValP > proteinT || itemsValF > fatT || itemsValC > carbsT;
  }, [carbsT, fatT, itemsValC, itemsValF, itemsValP, proteinT]);
  return (
    <ImageBackground>
      <View style={styles.viewH}>
        <TouchableOpacity
          onPress={() => {
            if (dataFood && dataFood?.length > 0) {
              setClose(true);
            } else {
              navigate('DietRoot', {
                screen: 'DietScreen',
              });
            }
          }}
        >
          <Text style={[Gstyles.txt_13_bold_Red, { fontSize: 14 }]}>Close</Text>
        </TouchableOpacity>
        <Text style={[Gstyles.txt_16_Gray_300]}>
          {props.route?.params?.name}
        </Text>
        <TouchableOpacity onPress={logMeal}>
          <Text style={[Gstyles.txt_13_bold_Green_100, { fontSize: 14 }]}>
            Done
          </Text>
        </TouchableOpacity>
      </View>
      <View style={[styles.mainContainerH]}>
        <AllPortion
          vP={Math.round(itemsValP)}
          tP={proteinT}
          vF={Math.round(itemsValF)}
          tF={fatT}
          vC={Math.round(itemsValC)}
          tC={carbsT}
          showWarning={true}
          clickWarning={clickWarning}
          showCal={true}
        />
        {checkWarning && (
          <TouchableOpacity style={styles.viewError} onPress={clickWarning}>
            <WarningSvg size={'15'} />
            <Text style={Gstyles.txt_12_Blue_100}>
              Reallocate macros from other meals or modify your portion.
            </Text>
          </TouchableOpacity>
        )}
      </View>
      <View
        style={[
          styles.main,
          checkWarning && {
            marginTop: verticalScale(
              Platform.OS === 'android' ? space_28 : space_12,
            ),
          },
        ]}
      >
        {dataFood && dataFood?.length > 0 ? (
          <UserFood
            dataFood={dataFood}
            setIsScroll={setIsScroll}
            changeValueGrm={changeValueGrm}
            updateDays={setRemoveItem}
          />
        ) : (
          <View style={styles.mainContainer}>
            <View style={styles.titleV}>
              <Text style={[Gstyles.header_20_Green_100, styles.titleTxt]}>
                Sculp Foods
              </Text>
              <CheckInfoSvg />
            </View>
            <Text style={Gstyles.txt_11_Gray_100}>
              Pick foods mainly from Sculp's curated list for the best results.
            </Text>
          </View>
        )}
        <View style={[styles.viewPlus]}>
          <TouchableOpacity
            style={[styles.containerPlus]}
            onPress={onClickAddFood}
          >
            <PlusSvg />
          </TouchableOpacity>
        </View>
      </View>

      {removeItem.show && removeItem.item && (
        <DeleteFood
          show={removeItem.show}
          close={() =>
            setRemoveItem({
              show: false,
              item: null,
            })
          }
          delete={() => removeItem.item && deleteItem(removeItem.item)}
          nameFood={removeItem.item.item_name}
        />
      )}
      {close && (
        <CloseFood
          show={close}
          close={() => setClose(false)}
          Leave={() =>
            navigate('DietRoot', {
              screen: 'DietScreen',
            })
          }
        />
      )}
      {!close && !removeItem.show && isScroll && (
        <BlurViewHeader height={checkWarning ? 180 : 150} />
      )}
    </ImageBackground>
  );
});
export default FoodScreen;
const styles = StyleSheet.create({
  main: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
  },
  mainContainer: {
    paddingTop: verticalScale(150),
    width: '100%',
    paddingHorizontal: scale(space_32),
    position: 'absolute',
    zIndex: 99,
  },
  mainContainerH: {
    marginTop: verticalScale(
      Platform.OS == 'android' ? headerSize - 5 : headerSize - space_24,
    ),
    width: '100%',
    paddingHorizontal: scale(space_20),
    zIndex: 99,
    position: 'absolute',
  },

  titleV: {
    paddingTop: verticalScale(space_24),
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleTxt: {
    paddingRight: scale(space_4),
  },
  containerPlus: {
    elevation: 1,
  },
  viewPlus: {
    width: '100%',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    position: 'absolute',
    bottom: verticalScale(space_32),
    right: scale(space_32),
  },
  viewH: {
    zIndex: 5,
    width: '100%',
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: verticalScale(
      Platform.OS === 'android' ? headerSize : headerSize - space_20,
    ),
    alignItems: 'flex-end',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  viewError: {
    flexDirection: 'row',
    marginTop: verticalScale(space_12),
    height: '70%',
  },
});
