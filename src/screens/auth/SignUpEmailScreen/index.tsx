import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import React, { useCallback, useState } from 'react';
import {
  Text,
  View,
  Image,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Keyboard,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '~/style';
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
  space_36,
  space_40,
  space_52,
} from '~/constants';
import { CustomButton, CustomInput, ImageBackground } from '~/components';
import { Gstyles } from '~/style/Gstyles';
import { goBack, navigate } from '~/navigation/Methods';
import { store } from '~/store';
import { signUpAction } from '~/store/user/action';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { useDispatch } from 'react-redux';
import { scale, verticalScale } from '~/utils/styles';
import { syncManager } from '~/middleware/syncMiddleware';

const schema = yup.object().shape({
  email: yup.string().email().required('required'),
  password: yup.string().required('required'),
  confirmpassword: yup
    .string()
    .matches(RegexPass, RegexPassTxt)
    .oneOf([yup.ref('password')], 'Passwords do not match')
    .required('Required'),
});
function SignUpEmailScreen() {
  const dispatch = useDispatch();
  const [btnLoading, setBtnLoading] = useState(false);

  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const { handleSubmit, register, formState } = methods;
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

  const emailRegister = async (formData: { email: any; password: any }) => {
    if (!checkNetwork()) return;
    Keyboard.dismiss();
    setBtnLoading(true);
    try {
      const input = {
        email: formData?.email,
        password: formData?.password,
        shareCode: Math.floor(1000 + Math.random() * 9000),
      };
      await store
        .dispatch(signUpAction(input))
        .then(res => {
          if (!res?.payload?.isSuccess) {
            dispatch(
              setAlertMsg({
                aType: 'danger',
                txtResultSave: res?.payload?.error?.message || '',
              }),
            );
            setBtnLoading(false);
            return;
          } else {
            dispatch(
              setAlertMsg({
                aType: 'success',
                txtResultSave:
                  'Account created. Please verify your email address to login.',
              }),
            );
            navigate('LoginScreen', {
              step: 1,
            });
          }
          setBtnLoading(false);
        })
        .catch((e: { message: string }) => {
          dispatch(
            setAlertMsg({
              aType: 'danger',
              txtResultSave: e?.message
                ? e?.message
                : 'Something Wrong!\nplease try again',
            }),
          );
          setBtnLoading(false);
        });
    } catch (e) {
      console.log('error', e);
    }
  };

  return (
    <ImageBackground>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle="dark-content"
        translucent={true}
      />

      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView behavior={'position'} style={[]}>
          <FormProvider {...methods}>
            <Image
              style={Gstyles.imageLogin}
              resizeMode="cover"
              source={LoginImg}
            />
            <Text style={[Gstyles.header_20_Green_100, styles.signupTxt]}>
              Sign up With Email
            </Text>

            <TouchableOpacity
              style={[Gstyles.arrowBtn, styles.btnBack]}
              onPress={() => goBack()}
            >
              <SimpleLineIcons
                name="arrow-left"
                style={{ fontSize: 18 }}
                color={Colors.GRAY_400}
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
                  placeholder="Confirm Password"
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
                text={'Sign up'}
                height={50}
                onPress={handleSubmit(emailRegister)}
                loading={btnLoading}
              />
            </View>
          </FormProvider>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </ImageBackground>
  );
}

export default SignUpEmailScreen;
const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
    height: '100%',
  },
  signupTxt: {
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
