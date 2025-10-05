import React, {memo, useMemo} from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {BShSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
  useBottomSheetTimingConfigs,
} from '@gorhom/bottom-sheet';
import {Easing} from 'react-native-reanimated';
import {useFocusEffect} from '@react-navigation/native';
import BlurBackground from '~/components/atoms/BlurBackground';
import CustomButton from '~/components/atoms/CustomButton';
import {navigate} from '~/navigation/Methods';
import {useSelector} from 'react-redux';
import {space_12, space_28, space_8} from '~/constants';
import {RootState} from '~/store';
const {height} = Dimensions.get('window');

const Button = memo(({text, onPress}: {text: string; onPress: any}) => {
  return (
    <View style={styles.btn}>
      <CustomButton
        type="large-simple"
        text={text}
        onPress={onPress}
        onPressClick={true}
        paddingStyle={true}
        paddingLeftLeftIcon={space_28}
        textStyle={{fontSize: scale(18)}}
        styleContainer={{}}
      />
    </View>
  );
});
function BottomShDiet({
  bottomSheetRef,
  cancel,
  selectedMeal,
}: {
  bottomSheetRef: any;
  cancel?: () => void;
  selectedMeal?: any;
}) {
  const data = useSelector((state: RootState) => state?.diet.value);
  useFocusEffect(
    React.useCallback(() => {
      return () => bottomSheetRef.current?.forceClose();
    }, [bottomSheetRef]),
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

  const addFood = () => {
    bottomSheetRef?.current?.forceClose();
    navigate('FoodRoot', {
      screen: 'FoodScreen',
      params: {
        selectedMeal: selectedMeal,
        name: `Meal ${selectedMeal.index}`,
      },
    });
  };
  const loadCombo = () => {
    bottomSheetRef.current?.forceClose();
    navigate('ComboRoot', {
      screen: 'ComboScreen',
      params: {
        selectedMeal: selectedMeal,
      },
    });
  };
  const moveFood = React.useCallback(() => {
    const namePage =
      selectedMeal.daySelected?.split(',')[0] +
      ', ' +
      selectedMeal.daySelected?.split(',')[1];
    navigate('MoveMacroRoot', {
      screen: 'MoveMacroScreen',
      params: {
        items: data.filter(p => p.day === selectedMeal.daySelected),
        selectedMeal: selectedMeal,
        name: namePage,
      },
    });
  }, [data, selectedMeal]);

  return (
    <BottomSheetModal
      enablePanDownToClose
      ref={bottomSheetRef}
      index={0}
      snapPoints={animatedSnapPoints}
      handleHeight={animatedHandleHeight}
      contentHeight={animatedContentHeight}
      animationConfigs={animationConfigs}
      handleComponent={() => <View style={Gstyles.bottomSheetTop}></View>}
      backgroundComponent={BlurBackground}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore">
      <BottomSheetView
        onLayout={handleContentLayout}
        style={{maxHeight: verticalScale(height * 0.99)}}>
        <View style={[Gstyles.borderStyle, {alignItems: 'flex-start'}]}>
          <View style={Gstyles.bShSvg}>
            <BShSvg />
          </View>

          <View style={styles.center}>
            <Button text={'Add foods'} onPress={addFood} />
            <Button text={'Load food combo'} onPress={loadCombo} />
            <Button text={'Move remaining macros'} onPress={moveFood} />
            <View style={{paddingBottom: verticalScale(space_28)}}>
              <CustomButton
                type={'medium-tertiary'}
                text="Cancel"
                onPress={() => cancel && cancel()}
              />
            </View>
          </View>
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
}

export default React.memo(BottomShDiet);

const styles = StyleSheet.create({
  btn: {
    paddingTop: verticalScale(space_8),
    paddingBottom: verticalScale(space_12),
  },
  center: {
    alignItems: 'center',
    width: '100%',
  },
});
