import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {
  BlurViewHeader,
  CustomButton,
  HeaderComponent,
  ImageBackground,
  ModalContainer,
} from '~/components';
import WheelPicker from '@quidone/react-native-wheel-picker';
import {headerSize, space_12, space_20, space_40} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {useOnBoardingStep4} from '~/hooks/useOnBoarding';

const Step4: React.FC<{}> = memo(() => {
  const {
    clickStartDate,
    Event,
    updateEvent,
    startDates,
    dietGoal,
    clickTargetWeight,
    dietType,
    targetWeight,
    mu,
    itemWeight,
    endDates,
    checkDisabled,
    onClick,
    showWarningEndDate,
    setShowWarningEndDate,
    changeItems,
    dietEndDateText,
  } = useOnBoardingStep4();

  return (
    <ImageBackground>
      <HeaderComponent
        isBack={true}
        namePage={'Onboarding questions'}
        sideBar={false}
      />
      <View style={styles.main}>
        <View style={styles.container}>
          <View style={styles.view}>
            <Text style={[Gstyles.txt_16_bold_Green_100]}>Diet Start date</Text>
            <TouchableOpacity onPress={clickStartDate}>
              <Text style={[Gstyles.txt_14_Green_100, styles.txt]}>
                {Event.dateStartConfirm ? Event.dateStartConfirm : 'Start date'}
              </Text>
            </TouchableOpacity>
          </View>
          {Event.showStartDate && (
            <View style={styles.viewDate}>
              <View style={styles.viewPicker}>
                <WheelPicker
                  data={startDates}
                  value={
                    Event.dateStart ? Event.dateStart : startDates[1].value
                  }
                  onValueChanged={({item: {value}}) =>
                    updateEvent({
                      dateStart: value,
                    })
                  }
                  style={styles.picker}
                  itemTextStyle={{
                    fontSize: 18,
                  }}
                  enableScrollByTapOnItem={true}
                />
              </View>
              <View style={styles.viewBtnTime}>
                <CustomButton
                  styleContainer={[styles.center]}
                  type="small-tertiary"
                  text={'Cancel'}
                  onPress={() => {
                    updateEvent({
                      showStartDate: false,
                    });
                  }}
                  width={140}
                />
                <CustomButton
                  styleContainer={[styles.center]}
                  type="small-primary"
                  text={'Confirm'}
                  onPress={() => {
                    updateEvent({
                      showStartDate: false,
                      dateStartConfirm: Event.dateStart,
                    });
                  }}
                  width={140}
                />
              </View>
            </View>
          )}

          <View style={styles.view}>
            <Text style={Gstyles.txt_16_bold_Green_100}>Target weight</Text>
            <TouchableOpacity onPress={clickTargetWeight}>
              <Text
                style={[
                  dietGoal === 2 || dietType === 2
                    ? [Gstyles.txt_14_Green_100, styles.txt]
                    : [Gstyles.txt_14_Gray_400],
                ]}>
                {targetWeight === ' 0'
                  ? 'Target weight'
                  : Event.targetWeight
                  ? dietType === 1
                    ? `${Event.targetWeight} ${mu === '1' ? 'KG' : 'LB'}`
                    : Event.weight
                  : 'Target weight'}
              </Text>
            </TouchableOpacity>
          </View>
          {Event.showTargetWeight && (
            <View style={styles.viewDate}>
              <View style={styles.viewPicker}>
                <WheelPicker
                  data={itemWeight}
                  value={Event.weight}
                  onValueChanged={({item: {value}}) =>
                    updateEvent({
                      weight: value,
                    })
                  }
                  style={styles.picker}
                  itemTextStyle={{
                    fontSize: 18,
                  }}
                  enableScrollByTapOnItem={true}
                />
              </View>
              <View style={styles.viewBtnTime}>
                <CustomButton
                  styleContainer={[styles.center]}
                  type="small-tertiary"
                  text={'Cancel'}
                  onPress={() => {
                    updateEvent({
                      showTargetWeight: false,
                    });
                  }}
                  width={140}
                />
                <CustomButton
                  styleContainer={[styles.center]}
                  type="small-primary"
                  text={'Confirm'}
                  onPress={() => {
                    updateEvent({
                      showTargetWeight: false,
                      targetWeight: parseFloat(Event.weight.split(' ')[0]),
                      dateEnd: '',
                    });
                  }}
                  width={140}
                />
              </View>
            </View>
          )}
          <View style={styles.view}>
            <Text style={Gstyles.txt_16_bold_Green_100}>Diet end date</Text>
            <TouchableOpacity
              onPress={() => {
                if (dietGoal === 2 || dietType === 2 || dietType === 1) {
                  updateEvent({
                    showStartDate: false,
                    showEndDate: true,
                    showTargetWeight: false,
                  });
                }
              }}>
              <Text
                style={[
                  dietGoal === 2 || dietType === 2 || dietType === 1
                    ? [Gstyles.txt_14_Gray_100, styles.txt]
                    : Gstyles.txt_14_Gray_400,
                ]}>
                {dietEndDateText}
              </Text>
            </TouchableOpacity>
          </View>
          {Event.showEndDate && endDates.length > 0 && (
            <View style={styles.viewDate}>
              <View style={styles.viewPicker}>
                <WheelPicker
                  data={endDates}
                  value={Event.dateEnd ? Event.dateEnd : endDates[0].value}
                  onValueChanged={({item: {value}}) =>
                    updateEvent({
                      dateEnd: value,
                    })
                  }
                  style={styles.picker}
                  itemTextStyle={{
                    fontSize: 18,
                  }}
                  enableScrollByTapOnItem={true}
                />
              </View>
              <View style={styles.viewBtnTime}>
                <CustomButton
                  styleContainer={[styles.center]}
                  type="small-tertiary"
                  text={'Cancel'}
                  onPress={() => {
                    updateEvent({
                      showEndDate: false,
                    });
                  }}
                  width={140}
                />
                <CustomButton
                  styleContainer={[styles.center]}
                  type="small-primary"
                  text={'Confirm'}
                  onPress={() => {
                    updateEvent({
                      showEndDate: false,
                      dateEndConfirm: Event.dateEnd
                        ? Event.dateEnd
                        : endDates[0].value,
                      dateEnd: Event.dateEnd
                        ? Event.dateEnd
                        : endDates[0].value,
                    });
                  }}
                  width={140}
                />
              </View>
            </View>
          )}
        </View>
        <View style={styles.viewBtn}>
          <CustomButton
            styleContainer={[styles.center]}
            type={checkDisabled ? 'medium-disabled' : 'medium-primary'}
            disabled={checkDisabled}
            text={'continue'}
            onPress={onClick}
          />
        </View>

        {showWarningEndDate.show && (
          <ModalContainer
            isVisible={showWarningEndDate.show}
            onPressOk={() => changeItems()}
            header={'Warning'}
            notExistClose={false}
            subTitle={showWarningEndDate.txt}
            okTxt={'ok'}
            danger={false}
            justify={true}
            onClose={() => {
              setShowWarningEndDate({
                show: false,
                txt: '',
                changeWeight: false,
              });
            }}
          />
        )}
        {showWarningEndDate.show && <BlurViewHeader />}
      </View>
    </ImageBackground>
  );
});
export default Step4;
const styles = StyleSheet.create({
  main: {
    width: '100%',
    flex: 1,
    marginTop: verticalScale(headerSize + space_12),
  },
  txt: {
    textDecorationLine: 'underline',
  },
  view: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '84%',
    marginVertical: verticalScale(space_12),
  },
  viewDate: {
    flexDirection: 'column',
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_40),
    right: scale(space_20),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    alignItems: 'center',
  },
  viewBtnTime: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: verticalScale(space_20),
  },
  picker: {backgroundColor: Colors.WHITE, width: '100%'},
  viewPicker: {
    width: '100%',
  },
});
