import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {AllPortion, ContainerCardMain} from '~/components';
import {space_12, space_8, space_4} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {BowlSvg} from '~/assets/icons';
import {Colors} from '~/style';
import {SummaryItems} from '~/types/weeklyCh';

const SummaryItem: React.FC<{item: SummaryItems}> = React.memo(
  ({item}: {item: SummaryItems}) => {
    return (
      <View style={styles.viewCard}>
        <ContainerCardMain>
          <View style={styles.viewMainContentCard}>
            <Text style={Gstyles.txt_16_bold_Green_100}>{item.day}</Text>
            <AllPortion
              vP={item.data.reduce((sum, itemP) => sum + itemP.proteinT, 0)}
              vF={item.data.reduce((sum, itemF) => sum + itemF.fatT, 0)}
              vC={item.data.reduce((sum, itemC) => sum + itemC.carbsT, 0)}
              showWarning={true}
              totalOff={true}
              showCal={true}
            />
            {item.data.map((itemM, indexM) => {
              return (
                <View style={styles.viewCard}>
                  <ContainerCardMain>
                    <View style={styles.viewContentCard}>
                      <View style={[Gstyles.flexDirectionRow]}>
                        <BowlSvg />
                        <Text
                          style={[Gstyles.txt_13_bold_Green_100, styles.title]}>
                          Meal {indexM + 1}
                        </Text>
                      </View>
                      <View style={styles.viewInfo}>
                        <View style={Gstyles.flexDirectionRow}>
                          <Text style={Gstyles.txt_13_Gray_400}>P:</Text>
                          <Text
                            style={[
                              Gstyles.txt_13_Gray_400,
                              {color: Colors.BLUE_600},
                            ]}>
                            {itemM.proteinT}
                          </Text>
                        </View>

                        <View style={Gstyles.flexDirectionRow}>
                          <Text style={Gstyles.txt_13_Gray_400}>F:</Text>
                          <Text
                            style={[
                              Gstyles.txt_13_Gray_400,
                              {color: Colors.PURPLE_600},
                            ]}>
                            {' '}
                            {itemM.fatT}
                          </Text>
                        </View>
                        <View style={Gstyles.flexDirectionRow}>
                          <Text style={Gstyles.txt_13_Gray_400}>C:</Text>
                          <Text
                            style={[
                              Gstyles.txt_13_Gray_400,
                              {color: Colors.RED_600},
                            ]}>
                            {' '}
                            {itemM.carbsT}
                          </Text>
                        </View>
                      </View>
                      <Text style={Gstyles.txt_13_Green_100}>{itemM.time}</Text>
                    </View>
                  </ContainerCardMain>
                </View>
              );
            })}
          </View>
        </ContainerCardMain>
      </View>
    );
  },
);
export default SummaryItem;
const styles = StyleSheet.create({
  viewInfo: {
    flexDirection: 'row',
    width: '40%',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  viewCard: {
    marginVertical: verticalScale(space_8),
  },
  viewContentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(space_12),
    paddingHorizontal: scale(space_12),
  },
  viewMainContentCard: {
    paddingVertical: verticalScale(space_12),
    paddingHorizontal: scale(space_12),
  },
  title: {
    marginTop: verticalScale(space_4),
    marginLeft: scale(space_4),
  },
});
