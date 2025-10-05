import React, {useState} from 'react';
import {
  Text,
  ScrollView,
  StyleSheet,
  View,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import {BowlSvg, CheckInfoSvg, CustomFoodSvg} from '~/assets/icons';
import {Colors} from '~/style';
import {AllPortion} from '~/components';
import {
  categoryDiet,
  heightSize,
  space_12,
  space_20,
  space_28,
  space_4,
  space_44,
  space_48,
  space_8,
  space_80,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import FastImage from 'react-native-fast-image';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import {scale, verticalScale} from '~/utils/styles';

function GenericCard({
  header = '',
  vP = 0,
  tP = 1,
  vF = 0,
  tF = 1,
  vC = 0,
  tC = 1,
  onPP = () => {},
  onMP = () => {},
  onPF = () => {},
  onMF = () => {},
  onPC = () => {},
  onMC = () => {},
  onPress = () => {},
  editable = false,
  txt = '',
  showValue = true,
  totalOff = false,
  activeItem = false,
  food = '',
  singleValue = false,
  emptyView = false,
  showWarning = false,
  showFood = false,
  clickWarning = () => {},
  disable = false,
  showInfo = false,
  background = Colors.GRAY_1000,
  marginTop = verticalScale(space_12),
  longPress = false,
  showCal = false,
}: {
  header?: string;
  vP?: number;
  tP?: number;
  vF?: number;
  tF?: number;
  vC?: number;
  tC?: number;
  onPP?: () => void;
  onMP?: () => void;
  onPF?: () => void;
  onMF?: () => void;
  onPC?: () => void;
  onMC?: () => void;
  onPress?: () => void;
  editable?: boolean;
  txt?: string;
  showValue?: boolean;
  totalOff?: boolean;
  activeItem?: boolean;
  food?: any;
  singleValue?: boolean;
  emptyView?: boolean;
  showWarning?: boolean;
  showFood?: boolean;
  clickWarning?: () => void;
  disable?: boolean;
  showInfo?: boolean;
  background?: string;
  marginTop?: number;
  longPress?: boolean;
  showCal?: boolean;
}) {
  const [showFoods, setShowFoods] = useState(showFood);
  const [onClick, setOnClick] = useState(disable);
  return (
    <View
      style={[
        styles.main,
        !disable && !editable && !onClick && Gstyles.shadowL2T1,
        {
          marginTop: verticalScale(marginTop),
        },
      ]}>
      <View
        style={[
          activeItem
            ? {
                borderColor: Colors.GREEN_600,
                borderWidth: 1,
              }
            : {},
          !disable && !editable && !onClick && Gstyles.shadowL1T1,
          !onClick
            ? {backgroundColor: background, borderRadius: 10}
            : {backgroundColor: Colors.GRAY_1100},
          styles.touch,
        ]}>
        <View style={[styles.container]}>
          <Pressable
            onPressIn={() => !disable && setOnClick(true)}
            onPressOut={() => !disable && setOnClick(false)}
            onLongPress={() => longPress && !disable && onPress()}
            onPress={() => !longPress && !disable && onPress()}>
            <View style={styles.title}>
              <View style={[Gstyles.flexDirectionRow, {alignItems: 'center'}]}>
                <BowlSvg />
                <Text
                  style={[Gstyles.txt_13_bold_Green_100, styles.headerTitle]}>
                  {header}
                </Text>
              </View>
              {showInfo && (
                <View style={styles.viewInfo}>
                  <View style={Gstyles.flexDirectionRow}>
                    <Text style={Gstyles.txt_13_Gray_400}>P:</Text>
                    <Text
                      style={[
                        Gstyles.txt_13_Gray_400,
                        {color: Colors.BLUE_600},
                      ]}>{`${tP}`}</Text>
                  </View>

                  <View style={Gstyles.flexDirectionRow}>
                    <Text style={Gstyles.txt_13_Gray_400}>F:</Text>
                    <Text
                      style={[
                        Gstyles.txt_13_Gray_400,
                        {color: Colors.PURPLE_600},
                      ]}>{`${tF}`}</Text>
                  </View>
                  <View style={Gstyles.flexDirectionRow}>
                    <Text style={Gstyles.txt_13_Gray_400}>C:</Text>
                    <Text
                      style={[
                        Gstyles.txt_13_Gray_400,
                        {color: Colors.RED_600},
                      ]}>{`${tC}`}</Text>
                  </View>
                </View>
              )}
              <Text style={[Gstyles.txt_13_bold_Green_100]}>{txt}</Text>
              {food && (!txt || txt === '') && (
                <TouchableOpacity
                  style={styles.viewFood1}
                  onPress={() => {
                    setShowFoods(!showFoods);
                  }}>
                  <SimpleLineIcons
                    name={showFoods ? 'arrow-up' : 'arrow-down'}
                    color={!showFoods ? Colors.GRAY_100 : Colors.GRAY_500}
                  />
                </TouchableOpacity>
              )}
            </View>
            {!showInfo && (
              <View
                style={{
                  marginTop: verticalScale(editable ? space_28 : space_12),
                }}>
                <AllPortion
                  vP={vP}
                  tP={tP}
                  vF={vF}
                  tF={tF}
                  vC={vC}
                  tC={tC}
                  onPP={onPP}
                  onMP={onMP}
                  onPF={onPF}
                  onMF={onMF}
                  onPC={onPC}
                  onMC={onMC}
                  editable={editable}
                  showValue={showValue}
                  totalOff={totalOff}
                  singleValue={singleValue}
                  emptyView={emptyView}
                  showWarning={showWarning}
                  clickWarning={clickWarning}
                  showCal={showCal}
                />
              </View>
            )}

            {showFoods && food && food.length > 1 && (
              <ScrollView style={styles.viewMainFood}>
                {JSON.parse(food).map((currentItem: any) => {
                  return (
                    <Pressable
                      onPressIn={() => !disable && setOnClick(true)}
                      onPressOut={() => !disable && setOnClick(false)}
                      onLongPress={() => longPress && !disable && onPress()}
                      onPress={() => !longPress && !disable && onPress()}>
                      <View style={styles.viewFood} key={Math.random() + ''}>
                        <View>
                          <Text style={Gstyles.txt_13_bold_Green_100}>
                            {currentItem.item_name}
                          </Text>
                          <View style={styles.brand}>
                            <Text style={[styles.txt, Gstyles.txt_10_Gray_300]}>
                              {categoryDiet[currentItem.category]}
                            </Text>
                            {currentItem.category <= 4 &&
                              currentItem.category !== 0 && (
                                <View
                                  style={{
                                    top: verticalScale(3),
                                    left: scale(5),
                                  }}>
                                  <CheckInfoSvg size={'sm'} />
                                </View>
                              )}
                          </View>
                          <Text style={[styles.txt, Gstyles.txt_10_Gray_300]}>
                            {currentItem?.servingS} g
                          </Text>
                        </View>
                        <View>
                          {currentItem?.images === 'cat0' ? (
                            <CustomFoodSvg />
                          ) : currentItem?.images ? (
                            <FastImage
                              style={styles.foodImg}
                              resizeMode={FastImage.resizeMode.contain}
                              source={{uri: currentItem?.images}}
                            />
                          ) : (
                            <View />
                          )}
                        </View>
                      </View>
                    </Pressable>
                  );
                })}
              </ScrollView>
            )}
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default React.memo(GenericCard);

const styles = StyleSheet.create({
  viewMainFood: {
    paddingHorizontal: scale(space_4),
    marginTop: verticalScale(space_12),
    maxHeight: verticalScale(heightSize),
  },
  viewFood: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: verticalScale(space_20),
  },
  txt: {
    marginTop: verticalScale(space_4),
  },
  headerTitle: {
    paddingLeft: scale(space_8),
  },
  title: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  main: {width: '100%', borderRadius: 10},
  touch: {
    borderRadius: 10,
  },
  container: {
    borderRadius: 10,
    paddingVertical: verticalScale(space_20),
    paddingHorizontal: scale(space_20),
    justifyContent: 'space-between',
    width: '100%',
  },
  foodImg: {
    width: scale(space_48),
    height: verticalScale(space_44),
    borderRadius: 7,
  },
  brand: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  viewFood1: {
    width: scale(space_80),
    height: verticalScale(space_20),
    alignItems: 'flex-end',
  },
  viewInfo: {
    flexDirection: 'row',
    width: '40%',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
});
