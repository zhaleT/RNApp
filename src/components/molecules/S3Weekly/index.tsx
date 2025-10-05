import React, {memo} from 'react';
import {Text, StyleSheet, View, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';
import {RadioBtnActiveSvg, RadioBtnSvg} from '~/assets/icons';
import CustomButton from '~/components/atoms/CustomButton';
import {
  space_12,
  space_16,
  space_20,
  space_32,
  space_36,
  space_60,
  space_68,
} from '~/constants';
import {RootState} from '~/store';
import {Gstyles} from '~/style/Gstyles';
import {S3WeeklyProps} from '~/types/weeklyCh';
import {scale, verticalScale} from '~/utils/styles';

const RadioButtonItem = memo(
  ({
    value,
    textTitle,
    textSubTitle,
    onPressMens,
    mens,
  }: {
    value: number;
    textTitle: string;
    textSubTitle: string;
    onPressMens: (value: number) => void;
    mens: number;
  }) => {
    return (
      <TouchableOpacity
        onPress={() => {
          onPressMens(value);
        }}
        style={[styles.ListItemRadioFix]}>
        {mens === value ? <RadioBtnActiveSvg /> : <RadioBtnSvg />}
        <Text
          style={[Gstyles.txt_16_bold_Gray_100, styles.RadioButtonTextHeader]}>
          {textTitle}
        </Text>
        <Text style={Gstyles.txt_13_Gray_300}> {textSubTitle}</Text>
      </TouchableOpacity>
    );
  },
);
const S3Weekly: React.FC<S3WeeklyProps> = memo(
  ({mens, onPress, onPressMens, onBack}: S3WeeklyProps) => {
    return (
      <View style={styles.container}>
        <View style={[styles.subContainerDetail]}>
          <Text style={[Gstyles.header_20_Green_100, styles.titleDiet]}>
            Are you menstruating?
          </Text>
          <Text style={[Gstyles.txt_11_Gray_300, styles.subTitle]}>
            Symptoms vary for each person. This adds small indicators next to
            the date in progress pics for your convenience.
          </Text>
          <View style={styles.RadioContainer}>
            <RadioButtonItem
              value={1}
              textTitle={'No'}
              textSubTitle={''}
              onPressMens={onPressMens}
              mens={mens}
            />
            <RadioButtonItem
              value={2}
              textTitle={'A week before'}
              textSubTitle={' (Yellow dot)'}
              onPressMens={onPressMens}
              mens={mens}
            />
            <RadioButtonItem
              value={3}
              textTitle={'A week of'}
              textSubTitle={' (Red dot)'}
              onPressMens={onPressMens}
              mens={mens}
            />
          </View>
        </View>

        <View style={[styles.btn]}>
          <CustomButton
            type={'small-tertiary'}
            text={'Back'}
            onPress={onBack}
          />
          <CustomButton
            type={'small-primary'}
            text={'Next'}
            onPress={onPress}
          />
        </View>
      </View>
    );
  },
  (props, nextProps) => {
    return (
      props.mens === nextProps.mens &&
      props.onPress === nextProps.onPress &&
      props.onPressMens === nextProps.onPressMens &&
      props.onBack === nextProps.onBack
    );
  },
);
export default React.memo(S3Weekly);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: scale(350),
  },
  btn: {
    position: 'absolute',
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    bottom: verticalScale(space_32),
  },
  titleDiet: {
    paddingLeft: scale(space_36),
  },
  subContainerDetail: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    flex: 1,
    paddingTop: verticalScale(space_68),
  },
  ListItemRadioFix: {
    paddingHorizontal: scale(space_36),
    paddingVertical: verticalScale(space_16),
    flexDirection: 'row',
    alignItems: 'center',
  },
  RadioButtonTextHeader: {
    paddingLeft: scale(space_12),
  },
  RadioContainer: {
    paddingLeft: scale(space_20),
    paddingTop: verticalScale(space_20),
    paddingRight: scale(space_60),
  },
  subTitle: {
    paddingHorizontal: scale(space_36),
  },
});
