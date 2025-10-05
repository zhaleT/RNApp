import React, {memo} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {RadioBtnActiveSvg, RadioBtnSvg} from '~/assets/icons';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_16, space_20, space_4, space_8} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';

interface IProfileInfoP1 {
  goal: number;
  edit: boolean;
  getMu: (mu: string) => void;
  getSex: (sex: string) => void;
  muUnit: string;
  sexIn: string;
}
const ProfileInfoP1: React.FC<IProfileInfoP1> = memo(
  ({goal, edit, getMu, getSex, muUnit, sexIn}: IProfileInfoP1) => {
    const RadioButtonItem = React.useCallback(
      ({
        textTitle,
        value,
        goalIn,
      }: {
        textTitle: string;
        value: string;
        goalIn?: number;
      }) => {
        const valueRadio = goalIn === 1 ? goal : goalIn === 2 ? muUnit : sexIn;
        const disable = edit && goalIn === 1;
        const changeValue = () => {
          if (goalIn === 2 && edit) {
            // setMuUnit(value);
            getMu(value.toString());
          } else if (goalIn === 3 && edit) {
            getSex(value.toString());
          }
        };
        return (
          <TouchableOpacity
            style={[goalIn == 1 ? styles.goalButtons1 : styles.goalButtons]}
            disabled={disable || !edit}
            onPress={() => {
              valueRadio !== value && edit && changeValue();
            }}>
            <View style={styles.goalContainer}>
              {valueRadio === value ? (
                <RadioBtnActiveSvg color={disable} />
              ) : (
                <RadioBtnSvg />
              )}
              <Text
                style={[
                  Gstyles.txt_11_Gray_100,
                  styles.goalButtonsText,
                  {color: disable ? Colors.GRAY_500 : Colors.GRAY_100},
                ]}>
                {textTitle + ''}
              </Text>
            </View>
          </TouchableOpacity>
        );
      },
      [goal, muUnit, sexIn, edit, getMu, getSex],
    );
    return (
      <View>
        <Text
          style={[
            Gstyles.txt_16_bold_Green_100,
            styles.textTitle,
            {paddingTop: verticalScale(space_8)},
          ]}>
          Unit Measurement:
        </Text>
        <View style={styles.optionCnt}>
          <View style={styles.halfView}>
            <RadioButtonItem
              textTitle="Imperial (lbs/feet)"
              value={'0'}
              goalIn={2}
            />
          </View>
          <View style={styles.halfView}>
            <RadioButtonItem
              textTitle="Metric (kg/Cm)"
              value={'1'}
              goalIn={2}
            />
          </View>
        </View>

        <Text
          style={[
            Gstyles.txt_16_bold_Green_100,
            styles.textTitle,
            {color: edit ? Colors.GRAY_500 : Colors.GREEN_100},
          ]}>
          Goal:
        </Text>
        <Text
          style={[
            Gstyles.txt_11_Gray_300,
            styles.subTitle,
            {color: edit ? Colors.GRAY_500 : Colors.GRAY_300},
          ]}>
          You set this during creating diet plan
        </Text>

        <View style={styles.optionCnt}>
          <View style={styles.halfView}>
            <RadioButtonItem textTitle="Fat Loss" value={'1'} goalIn={1} />
            <RadioButtonItem textTitle="Maintain" value={'4'} goalIn={1} />
            <RadioButtonItem textTitle="Muscle Gain" value={'2'} goalIn={1} />
          </View>
        </View>

        <Text style={[Gstyles.txt_16_bold_Green_100, styles.textTitle]}>
          {' '}
          Your Sex:
        </Text>
        <Text style={[Gstyles.txt_11_Gray_300, styles.subTitle]}>
          To monitor your menstrual bloating during weekly check-ins
        </Text>
        <View style={styles.optionCnt}>
          <View style={styles.halfView}>
            <RadioButtonItem textTitle="Male" value={'0'} goalIn={3} />
          </View>
          <View style={styles.halfView}>
            <RadioButtonItem textTitle="Female" value={'1'} goalIn={3} />
          </View>
        </View>
      </View>
    );
  },
);
export default ProfileInfoP1;

const styles = StyleSheet.create({
  goalButtonsText: {
    paddingLeft: scale(space_12),
  },
  goalButtons: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_16),
  },
  goalButtons1: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_8),
  },
  optionCnt: {
    flexDirection: 'row',
  },
  textTitle: {
    paddingTop: verticalScale(space_16),
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subTitle: {
    paddingBottom: verticalScale(space_4),
  },
  halfView: {
    width: '50%',
  },
});
