import {View} from 'react-native';
import React, {memo} from 'react';
import {CustomInputSet} from '~/components';
import {fontFamily, verticalScale} from '~/utils/styles';
import {space_8} from '~/constants';
import {InputsProps} from '~/types/setsAndReps';
// NotesInput.tsx
const NotesInput = memo(
  ({register, formState, indexInput, setIndexInput}: InputsProps) => (
    <View style={{paddingBottom: verticalScale(space_8)}}>
      <CustomInputSet
        width={'100%'}
        {...register('notes')}
        placeholder={'set notes'}
        {...{formState}}
        onSubmitEditing={() => setIndexInput(3)}
        autoFocus={indexInput === 2}
        setIndexInput={() => indexInput !== 2 && setIndexInput(2)}
        FontFamily={fontFamily.regular}
        maxtextArea={true}
        disabled={indexInput === -1}
      />
    </View>
  ),
  (prevProps, nextProps) =>
    prevProps.indexInput === nextProps.indexInput &&
    prevProps.formState === nextProps.formState &&
    prevProps.register === nextProps.register &&
    prevProps.setIndexInput === nextProps.setIndexInput,
);
export default NotesInput;
