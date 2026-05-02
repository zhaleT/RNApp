import React, { useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { FoodSelSkel, FoodSelection, CustomButton } from '~/components';
import { Colors } from '~/style';
import { scale, verticalScale } from '~/utils/styles';
import {
  categoryItem,
  customCat,
  heightSize,
  space_12,
  space_16,
  space_20,
  space_4,
  space_40,
  space_8,
  space_80,
} from '~/constants';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { Gstyles } from '~/style/Gstyles';
import { useFoodData } from '~/hooks/useDiet';
import { userCustomFoodModel } from '~/store/userCustomFood/userCustomFoodSlice';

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
interface CustomFoodItem extends userCustomFoodModel {
  isFav?: boolean;
}
function FoodData({
  category,
  showCustomDiet,
  searchTxt = '',
  sortBy = 0,
  direction = 3,
  selectedMeal,
  setBlur,
  itemsSelected,
}: {
  category: number;
  showCustomDiet?: (item: userCustomFoodModel) => void;
  searchTxt?: string;
  sortBy?: number;
  direction?: number;
  onScrolled?: (e: any) => void;
  selectedMeal: FoodItem | CustomFoodItem;
  setBlur: (value: boolean) => void;
  itemsSelected?: FoodItem[] | CustomFoodItem[];
}) {
  const {
    loaded,
    filterData,
    changeToFav,
    addselectFood,
    fetchMoreData,
    setLoadMore,
    loadMore,
    page,
    listItemSelected,
    addFoods,
  } = useFoodData({
    category,
    searchTxt,
    sortBy,
    direction,
    selectedMeal,
    setBlur,
    itemsSelected,
  });
  const handleScroll = useCallback(
    (event: any) => {
      if (event.nativeEvent.contentOffset.y <= 0) {
        setBlur(false);
      } else {
        setBlur(true);
      }
    },
    [setBlur],
  );

  const footer = React.useMemo(() => {
    if (filterData.length > 1000 && !loadMore) {
      return (
        <TouchableOpacity
          style={styles.viewLoadMore}
          onPress={() => {
            setLoadMore(true);
          }}
        >
          <Text style={[Gstyles.txt_16_Blue_600, styles.txt]}>Load More</Text>
          <SimpleLineIcons name="reload" color={Colors.BLUE_100} />
        </TouchableOpacity>
      );
    }
  }, [filterData.length, loadMore, setLoadMore]);
  const LoadData = React.useMemo(() => {
    return (
      <FlatList
        contentContainerStyle={[
          styles.viewFl,
          { paddingBottom: verticalScale(space_40) },
        ]}
        contentInset={{ bottom: verticalScale(100) }}
        data={filterData}
        onScroll={handleScroll}
        // onScrollBeginDrag={() => setBlur(true)}
        initialNumToRender={10}
        renderItem={({ item, index }: { item: any; index: number }) => {
          const isActive =
            listItemSelected.findIndex(
              p => p.item_id === item.item_id && item.category === p.category,
            ) > -1;
          return (
            <>
              {index === 0 && (
                <Text
                  key={Math.random() + ''}
                  style={[
                    Gstyles.txt_16_bold_Green_100,
                    styles.filterFoodTitle,
                  ]}
                >
                  {categoryItem[category].title}
                </Text>
              )}
              <FoodSelection
                key={Math.random() + ''}
                Favorites={item.isFav}
                item={item}
                category={category}
                onPress={() =>
                  addselectFood({ item: item, isActive: isActive })
                }
                onPressFav={() => {
                  changeToFav(item);
                }}
                openEdit={() => showCustomDiet && showCustomDiet(item)}
                isActive={isActive}
              />
            </>
          );
        }}
        onEndReached={filterData.length >= 1000 && fetchMoreData}
        onEndReachedThreshold={0.05}
        keyExtractor={item => item.item_id + ''}
        ListFooterComponent={footer}
      />
    );
  }, [
    addselectFood,
    category,
    changeToFav,
    fetchMoreData,
    filterData,
    footer,
    handleScroll,
    listItemSelected,
    showCustomDiet,
  ]);
  const viewbtn = React.useMemo(() => {
    return (
      <>
        {listItemSelected.length > 0 && (
          <View
            style={[
              styles.addFood,
              category === customCat
                ? { bottom: verticalScale(heightSize) }
                : { bottom: verticalScale(140) },
            ]}
          >
            <CustomButton
              styleContainer={styles.centerBtn}
              type="small-primary"
              text={`Add ${listItemSelected.length} ${
                listItemSelected.length > 1 ? 'foods' : 'food'
              }`}
              onPress={addFoods}
            />
          </View>
        )}
      </>
    );
  }, [addFoods, category, listItemSelected.length]);
  return (
    <View>
      {loaded ? (
        <View style={{ height: '100%' }}>
          {category === customCat && loaded && filterData?.length === 0 && (
            <View style={styles.noList}>
              <Text style={Gstyles.txt_16_Gray_300}>
                You didn’t add a custom food please add now.
              </Text>
            </View>
          )}
          {filterData.length > 0 && LoadData}
          {viewbtn}
        </View>
      ) : (
        <FoodSelSkel />
      )}
    </View>
  );
}

export default React.memo(FoodData);

const styles = StyleSheet.create({
  filterFoodTitle: {
    width: '100%',
    paddingTop: verticalScale(space_20),
    paddingLeft: scale(space_20),
    textAlign: 'left',
  },
  noList: {
    height: verticalScale(450),
    justifyContent: 'center',
    alignItems: 'center',
  },
  txt: {
    paddingRight: scale(space_12),
  },
  viewFl: {
    paddingTop: verticalScale(space_80 + space_8),
    // height: '100%',
  },
  viewLoadMore: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: verticalScale(space_16),
  },
  addFood: {
    position: 'absolute',
    bottom: verticalScale(space_8),
    right: scale(space_4),
  },
  centerBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
