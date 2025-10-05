import {StyleSheet, View} from 'react-native';
import React, {memo, useState} from 'react';
import {
  UPCBarCode,
  HeaderComponent,
  ModalNotFoundFood,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import {navigate} from '~/navigation/Methods';

interface Props {
  route: any;
}
const UPCBarCodeScreen: React.FC<Props> = memo(props => {
  const selectedMeal = props.route?.params?.selectedMeal;
  const items = props.route?.params?.items;
  const [isBlur, setBlur] = useState(false);
  const [showCamera, setshowCamera] = useState(false);
  const [showMoalNotFound, setShowMoalNotFound] = useState(false);
  const goAddFoodScreen = React.useCallback(() => {
    navigate('AddFoodRoot', {
      screen: 'AddFoodScreen',
      params: {
        selectedMeal: selectedMeal,
        items: items,
        name: `Meal ${selectedMeal.index}`,
        category: 0,
      },
    });
  }, [items, selectedMeal]);
  const goAddCustomFoodScreen = React.useCallback(() => {
    navigate('AddFoodRoot', {
      screen: 'AddFoodScreen',
      params: {
        selectedMeal: selectedMeal,
        items: [],
        name: `Meal ${selectedMeal.index}`,
        category: 7,
      },
    });
  }, [selectedMeal]);
  const showUPC = React.useMemo(() => {
    return (
      <UPCBarCode
        selectedMeal={selectedMeal}
        showCamera={(value: boolean) => setshowCamera(value)}
        setShowMoalNotFound={(value: boolean) => setShowMoalNotFound(value)}
        setBlur={setBlur}
      />
    );
  }, [selectedMeal]);
  return (
    <ImageBackground>
      {!showCamera && (
        <View style={styles.header}>
          <HeaderComponent
            isBack={true}
            namePage={props.route?.params?.name}
            sideBar={true}
          />
        </View>
      )}
      {showUPC}
      {showMoalNotFound && (
        <ModalNotFoundFood
          show={showMoalNotFound}
          close={() => setShowMoalNotFound(false)}
          goAddFoodScreen={goAddFoodScreen}
          goAddCustomFoodScreen={goAddCustomFoodScreen}
        />
      )}
      {!showMoalNotFound && isBlur && <BlurViewHeader />}
    </ImageBackground>
  );
});
export default UPCBarCodeScreen;
const styles = StyleSheet.create({
  header: {
    zIndex: 5,
    width: '100%',
    position: 'absolute',
    top: 0,
  },
});
