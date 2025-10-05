import React, {memo, useCallback, useState} from 'react';
import {Platform, StyleSheet, View, Keyboard} from 'react-native';
import {
  GenericCard,
  SearchBarText,
  ScrollViewBlur,
  HeaderComponent,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import {navigate} from '~/navigation/Methods';
import {space_12, space_20, space_4, space_44, space_8} from '~/constants';
import {useSelector} from 'react-redux';
import {scale, verticalScale} from '~/utils/styles';
import {RootState} from '~/store';
import {combotModel} from '~/store/combo/comboSlice';

const RenderItem = memo(
  ({
    item,
    addFoodCombo,
  }: {
    item: combotModel;
    addFoodCombo: (item: combotModel) => void;
  }) => {
    return (
      <View style={{paddingHorizontal: scale(space_20)}}>
        <GenericCard
          vP={item?.protein || 0}
          tP={item?.proteinT}
          vF={item?.fat || 0}
          tF={item?.fatT}
          vC={item?.carbs || 0}
          tC={item?.carbsT}
          food={item?.food}
          header={item?.name}
          txt={item.time}
          showWarning={true}
          onPress={() => addFoodCombo(item)}
          showFood={true}
          showCal={true}
        />
      </View>
    );
  },
);
interface Props {
  route: any;
}
const ComboScreen: React.FC<Props> = memo(props => {
  const selectedMeal = props.route?.params?.selectedMeal;
  const [searchTxt, setSearchTxt] = useState('');
  const [isBlur, setBlur] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  let data = useSelector((state: RootState) => state?.combo.value);
  const [listData, setListData] = useState(data);
  React.useEffect(() => {
    setListData(data.filter(p => p.name.includes(searchTxt)));
  }, [data, searchTxt]);
  const addFoodCombo = useCallback(
    (item: combotModel) => {
      const itemFoods = JSON.parse(item.food || '');
      let newItemFoods: any = [];
      for (let index = 0; index < itemFoods.length; index++) {
        const newStateFood = {
          ...itemFoods[index],
          idMeal: selectedMeal.id,
        };
        newItemFoods = [...newItemFoods, newStateFood];
      }

      const newStateItemDiet = {
        ...selectedMeal,
        food: JSON.stringify(newItemFoods),
        protein: item.protein,
        carbs: item.carbs,
        fat: item.fat,
        status_food: true,
      };
      navigate('FoodRoot', {
        screen: 'FoodScreen',
        params: {
          selectedMeal: newStateItemDiet,
          name: `Meal ${newStateItemDiet.index}`,
          items: newItemFoods,
        },
      });
    },
    [selectedMeal],
  );
  React.useEffect(() => {
    function onKeyboardDidShow(e: KeyboardEvent) {
      setKeyboardHeight(e?.endCoordinates.height);
    }

    function onKeyboardDidHide() {
      setKeyboardHeight(0);
    }

    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      onKeyboardDidShow,
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      onKeyboardDidHide,
    );
    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  return (
    <ImageBackground>
      <View style={styles.main}>
        <HeaderComponent
          isBack={true}
          namePage={'Saved Combos'}
          sideBar={true}
        />
        <ScrollViewBlur
          paddinBottom={verticalScale(space_20 * 10)}
          setBlur={setBlur}>
          {listData.map(item => {
            return (
              <RenderItem item={item} addFoodCombo={() => addFoodCombo(item)} />
            );
          })}
        </ScrollViewBlur>

        <View
          style={[
            styles.viewSearch,
            Platform.OS === 'ios'
              ? keyboardHeight > 0 && {
                  bottom: verticalScale(keyboardHeight - space_44),
                }
              : keyboardHeight > 0 && {
                  bottom: verticalScale(space_4),
                },
          ]}>
          <SearchBarText
            row={false}
            fill={true}
            setFilteredData={text => setSearchTxt(text)}
            placeholder={''}
          />
        </View>
        {isBlur && <BlurViewHeader />}
      </View>
    </ImageBackground>
  );
});
export default ComboScreen;
const styles = StyleSheet.create({
  main: {flex: 1, width: '100%'},
  viewSearch: {
    width: '100%',
    flexDirection: 'row',
    height: verticalScale(Platform.OS === 'ios' ? 60 : 70),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: verticalScale(space_12),
    paddingHorizontal: scale(space_8),
  },
});
