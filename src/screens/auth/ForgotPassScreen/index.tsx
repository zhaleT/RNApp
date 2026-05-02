import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import React, { useCallback, useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Keyboard,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { resetPasswordAction } from '~/store/user/action';
import {
  CustomButton,
  CustomInput,
  AlertToast,
  ImageBackground,
} from '~/components';
import { Gstyles } from '~/style/Gstyles';
import {
  LoginImg,
  space_16,
  space_20,
  space_32,
  space_36,
  space_40,
  space_52,
} from '~/constants';
import { goBack } from '~/navigation/Methods';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Colors } from '~/style';
import { scale, verticalScale } from '~/utils/styles';
import { syncManager } from '~/middleware/syncMiddleware';

const schema = yup.object().shape({
  email: yup.string().email().required('required'),
});
function ForgotPassScreen() {
  const dispatch = useDispatch();
  const [messageSend, setMessageSend] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const alertMsg = useSelector((state: any) => state.alert.value);

  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const { handleSubmit, register, formState, getValues, setValue } = methods;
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

  const restpass = async (formData: { email: any }) => {
    if (!checkNetwork()) return;
    setBtnLoading(true);
    Keyboard.dismiss();
    const resultRecover = resetPasswordAction(formData?.email);
    // if (await resultRecover) {
    //   dispatch(
    //     setAlertMsg({
    //       aType: 'success',
    //       txtResultSave: 'Please check your email.',
    //     }),
    //   );
    // }
    setBtnLoading(false);
    setMessageSend(true);
  };
  const ToastC = React.useMemo(() => {
    if (alertMsg.aType == 'danger' && alertMsg?.txtResultSave != '') {
      setValue('email', '');
      setBtnLoading(false);
      setMessageSend(false);
    }
    return (
      <>
        {alertMsg?.txtResultSave != '' &&
          alertMsg?.txtResultSave?.length > 0 && (
            <AlertToast
              fromLogin={true}
              hide={() => {
                dispatch(
                  setAlertMsg({
                    aType: 'danger',
                    txtResultSave: '',
                  }),
                );
              }}
            />
          )}
      </>
    );
  }, [alertMsg]);
  return (
    <ImageBackground>
      <View style={styles.main}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <KeyboardAvoidingView
            behavior={'position'}
            style={Gstyles.background_general}
          >
            <StatusBar
              backgroundColor={'transparent'}
              barStyle="dark-content"
              translucent={true}
            />
            {ToastC}
            <FormProvider {...methods}>
              <Image
                style={Gstyles.imageLogin}
                resizeMode="cover"
                source={LoginImg}
              />
              <Text style={[Gstyles.header_20_Green_100, styles.titleForgot]}>
                Forgot Password
              </Text>

              <TouchableOpacity
                style={[Gstyles.arrowBtn, styles.btnBack]}
                onPress={() => goBack()}
              >
                <SimpleLineIcons
                  name="arrow-left"
                  style={{ fontSize: 18, color: Colors.BLACK }}
                />
              </TouchableOpacity>

              <View style={styles.containerBox}>
                <View style={styles.textInput}>
                  <CustomInput
                    {...register('email')}
                    placeholder2="Email"
                    placeholder="Email"
                    {...{ formState }}
                    keyboardType="email-address"
                    rightRemoveIcon={true}
                  />
                </View>

                <CustomButton
                  type="xlarge-primary"
                  styleContainer={{
                    width: '100%',
                  }}
                  height={50}
                  text={'Reset Password'}
                  onPress={handleSubmit(restpass)}
                  loading={btnLoading}
                />
                {messageSend && (
                  <View style={styles.messageSend}>
                    <Text
                      style={[
                        Gstyles.txt_20_Gray_100,
                        { textAlign: 'justify' },
                      ]}
                    >
                      If we find a user with email address{' '}
                      <Text style={[Gstyles.txt_20_bold_Gray_100]}>
                        {getValues('email')}
                      </Text>
                      , you will recieve an email from us shortly.
                    </Text>
                  </View>
                )}
              </View>
            </FormProvider>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </View>
    </ImageBackground>
  );
}

export default ForgotPassScreen;
const styles = StyleSheet.create({
  main: { flex: 1, width: '100%' },
  titleForgot: {
    textAlign: 'left',
    paddingTop: verticalScale(space_16),
    paddingBottom: verticalScale(space_20),
    paddingLeft: scale(space_20),
  },
  containerBox: {
    alignItems: 'center',
    paddingHorizontal: scale(space_20),
  },
  textInput: {
    width: '100%',
    height: verticalScale(space_52),
    marginBottom: verticalScale(space_20),
  },
  messageSend: {
    paddingHorizontal: scale(space_16),
    paddingTop: verticalScale(space_36),
  },
  btnBack: {
    width: scale(space_40),
    height: scale(space_40),
    backgroundColor: Colors.WHITE,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(space_32),
  },
});
