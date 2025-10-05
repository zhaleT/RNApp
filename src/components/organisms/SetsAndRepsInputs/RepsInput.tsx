import {StyleSheet, Text} from 'react-native';
import React, {memo} from 'react';
import {CustomInputSet} from '~/components';
import {Colors} from '~/style';
import {fontFamily, scale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {InputsProps} from '~/types/setsAndReps';
import {space_8} from '~/constants';

// RepsInput.tsx
const RepsInput = memo(
  ({
    register,
    disiableItem,
    indexInput,
    setIndexInput,
    repsOffer,
    setOffer,
    item,
    formState,
  }: InputsProps) => (
    <>
      <Text style={[Gstyles.txt_13_Gray_200, styles.middle]}>x</Text>
      <CustomInputSet
        width={scale(97)}
        {...register('reps')}
        disabled={disiableItem || indexInput === -1}
        rightText={'reps'}
        placeholder={repsOffer ? Number(repsOffer).toString() : ''}
        FontFamily={fontFamily.semibold}
        {...{formState}}
        keyboardType="decimal-pad"
        onSubmitEditing={() => setIndexInput(2)}
        offer={repsOffer || ''}
        autoFocus={indexInput === 1}
        setIndexInput={() => indexInput !== 1 && setIndexInput(1)}
        onChangeTxt={text => {
          setOffer && setOffer(text);
        }}
        rightComponent={
          <Text
            style={[
              Gstyles.txt_13_400_Gray_400,
              {top: -15, right: 10},
              item?.setType === 1 &&
                indexInput === 1 && {backgroundColor: Colors.GRAY_1000},
            ]}>
            {item?.setType === 1 ? 'M' : 'MM'}
          </Text>
        }
        rightComponentIcon={item?.setType !== 0}
      />
    </>
  ),
  (prevProps, nextProps) =>
    prevProps.indexInput === nextProps.indexInput &&
    prevProps.formState === nextProps.formState &&
    prevProps.register === nextProps.register &&
    prevProps.setIndexInput === nextProps.setIndexInput &&
    prevProps.repsOffer === nextProps.repsOffer &&
    prevProps.setOffer === nextProps.setOffer &&
    prevProps.disiableItem === nextProps.disiableItem &&
    prevProps.item === nextProps.item,
);
export default RepsInput;
const styles = StyleSheet.create({
  middle: {
    fontFamily: fontFamily.bold,
    marginHorizontal: scale(space_8),
  },
});
