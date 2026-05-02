import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Keyboard,
  StatusBar,
} from 'react-native';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  LoginImg,
  RegexPass,
  RegexPassTxt,
  space_16,
  space_20,
  space_32,
  space_40,
  space_48,
  space_52,
} from '~/constants';
import {
  CustomButton,
  CustomInput,
  AlertToast,
  ImageBackground,
} from '~/components';
import { Gstyles } from '~/style/Gstyles';
import { goBack } from '~/navigation/Methods';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { useDispatch, useSelector } from 'react-redux';
import { store } from '~/store';
import {
  getUserAction,
  setSessionLoginAction,
  updatePasswordAction,
} from '~/store/user/action';
import { navigate } from '~/navigation/Methods';
import { Colors } from '~/style';
import { scale, verticalScale } from '~/utils/styles';
import { syncManager } from '~/middleware/syncMiddleware';

const schema = yup.object().shape({
  email: yup.string().email().required('required'),
  password: yup.string().required('required'),
  confirmpassword: yup
    .string()
    .matches(RegexPass, RegexPassTxt)
    .required('Required'),
});
function ConfirmPassScreen({ route }: { route: any }) {
  const dispatch = useDispatch();
  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const { handleSubmit, register, formState } = methods;
  const [btnLoading, setBtnLoading] = useState(false);
  const alertMsg = useSelector((state: any) => state.alert.value);

  const ToastC = React.useMemo(() => {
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

  const restpass = async (formData: {
    email: any;
    password: any;
    confirmpassword: any;
  }) => {
    if (!checkNetwork()) {
      return;
    }
    setBtnLoading(true);
    Keyboard.dismiss();
    if (formData?.password != formData?.confirmpassword) {
      dispatch(
        setAlertMsg({
          aType: 'danger',
          txtResultSave: 'Please make sure your passwords match!',
        }),
      );
      return;
    }
    updatePasswordAction(formData?.password).then(res => {
      if (res.error?.message) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: res.error?.message,
          }),
        );
        setBtnLoading(false);
      } else {
        setSessionLogin(
          route?.params?.accessToken,
          route?.params?.refreshToken,
        );
        dispatch(
          setAlertMsg({
            aType: 'success',
            txtResultSave: 'Password changed.',
          }),
        );
      }
    });
  };
  const setSessionLogin = async (
    accessToken: string | null,
    refreshToken: string,
  ) => {
    if (!checkNetwork()) {
      return;
    }
    await store
      .dispatch(
        setSessionLoginAction({
          accessToken: accessToken,
          refreshToken: refreshToken,
        }),
      )
      .then(res => {
        setBtnLoading(false);
        getUser(res.payload?.user);
      });
  };
  const getUser = async (user: any) => {
    const userId: string = user?.id;
    await store.dispatch(getUserAction(userId)).then(res => {
      setTimeout(() => {
        navigate('FetchDataScreen');
      }, 1000);
    });
  };
  return (
    <ImageBackground>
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
          <FormProvider {...methods}>
            <Image
              style={Gstyles.imageLogin}
              resizeMode="cover"
              source={LoginImg}
            />
            {ToastC}
            <TouchableOpacity
              style={[Gstyles.arrowBtn, styles.btnBack]}
              onPress={() => goBack()}
            >
              <SimpleLineIcons
                name="arrow-left"
                style={{ fontSize: 18, color: Colors.BLACK }}
              />
            </TouchableOpacity>

            <Text style={[Gstyles.header_20_Green_100, styles.LoginText]}>
              Reset Password
            </Text>
            <View
              style={{
                alignItems: 'center',
                paddingHorizontal: scale(space_20),
              }}
            >
              <View style={styles.textInput}>
                <CustomInput
                  {...register('email')}
                  placeholder2="Email"
                  placeholder="Email"
                  {...{ formState }}
                  keyboardType="email-address"
                />
              </View>
              <View style={styles.textInput}>
                <CustomInput
                  {...register('password')}
                  placeholder2="Password"
                  placeholder="Password"
                  {...{ formState }}
                  inputType="password"
                />
              </View>
              <View
                style={[
                  styles.textInput,
                  { marginBottom: verticalScale(space_52) },
                ]}
              >
                <CustomInput
                  {...register('confirmpassword')}
                  placeholder2="Confirm Password"
                  placeholder="Password"
                  {...{ formState }}
                  inputType="password"
                />
              </View>
              <CustomButton
                type="large-primary"
                styleContainer={{
                  width: '100%',
                  marginTop: verticalScale(space_16),
                }}
                text={'Login'}
                height={50}
                onPress={handleSubmit(restpass)}
                loading={btnLoading}
              />
            </View>
          </FormProvider>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </ImageBackground>
  );
}

export default ConfirmPassScreen;
const styles = StyleSheet.create({
  textInput: {
    width: '100%',
    height: verticalScale(space_48),
    marginBottom: verticalScale(space_16),
  },
  LoginText: {
    textAlign: 'left',
    paddingLeft: scale(space_20),
    paddingBottom: verticalScale(space_16),
    paddingTop: verticalScale(space_20),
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
