import React from 'react';
import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';
import FastImage from 'react-native-fast-image';
import {CheckInfoSvg, HeartColFav, HeartFav, PencilSvg} from '~/assets/icons';
import {
  customCat,
  space_12,
  space_16,
  space_4,
  space_44,
  space_48,
} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {ContainerCardMain} from '~/components';

function FoodSelection({
  item,
  Favorites = false,
  category = 0,
  onPressFav = () => {},
  onPress = () => {},
  openEdit,
  isActive,
}: {
  item?: any;
  Favorites?: boolean;
  category?: number;
  onPressFav?: () => void;
  onPress?: () => void;
  openEdit?: () => void;
  isActive?: boolean;
}) {
  const {protein, fat, carb, item_name, item_id, images, servingS} = item;
  return (
    <View style={[Gstyles.mainCard]}>
      <ContainerCardMain isActive={isActive} onPress={onPress}>
        <View style={[Gstyles.flexDirectionRow, styles.contentCard]}>
          <View style={styles.content}>
            {category === customCat ? (
              <TouchableOpacity
                style={[styles.foodImg, styles.editSvg]}
                onPress={() => openEdit && openEdit()}>
                <PencilSvg color={true} />
              </TouchableOpacity>
            ) : images ? (
              <FastImage
                style={styles.foodImg}
                // resizeMode="cover"
                source={{uri: images}}
                resizeMode={FastImage.resizeMode.contain}
              />
            ) : (
              <View style={styles.foodImg} />
            )}
            <View style={{paddingLeft: scale(space_12)}}>
              <View style={[Gstyles.flexDirectionRow, {alignItems: 'center'}]}>
                <Text
                  style={
                    (Gstyles.txt_13_bold_Green_100,
                    {marginRight: verticalScale(space_4)})
                  }>
                  {item_name || 'unknown'}
                </Text>
                {(category === 2 || category === 3 || category == 4) && (
                  <CheckInfoSvg size={'sm'} />
                )}
              </View>
              <View style={styles.brand}>
                <View style={Gstyles.flexDirectionRow}>
                  {item?.brand_name !== 'Sculp' && (
                    <Text style={[Gstyles.txt_11_Gray_300, styles.titleTxt]}>
                      {item?.brand_name}
                    </Text>
                  )}
                  {servingS && (
                    <Text style={[Gstyles.txt_11_Gray_400]}>{servingS}g</Text>
                  )}
                </View>
                <View style={styles.viewInfo}>
                  <View style={Gstyles.flexDirectionRow}>
                    <Text style={[Gstyles.txt_8_Gray_400]}>P:</Text>
                    <Text
                      style={[
                        Gstyles.txt_8_Gray_400,
                        {color: Colors.BLUE_600},
                      ]}>{`${protein || 0}`}</Text>
                  </View>

                  <View style={Gstyles.flexDirectionRow}>
                    <Text style={Gstyles.txt_8_Gray_400}>F:</Text>
                    <Text
                      style={[
                        Gstyles.txt_8_Gray_400,
                        {color: Colors.PURPLE_600},
                      ]}>{`${fat || 0}`}</Text>
                  </View>
                  <View style={Gstyles.flexDirectionRow}>
                    <Text style={Gstyles.txt_8_Gray_400}>C:</Text>
                    <Text
                      style={[
                        Gstyles.txt_8_Gray_400,
                        {color: Colors.RED_600},
                      ]}>{`${carb || 0}`}</Text>
                  </View>
                </View>
                {/* {category < packageCat && <CheckInfoSvg size={'sm'} />} */}
              </View>
            </View>
          </View>
          <View style={styles.favC}>
            <TouchableOpacity
              style={styles.fav}
              onPress={() => {
                onPressFav();
              }}>
              {Favorites ? <HeartColFav /> : <HeartFav />}
            </TouchableOpacity>
          </View>
        </View>
      </ContainerCardMain>
      {/* </View>
      </TouchableNativeFeedback> */}
    </View>
  );
}

export default React.memo(FoodSelection);

const styles = StyleSheet.create({
  contentCard: {
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_16),
  },
  titleTxt: {
    paddingRight: scale(2),
  },
  foodImg: {
    width: scale(space_48),
    height: verticalScale(space_44),
    borderRadius: 7,
  },
  editSvg: {
    borderColor: Colors.GRAY_900,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    width: '85%',
  },
  brand: {
    alignItems: 'flex-start',
  },
  favC: {
    width: '15%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewInfo: {
    flexDirection: 'row',
    width: '60%',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(space_4),
  },
});
