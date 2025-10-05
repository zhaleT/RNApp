import React, {memo, useCallback, useMemo, useRef, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableWithoutFeedback,
  Platform,
} from 'react-native';
import {
  GenericCard,
  BottomShDietHistory,
  HeaderComponent,
  ScrollViewBlur,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import {useSelector} from 'react-redux';
import {formatDate3, groupByKey, uniqByDay} from '~/functions';
import moment from 'moment';
import {useFocusEffect} from '@react-navigation/native';
import {headerSize, missedMeals, space_20, space_40} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {RootState} from '~/store';

const HistoryDietScreen: React.FC<{}> = memo(() => {
  const bottomSheetRef = useRef(null);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [isBlur, setBlur] = useState(false);
  const dietData = useSelector((state: RootState) => state?.diet.value);
  const items = useMemo(() => {
    return dietData
      ?.filter(
        p =>
          moment().diff(moment(formatDate3(p.day)), 'minutes') >= 0 &&
          moment().diff(moment(formatDate3(p.day)), 'minutes') <= 4320 &&
          moment().format('ddd MMM DD, yyyy') !== p.day &&
          (!p.food || p.status_food === false),
      )
      .sort((a, b) => a.index - b.index);
  }, [dietData]);
  const ItemsList = uniqByDay(items);
  const groupbyItems = groupByKey(items, 'day');

  const mealPress = useCallback((item: any, indexItem: number) => {
    const index = indexItem + 1;
    const newItem = {...item, index};
    setSelectedMeal(newItem);
    bottomSheetRef?.current?.present();
  }, []);
  useFocusEffect(
    React.useCallback(() => {
      return () => bottomSheetRef.current?.forceClose();
    }, []),
  );
  return (
    <ImageBackground>
      <HeaderComponent isBack={true} namePage={'Missed Meals'} sideBar={true} />
      {items.length > 0 && (
        <View>
          <ScrollViewBlur
            paddinBottom={headerSize * 3}
            marginTop={verticalScale(
              Platform.OS == 'android'
                ? headerSize - space_20
                : headerSize - space_40,
            )}
            funOnScroll={() => bottomSheetRef.current?.forceClose()}
            setBlur={val => setBlur(val)}>
            {ItemsList.map((itemDay, index) => {
              const titleDay = itemDay.day.split(',');
              return (
                <TouchableWithoutFeedback
                  onPress={() => bottomSheetRef.current?.forceClose()}>
                  <View style={styles.main} key={index}>
                    <Text
                      style={
                        Gstyles.txt_16_Gray_100
                      }>{`${titleDay[0]},${titleDay[1]}`}</Text>
                    {groupbyItems[itemDay.day].map(
                      (item: any, indexItem: number) => {
                        return (
                          <GenericCard
                            key={Math.random() + ''}
                            tP={item.proteinT}
                            tF={item.fatT}
                            tC={item.carbsT}
                            vP={item.protein ?? 0}
                            vF={item.fat ?? 0}
                            vC={item.carbs ?? 0}
                            header={`Meal ${indexItem + 1}`}
                            showValue={true}
                            onPress={() => {
                              mealPress(item, indexItem);
                            }}
                            txt={
                              !item.status_food
                                ? missedMeals[parseInt(item.food) - 1]
                                : ''
                            }
                            showWarning={true}
                            showCal={true}
                          />
                        );
                      },
                    )}
                  </View>
                </TouchableWithoutFeedback>
              );
            })}
          </ScrollViewBlur>
          <BottomShDietHistory
            bottomSheetRef={bottomSheetRef}
            selectedMeal={selectedMeal}
          />
        </View>
      )}
      {isBlur && <BlurViewHeader />}
    </ImageBackground>
  );
});
export default HistoryDietScreen;
const styles = StyleSheet.create({
  main: {
    paddingHorizontal: scale(space_20),
    marginTop: verticalScale(space_20),
  },
});
