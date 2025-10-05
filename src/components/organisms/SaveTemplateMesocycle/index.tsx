import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {CustomButton, CustomInput, ModalMain} from '~/components';
import {FormProvider, useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import {space_20} from '~/constants';

interface Props {
  show: boolean;
  close: any;
  save: any;
}
const schema = yup.object().shape({
  nameW: yup.string().required('This field is required'),
});
export default function SaveTemplateMesocycle(props: Props) {
  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const {register, formState, getValues} = methods;

  return (
    <ModalMain show={props.show} backgroundClick={props.close}>
      <FormProvider {...methods}>
        <View style={styles.main}>
          <Text style={[Gstyles.txt_13_Gray_100, styles.text]}>
            Choose a name for the template
          </Text>
          <CustomInput
            {...register('nameC')}
            placeholder2="Name..."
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
          <View style={{width: scale(10)}}></View>
          <CustomButton
            type={'small-primary'}
            text="Save"
            onPress={() => props.save(getValues('nameC'))}
          />
        </View>
      </FormProvider>
    </ModalMain>
  );
}

const styles = StyleSheet.create({
  main: {height: verticalScale(140), paddingHorizontal: scale(space_20)},
  text: {
    paddingVertical: verticalScale(space_20),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: verticalScale(space_20),
    width: '90%',
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
});
