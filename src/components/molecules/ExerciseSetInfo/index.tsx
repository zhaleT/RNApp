import React, {memo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import {Colors} from '~/style';
import {TargetSvg} from '~/assets/icons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Gstyles} from '~/style/Gstyles';
import {space_16, space_4} from '~/constants';
import {scale} from '~/utils/styles';
import {ExerciseSetInfoProps} from '~/types/setsAndReps';
import {RootState} from '~/store';

const ExerciseSetInfo: React.FC<ExerciseSetInfoProps> = memo(
  ({item, selected}) => {
    const {mu} = useSelector((state: RootState) => state?.user?.value);
    return (
      <>
        <Text
          style={[
            Gstyles.txt_13_bold_Gray_600,
            styles.MainText,
            selected ? {color: Colors.GRAY_100} : {},
          ]}>
          {'  '}
          {item?.weight
            ? mu === '1'
              ? Number((Number(item?.weight) / 2.20462).toFixed(2))
              : Number(item?.weight) || ''
            : mu === ' 1'
            ? Number((Number(item?.weightOffer) / 2.20462).toFixed(2))
            : Number(item?.weightOffer) || ''}
        </Text>

        <Text
          style={[
            Gstyles.txt_10_Gray_600,
            styles.textDetails,
            selected ? {color: Colors.GRAY_300} : {},
          ]}>
          {mu === '1' ? 'kg' : 'lbs'}
        </Text>
        {(item?.reps || item?.repsOffer) && (
          <>
            <Text
              style={[
                Gstyles.txt_13_bold_Gray_600,
                styles.MainText,
                selected ? {color: Colors.GRAY_100} : {},
              ]}>
              {' '}
              x{' '}
            </Text>

            <Text
              style={[
                Gstyles.txt_13_bold_Gray_600,
                styles.MainText,
                selected ? {color: Colors.GRAY_100} : {},
              ]}>
              {item?.reps ? Number(item?.reps) : Number(item?.repsOffer)}
            </Text>
            {item.setType > 0 ? (
              <Text style={styles.txtSetType}>
                {item.setType === 1 ? 'M' : item.setType === 2 ? 'MM' : ''}
              </Text>
            ) : null}
            <Text
              style={[
                Gstyles.txt_10_Gray_600,
                styles.textDetails,
                selected ? {color: Colors.GRAY_300} : {},
              ]}>
              reps
            </Text>
          </>
        )}

        {item.repsOffer != null &&
          item.repsOffer !== '' &&
          item?.endTime !== null && (
            <View style={{marginLeft: scale(space_16)}}>
              {item.reps && Number(item.reps) > Number(item.repsOffer) ? (
                <AntDesign
                  name="arrowup"
                  color={selected ? Colors.GREEN_500 : Colors.GRAY_600}
                />
              ) : item.reps && Number(item.reps) < Number(item.repsOffer) ? (
                <AntDesign
                  name="arrowdown"
                  color={selected ? Colors.RED_500 : Colors.GRAY_600}
                />
              ) : Number(item.reps) === Number(item.repsOffer) ? (
                <TargetSvg
                  color={selected ? Colors.GRAY_300 : Colors.GRAY_600}
                />
              ) : null}
            </View>
          )}
      </>
    );
  },

  (prevProps, nextProps) =>
    prevProps.item === nextProps.item &&
    prevProps.selected === nextProps.selected,
);
const styles = StyleSheet.create({
  textDetails: {
    alignSelf: 'center',
  },
  MainText: {
    paddingLeft: scale(space_4),
  },
  txtSetType: {
    ...Gstyles.txt_8_Gray_400,
    top: -6,
  },
});

export default React.memo(ExerciseSetInfo);
