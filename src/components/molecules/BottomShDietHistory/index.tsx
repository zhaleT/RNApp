import React, { memo, useCallback, useMemo, useState } from 'react';
import {
  Dimensions,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Gstyles } from '~/style/Gstyles';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
  useBottomSheetTimingConfigs,
} from '@gorhom/bottom-sheet';
import { Easing } from 'react-native-reanimated';
import { useFocusEffect } from '@react-navigation/native';
import BlurBackground from '~/components/atoms/BlurBackground';
import { useSelector, useDispatch } from 'react-redux';
import { RadioBtnActiveSvg, RadioBtnSvg } from '~/assets/icons';
import { update as updateFood } from '~/store/diet/dietSlice';
import { useNetInfo } from '@react-native-community/netinfo';
import { space_16, space_20, space_28, space_4, space_8 } from '~/constants';
import { scale, verticalScale } from '~/utils/styles';
import { RootState } from '~/store';
import { useNetworkGuard } from '~/hooks/useNetworkGuard';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { syncManager } from '~/middleware/syncMiddleware';

const { height } = Dimensions.get('window');

interface Props {
  bottomSheetRef: any;
  selectedMeal?: any;
}
const BottomShDietHistory: React.FC<Props> = memo((props: Props) => {
  const netInfo = useNetInfo();
  const dispatch = useDispatch();
  const [type, setType] = useState(0);

  React.useEffect(() => {
    setType(
      props.selectedMeal?.food ? parseInt(props.selectedMeal?.food, 10) : 0,
    );
  }, [props.selectedMeal]);
  const dataDiet = useSelector((state: RootState) => state?.diet.value);
  useFocusEffect(
    React.useCallback(() => {
      return () => props.bottomSheetRef.current?.forceClose();
    }, [props.bottomSheetRef]),
  );
  const initialSnapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
  const animationConfigs = useBottomSheetTimingConfigs({
    duration: 250,
    easing: Easing.exp,
  });
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(initialSnapPoints);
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
  const RadioButtonItem = React.useCallback(
    ({
      textTitle,
      value,
      txt,
    }: {
      textTitle: string;
      value: number;
      txt: string;
    }) => {
      const changeValue = () => {
        if (!checkNetwork()) return;

        setType(value);
        let itemDiet = dataDiet.find(
          (p: { id: any }) => p.id === props.selectedMeal.id,
        );
        if (itemDiet) {
          switch (value) {
            case 1:
              itemDiet = {
                ...itemDiet,
                food: value.toString(),
                protein: parseFloat(itemDiet.proteinT.toString()),
                carbs: parseFloat(itemDiet.carbsT.toString()),
                fat: parseFloat(itemDiet.fatT.toString()),
                status_food: false,
              };
              break;
            case 2:
              itemDiet = {
                ...itemDiet,
                food: value.toString(),
                protein: parseFloat(itemDiet.proteinT.toString()) - 5,
                carbs: parseFloat(itemDiet.carbsT.toString()) - 5,
                fat: parseFloat(itemDiet.fatT.toString()) - 5,
                status_food: false,
              };
              break;
            case 3:
              itemDiet = {
                ...itemDiet,
                food: value.toString(),
                protein: parseFloat(itemDiet.proteinT.toString()) + 5,
                carbs: parseFloat(itemDiet.carbsT.toString()) + 5,
                fat: parseFloat(itemDiet.fatT.toString()) + 5,
                status_food: false,
              };
              break;
            default:
              break;
          }

          const newItem = {
            ...itemDiet,
            id: props.selectedMeal.id,
            food: value.toString(),
            protein: Math.round(itemDiet.protein),
            carbs: Math.round(itemDiet.carbs),
            fat: Math.round(itemDiet.fat),
            status_food: false,
            isSaveDB: false,
          };
          dispatch(updateFood(newItem));
        }
        props.bottomSheetRef.current?.forceClose();
      };
      return (
        <TouchableOpacity
          style={[styles.goalButtons]}
          onPress={() => {
            changeValue();
          }}
        >
          <View style={styles.goalContainer}>
            {type === value ? <RadioBtnActiveSvg /> : <RadioBtnSvg />}
            <Text style={[styles.goalButtonsText, Gstyles.txt_13_Gray_100]}>
              {textTitle + ''}
            </Text>
          </View>
          <Text style={[Gstyles.txt_11_Gray_100, styles.txt]}>{txt}</Text>
        </TouchableOpacity>
      );
    },
    [
      dataDiet,
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      props.bottomSheetRef,
      props.selectedMeal.id,
      props.selectedMeal.userId,
      type,
    ],
  );
  return (
    <BottomSheetModal
      enablePanDownToClose
      ref={props.bottomSheetRef}
      index={0}
      snapPoints={animatedSnapPoints}
      handleHeight={animatedHandleHeight}
      contentHeight={animatedContentHeight}
      animationConfigs={animationConfigs}
      handleComponent={() => <View style={Gstyles.bottomSheetTop} />}
      backgroundComponent={BlurBackground}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
    >
      <BottomSheetView
        onLayout={handleContentLayout}
        style={{ maxHeight: verticalScale(height * 0.99) }}
      >
        <View style={styles.container}>
          <Text style={[Gstyles.txt_13_Gray_100, styles.title]}>{`${
            props.selectedMeal?.day?.split(',')[0]
          } ,Meal${props.selectedMeal?.index}`}</Text>
          <RadioButtonItem
            textTitle="At Macros"
            value={1}
            txt={
              'If your meal is within 5g of each macro or combined the meal with another in-app meal also coming within 10g of each macro.'
            }
          />
          <RadioButtonItem
            textTitle="Under macros"
            value={2}
            txt={
              'If your macros were at least more than 5g off each macro or missed a meal.'
            }
          />
          <RadioButtonItem
            textTitle="Over macros"
            value={3}
            txt={
              'If you ate at least more than 5g of marcos off from each marco than what was planned.'
            }
          />
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
});

export default BottomShDietHistory;

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    paddingHorizontal: scale(space_20),
    marginVertical: verticalScale(space_28),
  },
  title: {
    paddingLeft: scale(space_8),
  },
  goalButtons: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_16),
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalButtonsText: {
    paddingLeft: scale(space_8),
  },
  txt: {
    marginTop: verticalScale(space_4),
  },
});
