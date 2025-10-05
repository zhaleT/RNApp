import React, {memo, useCallback, useState} from 'react';
import {View} from 'react-native';
import {FoodData, CustomDiet} from '~/components';
import {customCat} from '~/constants';
import {dietModel} from '~/store/diet/dietSlice';

interface Props {
  category: number;
  selectedMeal: dietModel;
  searchTxt: string;
  sortBy: number;
  direction: number;
  setBlur: (value: boolean) => void;
  addCustom: boolean;
  setAddCustom: (value: boolean) => void;
  itemsSelected: FoodItem[];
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
const FoodSortBSh: React.FC<Props> = memo(props => {
  const [customItem, setCustomItem] = useState<FoodItem | null>(null);
  const showAddCustom = useCallback(
    (item: FoodItem) => {
      setCustomItem(item);
      props.setAddCustom(true);
    },
    [props],
  );
  return (
    <View style={{flex: 1}}>
      {!(props.category === customCat && props.addCustom) && (
        <FoodData
          category={props.category}
          showCustomDiet={(item: FoodItem) => {
            showAddCustom(item);
          }}
          searchTxt={props.searchTxt}
          sortBy={props.sortBy}
          direction={props.direction}
          selectedMeal={props.selectedMeal}
          setBlur={props.setBlur}
          itemsSelected={props.itemsSelected}
        />
      )}

      {props.category === customCat && (
        <CustomDiet
          addCustomClick={value => {
            setCustomItem(null);
            props.setAddCustom(value);
          }}
          customItem={customItem}
          addCustom={props.addCustom}
        />
      )}
    </View>
  );
});

export default FoodSortBSh;
