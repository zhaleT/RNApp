import { StyleSheet, Text, View } from 'react-native';
import React, { memo, useCallback, useState } from 'react';
import { Gstyles } from '~/style/Gstyles';
import { scale, verticalScale } from '~/utils/styles';
import { CustomButton, CustomInput, ModalMain } from '~/components';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSelector, useDispatch } from 'react-redux';
import { useNetInfo } from '@react-native-community/netinfo';
import { setEndDiet } from '~/store/onboardingDiet/onboardingDietSlice';
import { remove as endDiet } from '~/store/diet/dietSlice';
import { space_12, space_20 } from '~/constants';
import notifee from '@notifee/react-native';
import { saveEndOtherOnboardingDietDB } from '~/functions/savaDataDiet';
import { RootState } from '~/store';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { syncManager } from '~/middleware/syncMiddleware';
interface Props {
  show: boolean;
  close: any;
  endMyDiet: any;
}
const schema = yup.object().shape({
  nameW: yup.string().required('This field is required'),
});
const EndDiet: React.FC<Props> = memo(props => {
  const dispatch = useDispatch();
  const netInfo = useNetInfo();
  const onboardingDiet = useSelector(
    (state: RootState) => state?.onboardingDiet.value,
  );
  const diets = useSelector((state: any) => state?.diet.value);

  const [checkDisabled, setCheckDisabled] = useState(true);

  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const { register, formState, watch } = methods;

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
  const endDietClick = useCallback(() => {
    if (!checkNetwork()) return;
    dispatch(setEndDiet(onboardingDiet.id));
    dispatch(endDiet(onboardingDiet.id));
    notifee.cancelAllNotifications();
    if (netInfo.isConnected && netInfo.isInternetReachable) {
      saveEndOtherOnboardingDietDB(onboardingDiet.id, diets);
    }
    props.endMyDiet();
  }, [
    diets,
    dispatch,
    netInfo.isConnected,
    netInfo.isInternetReachable,
    onboardingDiet.id,
    props,
    checkNetwork,
  ]);
  React.useEffect(() => {
    watch(values => {
      if (values?.type === 'end my diet') {
        setCheckDisabled(false);
      } else {
        setCheckDisabled(true);
      }
    });
  }, [watch]);

  return (
    <ModalMain show={props.show} backgroundClick={props.close}>
      <FormProvider {...methods}>
        <View style={styles.mainContainer}>
          <View style={{ marginBottom: verticalScale(space_12) }}>
            <Text
              style={[Gstyles.header_20_Green_100, { textAlign: 'center' }]}
            >
              End my diet
            </Text>
            <Text style={[Gstyles.txt_13_Gray_100, styles.text]}>
              {
                'Are you sure you want to end your diet? Your current diet will be archived and you will not be able to go back to your current diet if you proceed. To end your diet:\nPlease type the words'
              }
              <Text style={[Gstyles.txt_13_bold_Gray_100]}> ”end my diet”</Text>
            </Text>
          </View>
          <CustomInput
            {...register('type')}
            placeholder2="type..."
            placeholder="type"
            {...{ formState }}
          />
        </View>
        <View style={styles.viewBtn}>
          <CustomButton
            type={'small-tertiary'}
            text="Cancel"
            onPress={props.close}
          />
          <CustomButton
            type={checkDisabled ? 'small-disabled2' : 'small-error'}
            text="End my diet"
            onPress={!checkDisabled && endDietClick}
            disabled={checkDisabled}
          />
        </View>
      </FormProvider>
    </ModalMain>
  );
});
export default EndDiet;

const styles = StyleSheet.create({
  text: {
    textAlign: 'justify',
    marginBottom: verticalScale(space_20),
  },
  mainContainer: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
    height: verticalScale(200),
  },
  viewBtn: {
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    flexDirection: 'row',
    marginBottom: verticalScale(space_20),
  },
});
