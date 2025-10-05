import {StyleSheet, Text, View} from 'react-native';
import React, {memo} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {verticalScale} from '~/utils/styles';
import {CustomButton, CustomInput, ModalMain} from '~/components';
import {FormProvider, useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import {space_20} from '~/constants';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';

interface Props {
  show: boolean;
  item: userMesocycleModel;
  close: () => void;
  editeName: (name: string) => void;
}
const schema = yup.object().shape({
  nameW: yup.string().required('This field is required'),
});
const EditNameMesocycle: React.FC<Props> = memo(
  props => {
    const methods = useForm({
      resolver: yupResolver(schema),
      mode: 'onChange',
    });
    const {register, formState, getValues} = methods;

    return (
      <ModalMain show={props.show}>
        <View style={styles.mainContainer}>
          <FormProvider {...methods}>
            <View style={{height: verticalScale(140)}}>
              <Text style={[Gstyles.txt_20_bold_Gray_100, styles.text]}>
                Rename mesocycle
              </Text>
              <CustomInput
                {...register('nameC')}
                placeholder2="New name..."
                placeholder="Name"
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
                onPress={() => props.editeName(getValues('nameC'))}
              />
            </View>
          </FormProvider>
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) =>
    prevProps.show === nextProps.show &&
    prevProps.item === nextProps.item &&
    prevProps.editeName === nextProps.editeName &&
    prevProps.close === nextProps.close,
);
export default EditNameMesocycle;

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
