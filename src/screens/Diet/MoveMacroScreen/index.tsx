import React, {memo} from 'react';
import {StyleSheet, Text, View, FlatList} from 'react-native';
import {
  AllPortion,
  CustomButton,
  EditGenericCard,
  BlurViewHeader,
  HeaderComponent,
  ImageBackground,
} from '~/components';
import {navigate, goBack} from '~/navigation/Methods';
import {Gstyles} from '~/style/Gstyles';
import {WarningSvg} from '~/assets/icons';
import {space_12, space_16, space_20, space_28, space_80} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import {useMoveMacro} from '~/hooks/useDiet';

interface Props {
  route: any;
}
const MoveMacroScreen: React.FC<Props> = memo(props => {
  const {
    Event,
    checkSave,
    items,
    handleScroll,
    selectedMeal,
    setItems,
    updateEvent,
    submit,
    isScroll,
  } = useMoveMacro(props);
  return (
    <ImageBackground>
      <View style={styles.header}>
        <HeaderComponent
          isBack={true}
          namePage={props.route.params?.name}
          sideBar={true}
          // onPressBack={() => {
          //   route.params?.isGoBack
          //     ? goBack()
          //     : navigate('DietStack', {
          //         screen: 'FoodScreen',
          //         params: {
          //           selectedMeal: selectedMeal,
          //           items: route?.params?.dataFood,
          //           name: `Meal ${selectedMeal?.index}`,
          //         },
          //       });
          // }}
        />
      </View>
      <View style={styles.mainContainer}>
        <AllPortion
          vP={Event.sumProteinC}
          tP={Event.sumProteinT}
          vF={Event.sumFatC}
          tF={Event.sumFatT}
          vC={Event.sumCarbsC}
          tC={Event.sumCarbsT}
          showWarning={true}
          showCal={true}
        />
        {!checkSave && (
          <View style={styles.txtError}>
            <WarningSvg size={'15'} />
            <Text style={[Gstyles.txt_12_Blue_100, styles.txt]}>
              Your meal macros don't add up to your day macro targets.
            </Text>
          </View>
        )}
      </View>
      <View style={styles.main}>
        <FlatList
          data={items}
          contentContainerStyle={{
            paddingHorizontal: scale(space_20),
            paddingBottom: verticalScale(260),
            marginTop: verticalScale(!checkSave ? 180 : 140),
          }}
          onScroll={handleScroll}
          // onScrollBeginDrag={() => setIsScroll(true)}
          renderItem={({item, index}: {item: any; index: number}) => {
            return (
              <EditGenericCard
                key={Math.random() + ''}
                activeItem={selectedMeal.id === item.id}
                vP={selectedMeal.id === item.id ? 0 : item.proteinT}
                tP={Event.sumProteinT}
                vF={selectedMeal.id === item.id ? 0 : item.fatT}
                tF={Event.sumFatT}
                vC={selectedMeal.id === item.id ? 0 : item.carbsT}
                tC={Event.sumCarbsT}
                time={item.time}
                header={'Meal ' + (index + 1)}
                changeP={value => {
                  const ItemsChange = Event.ItemsC.map((obj, indexC) =>
                    indexC === index ? {...obj, proteinT: value} : obj,
                  );
                  setItems(ItemsChange);
                  updateEvent({
                    sumProteinC: ItemsChange.map(
                      itemP => itemP.proteinT,
                    ).reduce((prev, next) => prev + next),
                    ItemsC: ItemsChange,
                  });
                }}
                changeF={value => {
                  const ItemsChange = Event.ItemsC.map((obj, indexC) =>
                    indexC === index ? {...obj, fatT: value} : obj,
                  );
                  setItems(ItemsChange);
                  updateEvent({
                    sumFatC: ItemsChange.map(itemF => itemF.fatT).reduce(
                      (prev, next) => prev + next,
                    ),
                    ItemsC: ItemsChange,
                  });
                }}
                changeC={value => {
                  const ItemsChange = Event.ItemsC.map((obj, indexC) =>
                    indexC === index ? {...obj, carbsT: value} : obj,
                  );
                  setItems(ItemsChange);
                  updateEvent({
                    sumCarbsC: ItemsChange.map(itemC => itemC.carbsT).reduce(
                      (prev, next) => prev + next,
                    ),
                    ItemsC: ItemsChange,
                  });
                }}
              />
            );
          }}
        />
        <View style={[styles.viewBtn]}>
          <CustomButton
            type={'small-secondary'}
            text={'cancel'}
            onPress={() => {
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
            }}
          />
          <CustomButton
            type={checkSave ? 'small-primary' : 'small-disabled'}
            disabled={!checkSave}
            text="Save"
            onPress={() => {
              checkSave && submit();
            }}
          />
        </View>
      </View>
      {isScroll && <BlurViewHeader height={!checkSave ? 180 : 150} />}
    </ImageBackground>
  );
});
export default MoveMacroScreen;
const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  mainContainer: {
    paddingBottom: verticalScale(space_12),
    width: '100%',
    paddingHorizontal: scale(space_28),
    position: 'absolute',
    zIndex: 99,
    paddingTop: verticalScale(space_80 + space_20),
  },
  txt: {
    textAlign: 'center',
  },
  header: {
    zIndex: 100,
    width: '100%',
    position: 'absolute',
    top: 0,
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_20),
    left: 0,
    right: 0,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
  },
  txtError: {
    flexDirection: 'row',
    marginTop: verticalScale(space_16),
  },
});
