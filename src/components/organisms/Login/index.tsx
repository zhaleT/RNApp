import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { CustomInput, CustomButton } from '~/components';
import { navigate } from '~/navigation/Methods';
import { useNetInfo } from '@react-native-community/netinfo';
import { NoConnections } from '~/components';
import {
  setSessionLoginAction,
  signInAction,
  getUserAction,
  setUserDataAction,
} from '~/store/user/action';
import { store } from '~/store';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { useDispatch } from 'react-redux';
import { Gstyles } from '~/style/Gstyles';
import { space_16, space_20, space_28, space_52 } from '~/constants';
import { scale, verticalScale } from '~/utils/styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { syncManager } from '~/middleware/syncMiddleware';

const schema = yup.object().shape({
  email: yup.string().email().required('required'),
  password: yup.string().required('required'),
});

export default function Login() {
  const dispatch = useDispatch();
  const netInfo = useNetInfo();
  const [btnLoading, setBtnLoading] = useState(false);
  const [isOffline, setOfflineStatus] = useState(false);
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
  const emailAuthentication = React.useCallback(
    async (formData: { email: any; password: any }) => {
      if (!checkNetwork()) return;
      if (!(netInfo.isConnected && netInfo.isInternetReachable)) {
        setOfflineStatus(true);
      } else {
        setBtnLoading(true);
        Keyboard.dismiss();
        try {
          const input = {
            email: formData?.email,
            password: formData?.password,
          };
          await store
            .dispatch(signInAction(input))
            .then(async res => {
              if (!res?.payload?.isSuccess) {
                dispatch(
                  setAlertMsg({
                    aType: 'danger',
                    txtResultSave:
                      res?.payload?.error?.message ||
                      res?.payload?.error.toString().split(':')[1],
                  }),
                );
                setBtnLoading(false);
              } else {
                let accessToken = res?.payload?.data?.session['access_token'];
                let refreshToken = res?.payload?.data?.session['refresh_token'];
                if (refreshToken) {
                  setSessionLogin(accessToken, refreshToken);
                }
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
      }
    },
    [netInfo],
  );
  const setSessionLogin = async (
    accessToken: string | null,
    refreshToken: string,
  ) => {
    if (!checkNetwork()) return;
    await store
      .dispatch(
        setSessionLoginAction({
          accessToken: accessToken,
          refreshToken: refreshToken,
        }),
      )
      .then(res => {
        getUser(res.payload?.user);
      });
  };
  const getUser = async (user: any) => {
    if (!checkNetwork()) return;
    const userId: string = user?.id;
    saveUserIdToAsyncStorage(userId);
    await store.dispatch(getUserAction(userId)).then(res => {
      if (res.payload.data.length == 0) createUser(user);
      console.log('social login', res?.payload);
    });
  };
  // Function to store userId in AsyncStorage
  const saveUserIdToAsyncStorage = async userId => {
    try {
      await AsyncStorage.setItem('userId', userId);
    } catch (error) {
      console.error('Error saving userId:', error);
    }
  };
  const createUser = async (user: any) => {
    if (!checkNetwork()) return;
    const newUser = {
      userId: user.id,
      fillQuestion: false,
      mu: null,
      avatar: null,
      injuries: null,
      fullName: user?.identities[0]?.identity_data?.full_name,
      sex: null,
      birth: null,
      heightTall: null,
      comfortableWO: 1,
      goal: 1,
      email: user.email,
      shareCode: Math.floor(1000 + Math.random() * 9000),
    };

    await store.dispatch(setUserDataAction(newUser)).then(res => {
      console.log('social login', res?.payload);
    });
  };
  const forgotpass = () => {
    navigate('ForgotPassScreen');
  };
  return (
    <FormProvider {...methods}>
      <Text style={[Gstyles.header_20_Green_100, styles.LoginText]}>Login</Text>
      <View style={styles.step_container}>
        <View style={styles.textInput}>
          <CustomInput
            {...register('email')}
            placeholder2="Email"
            placeholder="Email"
            {...{ formState }}
            keyboardType="email-address"
            textContentType="oneTimeCode"
            autoComplete="off"
          />
        </View>
        <View style={styles.textInput}>
          <CustomInput
            {...register('password')}
            placeholder2="Password"
            placeholder="Password"
            {...{ formState }}
            inputType="password"
            textContentType="oneTimeCode"
            autoComplete="off"
          />
        </View>
        <CustomButton
          type="xlarge-primary"
          styleContainer={{
            width: '100%',
            marginTop: verticalScale(space_20),
          }}
          text={'Login'}
          onPress={handleSubmit(emailAuthentication)}
          loading={btnLoading}
        />
        <TouchableOpacity onPress={() => forgotpass()}>
          <Text style={[Gstyles.txt_16_bold_Green_100, styles.forgotPassText]}>
            Forgot Password?
          </Text>
        </TouchableOpacity>
        {/* <NoConnections
          show={isOffline}
          onPress={() => setOfflineStatus(false)}
        /> */}
      </View>
    </FormProvider>
  );
}

const styles = StyleSheet.create({
  LoginText: {
    paddingLeft: scale(space_20),
    textAlign: 'left',
    paddingBottom: verticalScale(space_16),
    paddingTop: verticalScale(space_20),
  },
  step_container: {
    alignItems: 'center',
    paddingHorizontal: scale(space_20),
  },
  textInput: {
    width: '100%',
    height: verticalScale(space_52),
    marginBottom: verticalScale(space_16),
  },
  forgotPassText: {
    textAlign: 'center',
    paddingVertical: verticalScale(space_28),
  },
});
