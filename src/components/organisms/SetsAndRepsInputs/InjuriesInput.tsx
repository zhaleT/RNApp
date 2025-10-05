import {View} from 'react-native';
import React, {memo} from 'react';
import {CustomInputSet} from '~/components';
import {Colors} from '~/style';
import {fontFamily, verticalScale} from '~/utils/styles';
import {space_8} from '~/constants';
import {InputsProps} from '~/types/setsAndReps';
// InjuriesInput.tsx
const InjuriesInput = memo(
  ({register, formState, indexInput, setIndexInput}: InputsProps) => (
    <View style={{paddingBottom: verticalScale(space_8)}}>
      <CustomInputSet
        width={'100%'}
        {...register('injuries')}
        placeholder={'comments about injury / pain'}
        {...{formState}}
        onSubmitEditing={() => setIndexInput(0)}
        autoFocus={indexInput === 3}
        setIndexInput={() => indexInput !== 3 && setIndexInput(3)}
        FontFamily={fontFamily.regular}
        color={Colors.RED_500}
        multiline={true}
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
export default InjuriesInput;
