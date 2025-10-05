import React, {useCallback, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {CheckInfoSvg, CustomFoodSvg, TrashSvg} from '~/assets/icons';
import {
  ContainerCardMain,
  CustomInputCardFood,
  SingleSlider,
} from '~/components';
import {
  categoryDiet,
  space_12,
  space_4,
  space_44,
  space_48,
  space_8,
} from '~/constants';
import {Colors} from '~/style';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import {FormProvider, useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import {Gstyles} from '~/style/Gstyles';

const schema = yup.object().shape({
  weight: yup
    .string()
    .matches(/^['0-9]+$/, 'Must be only digits')
    .min(1)
    .required()
    .nullable(),
});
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
function FoodCard({
  item,
  fromRecom = false,
  changeValueGrm,
  setRemoveItem,
}: {
  item: FoodItem;
  fromRecom?: boolean;
  changeValueGrm: (value: number, id: number) => void;
  setRemoveItem: () => void;
}) {
  const [servingSItem, setServingSItem] = useState(item.servingS);

  const {item_name, images, category} = item || '';
  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const {register, formState, setValue, getValues} = methods;

  React.useEffect(() => {
    const valW = Math.round(servingSItem / 5) * 5 || 5;
    setValue('weight', valW + '');
  }, [servingSItem, setValue]);

  const handleInput = useCallback(() => {
    let data = [];
    let weighV = parseInt(getValues('weight'), 10) || 0;

    let newWeight = Number(Math.round(weighV / 10).toFixed(0)) || 0;
    newWeight = newWeight * 10;
    if (weighV % 10 > 5) {
    } else if (weighV % 10 < 5) {
      newWeight = newWeight + 5;
    } else if (weighV % 10 === 5) {
      newWeight = newWeight - 5;
    }

    if (newWeight !== weighV) {
      setValue('weight', newWeight + '');
    }
    data[0] = newWeight;
  }, [getValues, setValue]);
  const sliderOneValuesChangeF = useCallback(
    (id: number) => {
      const wei = getValues('weight') || '';
      changeValueGrm(wei, id);
    },
    [changeValueGrm, getValues],
  );
  return (
    <FormProvider {...methods}>
      <View style={[Gstyles.mainCard]}>
        <ContainerCardMain>
          <View style={[styles.contentCard]}>
            <View style={styles.content}>
              <View
                style={{
                  paddingHorizontal: scale(space_4),
                  paddingVertical: verticalScale(space_4),
                }}>
                <Text style={Gstyles.txt_13_bold_Green_100}>{item_name}</Text>
                <View style={styles.titleV}>
                  <Text style={[Gstyles.txt_10_Gray_300, styles.titleTxt]}>
                    {categoryDiet[category]}
                    {/* {fromRecom ? 'Sculp proteins' : brand_name + ''} */}
                  </Text>
                  {fromRecom && <CheckInfoSvg size={'sm'} />}
                </View>
              </View>
              <View
                style={[
                  Gstyles.flexDirectionRow,
                  {
                    alignItems: 'center',
                  },
                ]}>
                {images === 'cat0' ? (
                  <CustomFoodSvg />
                ) : images ? (
                  <FastImage
                    style={styles.foodImg}
                    resizeMode={FastImage.resizeMode.contain}
                    source={{uri: images}}
                  />
                ) : (
                  <View></View>
                )}
                <TouchableOpacity
                  style={{marginLeft: scale(space_12)}}
                  onPress={() => {
                    setRemoveItem();
                  }}>
                  <TrashSvg danger={true} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.datagrm}>
              <CustomInputCardFood
                width={scale(79)}
                {...register('weight')}
                rightText={'gram'}
                placeholder2={''}
                {...{formState}}
                FontFamily={fontFamily.semibold}
                keyboardType="decimal-pad"
                onSubmitEditing={() =>
                  handleInput(sliderOneValuesChangeF(item.item_id))
                }
              />
              <View style={styles.viewInfo}>
                <View style={Gstyles.flexDirectionRow}>
                  <Text style={Gstyles.txt_10_Gray_400}>P:</Text>
                  <Text
                    style={[
                      Gstyles.txt_10_Gray_400,
                      {color: Colors.BLUE_600},
                    ]}>{`${Math.round(
                    item?.protein_grams * servingSItem,
                  )}`}</Text>
                </View>

                <View style={Gstyles.flexDirectionRow}>
                  <Text style={Gstyles.txt_10_Gray_400}>F:</Text>
                  <Text
                    style={[
                      Gstyles.txt_10_Gray_400,
                      {color: Colors.PURPLE_600},
                    ]}>{`${Math.round(item?.fat_grams * servingSItem)}`}</Text>
                </View>
                <View style={Gstyles.flexDirectionRow}>
                  <Text style={Gstyles.txt_10_Gray_400}>C:</Text>
                  <Text
                    style={[
                      Gstyles.txt_10_Gray_400,
                      {color: Colors.RED_600},
                    ]}>{`${`${Math.round(
                    item?.carb_grams * servingSItem,
                  )}`}`}</Text>
                </View>
              </View>
            </View>
            <SingleSlider
              sliderOneValue={[servingSItem]}
              setChangeV={value => {
                setValue('weight', (value[0] || 5) + '');
                setServingSItem(value[0] || 5);
              }}
              sliderOneValuesChangeF={() =>
                sliderOneValuesChangeF(item.item_id)
              }
              min={5}
              max={1000}
              step={5}
              sliderLength={290}
            />
          </View>
        </ContainerCardMain>
      </View>
    </FormProvider>
  );
}

export default React.memo(FoodCard);

const styles = StyleSheet.create({
  contentCard: {
    paddingHorizontal: scale(space_4),
    paddingVertical: verticalScale(space_4),
  },
  titleV: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingBottom: verticalScale(space_8),
  },
  titleTxt: {
    paddingRight: scale(space_4),
  },
  foodImg: {
    width: scale(space_48),
    height: verticalScale(space_44),
  },
  content: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: verticalScale(space_4),
  },
  datagrm: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewInfo: {
    flexDirection: 'row',
    width: '40%',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
});
