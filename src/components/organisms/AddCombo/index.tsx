import { StyleSheet, Text, View } from 'react-native';
import React, { memo, useCallback } from 'react';
import { Gstyles } from '~/style/Gstyles';
import { scale, verticalScale } from '~/utils/styles';
import { CustomButton, CustomInput, ModalMain } from '~/components';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSelector, useDispatch } from 'react-redux';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { insert as setAddComboValue } from '~/store/combo/comboSlice';
import { navigate } from '~/navigation/Methods';
import moment from 'moment';
import { useNetInfo } from '@react-native-community/netinfo';
import uuid from 'react-native-uuid';
import { space_20 } from '~/constants';
import { RootState } from '~/store';
import { syncManager } from '~/middleware/syncMiddleware';

interface Props {
  show: boolean;
  item: any;
  close: any;
}
const schema = yup.object().shape({
  nameW: yup.string().required('This field is required'),
});
const AddCombo: React.FC<Props> = memo(props => {
  const netInfo = useNetInfo();
  const dispatch = useDispatch();
  const dataCombo = useSelector((state: RootState) => state?.combo.value);
  const { userId } = useSelector((state: RootState) => state?.user?.value);

  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const { register, formState, getValues } = methods;

  const checkNetwork = useCallback(
    (message = 'No internet connection!\nPlease try again when online.') => {
      if (!syncManager.isOnline) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: message,
          }),
        );
        return false; // ❌ offline
      }
      return true; // ✅ online
    },
    [dispatch],
  );
  const addCombo = () => {
    if (!checkNetwork()) return;
    const name = getValues('nameC');
    if (name != '') {
      const item = dataCombo.find(p => p.name == name);
      if (item) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: 'The combo name is repeated',
          }),
        );
      } else {
        const newItem = {
          proteinT: props.item.proteinT,
          carbsT: props.item.carbsT,
          fatT: props.item.fatT,
          food: props.item.food,
          protein: props.item.protein,
          carbs: props.item.carbs,
          fat: props.item.fat,
          name: name,
          date: moment().toString(),
          isSaveDB: false,
          id: uuid.v4(),
          time: props.item.time,
        };
        dispatch(setAddComboValue(newItem));
        navigate('DietRoot', {
          screen: 'DietScreen',
        });
      }
      props.close();
    }
  };

  return (
    <ModalMain show={props.show} backgroundClick={props.close}>
      <FormProvider {...methods}>
        <View style={styles.main}>
          <Text style={[Gstyles.txt_13_Gray_100, styles.text]}>
            Choose a name for the combo
          </Text>
          <CustomInput
            {...register('nameC')}
            placeholder2="Name..."
            placeholder="Name"
            {...{ formState }}
          />
        </View>
        <View style={styles.viewBtn}>
          <CustomButton
            type={'small-tertiary'}
            text="Cancel"
            onPress={props.close}
          />
          <View style={{ width: scale(10) }}></View>
          <CustomButton type={'small-primary'} text="Save" onPress={addCombo} />
        </View>
      </FormProvider>
    </ModalMain>
  );
});
export default AddCombo;
const styles = StyleSheet.create({
  main: { height: verticalScale(140), paddingHorizontal: scale(space_20) },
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
