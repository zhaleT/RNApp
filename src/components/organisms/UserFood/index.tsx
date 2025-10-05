import {StyleSheet, Text, View, ScrollView, Platform} from 'react-native';
import React, {memo, useCallback} from 'react';
import {FoodCard} from '~/components';
import {space_16, space_20, space_72, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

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
const UserFoodList = memo(
  ({
    fromRecom = false,
    recommended,
    other,
    changeValueGrm,
    setRemoveItem,
  }: {
    fromRecom?: boolean;
    recommended: FoodItem[];
    other: FoodItem[];
    changeValueGrm: (value: number, id: number) => void;
    setRemoveItem: (value: {show: boolean; item: FoodItem}) => void;
  }) => {
    const userSelect = fromRecom ? recommended : other;
    return (
      <>
        {userSelect?.map(item => {
          return (
            <View key={Math.random() + ''}>
              <FoodCard
                fromRecom={fromRecom}
                item={item}
                changeValueGrm={(value: number, id: number) => {
                  changeValueGrm(value, id);
                }}
                setRemoveItem={() => {
                  setRemoveItem({show: true, item: item});
                }}
              />
            </View>
          );
        })}
      </>
    );
  },
);
interface Props {
  dataFood: FoodItem[];
  setIsScroll: (value: boolean) => void;
  changeValueGrm: (value: number, id: number) => void;
  updateDays: (value: {show: boolean; item: any}) => void;
}

const UserFood: React.FC<Props> = memo(
  ({dataFood, setIsScroll, changeValueGrm, updateDays}: Props) => {
    const recommended = dataFood?.filter(
      p =>
        p.category === 1 ||
        p.category === 2 ||
        p.category === 3 ||
        p.category === 4,
    );
    const other = dataFood?.filter(
      p =>
        p.category !== 1 &&
        p.category !== 2 &&
        p.category !== 3 &&
        p.category !== 4,
    );

    const handleScroll = useCallback(
      (event: any) => {
        if (event.nativeEvent.contentOffset.y <= 0) {
          setIsScroll(false);
        } else {
          setIsScroll(true);
        }
      },
      [setIsScroll],
    );
    return (
      <ScrollView
        style={{width: '100%'}}
        contentContainerStyle={{
          paddingBottom: verticalScale(space_72),
          paddingTop: verticalScale(Platform.OS === 'android' ? 140 : 160),
        }}
        onScroll={handleScroll}
        // onScrollBeginDrag={() => setIsScroll(true)}
      >
        {recommended && recommended?.length > 0 && (
          <View>
            <Text style={[Gstyles.txt_13_bold_Green_100, styles.subTitle]}>
              Recommended
            </Text>
            <UserFoodList
              fromRecom={true}
              recommended={recommended}
              other={other}
              changeValueGrm={changeValueGrm}
              setRemoveItem={updateDays}
            />
          </View>
        )}
        {other && other?.length > 0 && (
          <View>
            <Text style={[Gstyles.txt_13_bold_Green_100, styles.subTitle]}>
              Other
            </Text>
            <UserFoodList
              fromRecom={false}
              recommended={recommended}
              other={other}
              changeValueGrm={changeValueGrm}
              setRemoveItem={updateDays}
            />
          </View>
        )}
      </ScrollView>
    );
  },
);
export default UserFood;

const styles = StyleSheet.create({
  subTitle: {
    paddingLeft: scale(space_20),
    paddingTop: verticalScale(space_16),
    paddingBottom: verticalScale(space_8),
  },
});
