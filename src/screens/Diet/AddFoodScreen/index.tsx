import React, {memo, useState} from 'react';
import {
  Text,
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  Keyboard,
  Platform,
} from 'react-native';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {BarcodeSvg} from '~/assets/icons';
import {
  FoodSortBSh,
  SearchBarText,
  SortMenu,
  HeaderComponent,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import {categoryItem, customCat, space_4, space_44, space_8} from '~/constants';
import {navigate} from '~/navigation/Methods';
import {Gstyles} from '~/style/Gstyles';
import {dietModel} from '~/store/diet/dietSlice';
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
const RenderItem = memo(
  ({
    item,
    index,
    category,
    setcategory,
    setSearchTxt,
  }: {
    item: any;
    index: number;
    category: number;
    setcategory: (index: number) => void;
    setSearchTxt: (text: string) => void;
  }) => {
    return (
      <TouchableOpacity
        style={[styles.btn, index === category ? styles.selected : {}]}
        onPress={() => {
          setcategory(index);
          setSearchTxt('');
        }}>
        {item?.src}
        <Text
          style={[
            Gstyles.txt_16_Gray_100,
            index == category
              ? {color: Colors.GRAY_200}
              : {color: Colors.GRAY_400},
          ]}>
          {item?.title || ''}
        </Text>
      </TouchableOpacity>
    );
  },
);
const RenderContainer = memo(
  ({
    selectedMeal,
    sortBy,
    category,
    direction,
    searchTxt,
    setBlur,
    addCustom,
    setAddCustom,
    items,
  }: {
    selectedMeal: dietModel;
    sortBy: number;
    category: number;
    direction: number;
    searchTxt: string;
    setBlur: (value: boolean) => void;
    addCustom: boolean;
    setAddCustom: (value: boolean) => void;
    items: FoodItem[];
  }) => {
    return (
      <View style={styles.container}>
        <FoodSortBSh
          category={category}
          selectedMeal={selectedMeal}
          sortBy={sortBy}
          direction={direction}
          searchTxt={searchTxt}
          setBlur={(value: boolean) => setBlur(value)}
          addCustom={addCustom}
          setAddCustom={(val: boolean) => {
            setAddCustom(val);
          }}
          itemsSelected={items}
        />
      </View>
    );
  },
);
const ViewSearchBar = memo(
  ({
    selectedMeal,
    sortBy,
    setSearchTxt,
    direction,
    searchTxt,
    onMenuAction,
    items,
  }: {
    selectedMeal: any;
    sortBy: number;
    setSearchTxt: (text: string) => void;
    direction: number;
    searchTxt: string;
    onMenuAction: (value: number) => void;
    items: any;
  }) => {
    return (
      <>
        <View style={[styles.action]}>
          <SearchBarText
            setFilteredData={text => {
              setSearchTxt(text);
            }}
            placeholder={''}
            txt={searchTxt}
            SortMenu={
              <SortMenu
                sortBy={sortBy}
                direction={direction}
                onMenuAction={index => onMenuAction(index)}
              />
            }
            fillrow={true}
          />
          <TouchableOpacity
            onPress={() => {
              navigate('UPCBarCodeRoot', {
                screen: 'UPCBarCodeScreen',
                params: {
                  selectedMeal: selectedMeal,
                  name: `Meal ${selectedMeal.index}`,
                  items: items,
                },
              });
            }}>
            <BarcodeSvg />
          </TouchableOpacity>
        </View>
      </>
    );
  },
);
interface Props {
  route: any;
}
const AddFoodScreen: React.FC<Props> = memo(props => {
  const selectedMeal = props.route?.params?.selectedMeal;
  const [category, setcategory] = useState(0);
  const [sortBy, setSortBy] = useState(0);
  const [direction, setDirection] = useState(3);
  const [searchTxt, setSearchTxt] = useState('');
  const [isBlur, setBlur] = useState(false);
  const [addCustom, setAddCustom] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  React.useEffect(() => {
    if (
      props.route?.params?.category != null &&
      props.route?.params?.category !== undefined
    ) {
      setcategory(props.route?.params?.category);
    }
  }, [props.route?.params]);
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
  const onMenuAction = React.useCallback((menuAction: number) => {
    if (menuAction < 3) {
      setSortBy(menuAction);
    } else {
      setDirection(menuAction);
    }
  }, []);

  return (
    <ImageBackground>
      <HeaderComponent
        isBack={true}
        namePage={props.route.params?.name || 'Add Food'}
        sideBar={true}
        onPressBack={() => {
          navigate('FoodRoot', {
            screen: 'FoodScreen',
            params: {
              selectedMeal: selectedMeal,
              items: props.route?.params?.items,
              name: props.route.params?.name,
            },
          });
        }}
      />
      <View style={styles.main}>
        <RenderContainer
          selectedMeal={selectedMeal}
          sortBy={sortBy}
          category={category}
          direction={direction}
          searchTxt={searchTxt}
          setBlur={(value: boolean) => setBlur(value)}
          addCustom={addCustom}
          setAddCustom={(val: boolean) => {
            setAddCustom(val);
          }}
          items={props.route?.params?.items || []}
        />
        {!(category === customCat && addCustom) && (
          <View
            style={[
              styles.mainContainerH,
              Platform.OS === 'ios' &&
                keyboardHeight > 0 && {
                  bottom: verticalScale(keyboardHeight - space_44),
                },
            ]}>
            <FlatList
              data={categoryItem}
              style={{}}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.containerFlatlist}
              renderItem={({item, index}: {item: any; index: number}) => {
                return (
                  <RenderItem
                    key={Math.random() + ''}
                    item={item}
                    index={index}
                    category={category}
                    setcategory={setcategory}
                    setSearchTxt={setSearchTxt}
                  />
                );
              }}
            />
            <ViewSearchBar
              selectedMeal={selectedMeal}
              sortBy={sortBy}
              setSearchTxt={setSearchTxt}
              direction={direction}
              searchTxt={searchTxt}
              onMenuAction={onMenuAction}
              items={props.route?.params?.items || []}
            />
          </View>
        )}
      </View>
      {isBlur && <BlurViewHeader />}
    </ImageBackground>
  );
});
export default AddFoodScreen;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    marginTop: verticalScale(space_8),
    flexDirection: 'row',
  },
  mainContainerH: {
    bottom: 0,
    width: '100%',
    position: 'absolute',
    zIndex: 99,
    height: 130,
    backgroundColor: Colors.WHITE,
  },
  btn: {
    flexDirection: 'row',
    marginHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    paddingHorizontal: scale(space_8),
    borderColor: Colors.GREEN_100,
    borderBottomWidth: space_4,
  },
  container: {
    width: '100%',
    height: '100%',
  },
  action: {
    width: '100%',
    flexDirection: 'row',
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerFlatlist: {paddingHorizontal: scale(space_8), height: 50},
});
