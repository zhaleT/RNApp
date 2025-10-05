import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  BlurViewHeader,
  CustomButton,
  HeaderComponent,
  ImageBackground,
  ScrollViewBlur,
  SummaryItem,
  ThreeOption,
} from '~/components';
import {space_12, space_20, space_32, space_40, space_80} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {DecreaseSvg, IncreaseSvg, ReloadSvg} from '~/assets/icons';
import {Colors} from '~/style';
import {useSummary} from '~/hooks/useWeeklyCh';

const Summary: React.FC<{route: any; navigation: any}> = React.memo(
  ({route, navigation}: {route: any; navigation: any}) => {
    const {dietPlanType, amountCarb} = route.params;
    const {data, plan, setPlan, confirmPlanDiet, setIsBlur, isBlur} =
      useSummary({
        dietPlanType,
        amountCarb,
        navigation,
      });
    return (
      <ImageBackground>
        <HeaderComponent isBack={true} namePage={'Diet'} sideBar={true} />
        <View>
          <ScrollViewBlur
            setBlur={setIsBlur}
            paddinBottom={verticalScale(200)}
            marginTop={verticalScale(space_80)}>
            <View style={styles.main}>
              <Text style={[Gstyles.txt_20_bold_Green_100, styles.txtHeader]}>
                Summary
              </Text>
              <View style={styles.viewText}>
                <Text style={[Gstyles.txt_14_Gray_100, {textAlign: 'justify'}]}>
                  below is a summary of your chosen diet adjustment, which will
                  apply starting Monday, Oct 2. Please review and confirm.
                </Text>
              </View>
              <Text style={[Gstyles.txt_20_bold_Green_100, styles.txtHeader]}>
                Selected adjustment
              </Text>
              <View style={styles.viewText}>
                <TouchableOpacity
                  style={{marginTop: verticalScale(2)}}
                  onPress={() => {}}>
                  {dietPlanType.value === 2 ? (
                    <ReloadSvg size={'30'} color={Colors.GRAY_200} />
                  ) : dietPlanType.value === 1 ? (
                    <DecreaseSvg size={'35'} />
                  ) : (
                    <IncreaseSvg size={'35'} />
                  )}
                </TouchableOpacity>
                <View style={styles.viewText2}>
                  <Text style={[Gstyles.txt_14_Gray_100]}>
                    {dietPlanType.label}
                    {dietPlanType.value !== 2 && (
                      <Text style={{fontWeight: 'bold'}}>{` (${
                        ['Small', 'Medium', 'Large'][amountCarb]
                      })`}</Text>
                    )}
                  </Text>
                  <Text
                    style={[
                      Gstyles.txt_14_Gray_400,
                      {marginTop: verticalScale(2)},
                    ]}>
                    {dietPlanType.descreiption}
                  </Text>
                </View>
              </View>
              <View style={styles.viewOldNew}>
                <Text style={[Gstyles.txt_20_bold_Green_100]}>Preview</Text>
                <ThreeOption
                  plan={plan}
                  setPlan={(val: number) => setPlan(val)}
                  items={['Old', 'New']}
                  marginTop={5}
                />
              </View>

              <View>
                {data &&
                  data.map(item => {
                    return <SummaryItem key={item.day} item={item} />;
                  })}
              </View>
            </View>
          </ScrollViewBlur>
          <View style={styles.continueBtn}>
            <CustomButton
              type="large-primary"
              text={'Confirm this week’s plan'}
              onPress={() => confirmPlanDiet()}
              textStyle={{fontSize: scale(16)}}
              width={scale(200)}
            />
          </View>
          {isBlur && <BlurViewHeader />}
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
export default Summary;
const styles = StyleSheet.create({
  main: {
    paddingHorizontal: scale(space_20),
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
  viewOldNew: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
