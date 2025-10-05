import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {CustomInputSet} from '~/components';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import {space_28} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {InputsProps} from '~/types/setsAndReps';
// SetInput.tsx;
const SetInput = memo(
  ({
    bodyweight,
    userSetting,
    register,
    formState,
    indexInput,
    setIndexInput,
    item,
    updateReps,
    convertWeight,
    disiableItem,
  }: InputsProps) => {
    if (bodyweight === 8) {
      return (
        <View style={styles.viewTxtBodyweight}>
          <Text style={[Gstyles.txt_13_Gray_100, styles.txtInputWeight]}>
            {userSetting && userSetting.mu === '1'
              ? (Number(userSetting.weight) / 2.20462).toFixed(2).toString()
              : userSetting?.weight}
          </Text>
        </View>
      );
    }
    return (
      <CustomInputSet
        width={scale(97)}
        {...register('weight')}
        rightText={userSetting?.mu === '1' ? 'kg' : 'lbs'}
        offer={
          item && item?.weightOffer && convertWeight
            ? convertWeight(item.weightOffer)
            : ''
        }
        placeholder={
          item && item?.weightOffer && convertWeight
            ? Number(convertWeight(item.weightOffer)).toString()
            : ''
        }
        {...{formState}}
        FontFamily={fontFamily.semibold}
        keyboardType="decimal-pad"
        onSubmitEditing={() => setIndexInput(1)}
        autoFocus={indexInput === 0}
        disabled={
          (disiableItem && item?.weight !== '' && item?.weight != null) ||
          indexInput === -1
        }
        inputStyle={styles.inputStyle}
        setIndexInput={() => indexInput !== 0 && setIndexInput(0)}
        onChangeTxt={text => {
          if (
            item?.weightOffer &&
            item?.weightOffer !== '' &&
            item?.repsOffer &&
            item?.repsOffer !== '' &&
            item?.weight !== ''
          ) {
            updateReps && updateReps(text);
          }
        }}
      />
    );
  },
  (prevProps, nextProps) =>
    prevProps.indexInput === nextProps.indexInput &&
    prevProps.formState === nextProps.formState &&
    prevProps.register === nextProps.register &&
    prevProps.setIndexInput === nextProps.setIndexInput &&
    prevProps.updateReps === nextProps.updateReps &&
    prevProps.convertWeight === nextProps.convertWeight &&
    prevProps.bodyweight === nextProps.bodyweight &&
    prevProps.userSetting === nextProps.userSetting &&
    prevProps.item === nextProps.item &&
    prevProps.disiableItem === nextProps.disiableItem,
);
export default SetInput;
const styles = StyleSheet.create({
  txtInputWeight: {
    fontWeight: '700',
  },
  viewTxtBodyweight: {
    width: scale(40),
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputStyle: {
    flex: 1,
    fontFamily: fontFamily.regular,
    height: verticalScale(space_28),
  },
});
