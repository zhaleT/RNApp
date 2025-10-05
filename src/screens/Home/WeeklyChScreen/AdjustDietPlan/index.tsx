import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {
  CustomButton,
  HeaderComponent,
  ImageBackground,
  ThreeOption,
} from '~/components';
import {
  headerSize,
  space_12,
  space_20,
  space_8,
  adjustDietPlanItems,
  space_32,
  space_40,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {CheckBoxNoSvg, CheckBoxSvg} from '~/assets/icons';
import {navigate} from '~/navigation/Methods';

const AdjustDietPlan: React.FC<{route: any}> = React.memo(
  ({route}) => {
    const {typePlan, typeIncreaseDecrease} = route.params;
    const [dietPlanType, setDietPlanType] = useState(
      adjustDietPlanItems[typePlan],
    );

    const [amountCarb, setAmountCarb] = useState(typeIncreaseDecrease);

    return (
      <ImageBackground>
        <HeaderComponent isBack={true} namePage={'Diet'} sideBar={true} />
        <View style={styles.main}>
          <View>
            <Text style={Gstyles.txt_20_bold_Green_100}>Adjust diet plan</Text>
            <Text style={[Gstyles.txt_14_Gray_100, styles.txt]}>
              You’re losing weight super fast. If you’re not feeling extremely
              hungry or tired, you can totally stay at your nutrient level.
              However if you choose to increase nutrients, you will still be on
              track!
            </Text>
          </View>
          <Text style={[Gstyles.txt_20_bold_Green_100, styles.txtHeader]}>
            Recommended
          </Text>
          <View style={styles.viewText}>
            <View style={{marginTop: verticalScale(2)}}>
              {adjustDietPlanItems[typePlan] == dietPlanType ? (
                <CheckBoxSvg size="18" />
              ) : (
                <CheckBoxNoSvg size="18" />
              )}
            </View>
            <View style={styles.viewText2}>
              <Text style={[Gstyles.txt_14_Gray_100]}>
                {adjustDietPlanItems[typePlan]?.label}
              </Text>
              <Text
                style={[
                  Gstyles.txt_14_Gray_400,
                  {marginTop: verticalScale(2)},
                ]}>
                {adjustDietPlanItems[typePlan]?.descreiption}
              </Text>
            </View>
          </View>
          <Text style={[Gstyles.txt_20_bold_Green_100, styles.txtHeader]}>
            All options
          </Text>
          <View>
            {adjustDietPlanItems.map((item, index) => (
              <View style={styles.viewText} key={index}>
                <TouchableOpacity
                  style={{marginTop: verticalScale(2), flexDirection: 'row'}}
                  onPress={() => {
                    setAmountCarb(0);
                    setDietPlanType(item);
                  }}>
                  {dietPlanType?.value === item.value ? (
                    <CheckBoxSvg size="18" />
                  ) : (
                    <CheckBoxNoSvg size="18" />
                  )}

                  <View style={styles.viewText2}>
                    <Text style={[Gstyles.txt_14_Gray_100]}>{item.label}</Text>
                    <Text
                      style={[
                        Gstyles.txt_14_Gray_400,
                        {marginTop: verticalScale(2)},
                      ]}>
                      {item.descreiption}
                    </Text>
                    {(item.value === 1 || item.value === 3) &&
                      dietPlanType?.value === item.value && (
                        <ThreeOption
                          width="30%"
                          plan={amountCarb}
                          setPlan={val => setAmountCarb(val)}
                          items={['Small', 'Medium', 'Large']}
                          marginTop={verticalScale(space_12)}
                        />
                      )}
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </View>
          <View style={styles.continueBtn}>
            <CustomButton
              type="small-primary"
              text={'Continue'}
              onPress={() => {
                navigate('SummaryRoot', {
                  screen: 'SummaryScreen',
                  params: {
                    dietPlanType: dietPlanType,
                    amountCarb: amountCarb,
                  },
                });
              }}
            />
          </View>
        </View>
      </ImageBackground>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.route.params.typePlan === nextProps.route.params.typePlan &&
      prevProps.route.params.typeIncreaseDecrease ===
        nextProps.route.params.typeIncreaseDecrease
    );
  },
);
export default AdjustDietPlan;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: '100%',
    paddingHorizontal: scale(space_20),
    marginTop: verticalScale(headerSize - space_8),
  },
  txt: {
    paddingTop: verticalScale(space_8),
    textAlign: 'justify',
  },
  viewText2: {
    width: '90%',
    alignItems: 'flex-start',
    marginLeft: scale(space_12),
    textAlign: 'justify',
  },
  txtHeader: {
    paddingTop: verticalScale(space_20),
  },
  viewText: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: verticalScale(space_12),
  },
  continueBtn: {
    position: 'absolute',
    bottom: verticalScale(space_32),
    right: scale(space_40),
  },
});
