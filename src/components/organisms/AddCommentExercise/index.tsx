import {StyleSheet, Text, View} from 'react-native';
import React, {memo, useEffect} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {verticalScale} from '~/utils/styles';
import {CustomButton, CustomInput, ModalMain} from '~/components';
import {FormProvider, useForm} from 'react-hook-form';
import {space_20} from '~/constants';

interface Props {
  show: boolean;
  close: () => void;
  onPressComment: (text: string) => void;
  comment: string;
}

const AddCommentExercise: React.FC<Props> = memo(
  props => {
    const methods = useForm({
      mode: 'onChange',
    });
    const {register, formState, getValues} = methods;
    useEffect(() => {
      methods.reset({comment: props.comment || ''});
    }, [methods, props.comment]);
    return (
      <ModalMain show={props.show}>
        <View style={styles.mainContainer}>
          <FormProvider {...methods}>
            <View style={{height: verticalScale(140)}}>
              <Text style={[Gstyles.txt_20_bold_Gray_100, styles.text]}>
                Add comment exercise
              </Text>
              <CustomInput
                {...register('comment')}
                placeholder2="Add comment..."
                placeholder="Comment"
                {...{formState}}
              />
            </View>
            <View style={styles.viewBtn}>
              <CustomButton
                type={'small-tertiary'}
                text="Cancel"
                onPress={props.close}
              />
              <CustomButton
                type={'small-primary'}
                text="Confirm"
                onPress={() => props.onPressComment(getValues('comment'))}
              />
            </View>
          </FormProvider>
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) =>
    prevProps.show === nextProps.show &&
    prevProps.comment === nextProps.comment &&
    prevProps.close === nextProps.close,
);
export default AddCommentExercise;

const styles = StyleSheet.create({
  text: {
    textAlign: 'justify',
    paddingVertical: verticalScale(space_20),
  },
  mainContainer: {
    padding: verticalScale(space_20),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
