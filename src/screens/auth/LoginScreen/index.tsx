import React, { useCallback, useEffect, useState } from 'react';
import {
  Image,
  TouchableOpacity,
  Linking,
  StyleSheet,
  KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
  View,
  StatusBar,
} from 'react-native';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { Colors } from '~/style';
import { AlertToast, ImageBackground, Login, SocialLogin } from '~/components';
import { navigate } from '~/navigation/Methods';
import { LoginImg, space_32, space_40 } from '~/constants';
import { Gstyles } from '~/style/Gstyles';
import { store } from '~/store';
import {
  setSessionLoginAction,
  setUserDataAction,
  getUserAction,
} from '~/store/user/action';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { useDispatch, useSelector } from 'react-redux';
import { WebView } from 'react-native-webview';
import { scale, verticalScale } from '~/utils/styles';
import FastImage from 'react-native-fast-image';
import { syncManager } from '~/middleware/syncMiddleware';

export default function LoginScreen({ route }: { route: any }) {
  const dispatch = useDispatch();
  const alertMsg = useSelector((state: any) => state.alert.value);
  const [step, setStep] = useState(0);
  const [uri, setURI] = useState('');
  React.useEffect(() => {
    if (route?.params?.step) setStep(route?.params?.step);
  }, [route?.params]);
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

  const checkIfAppIsOpenedByDeepLinking = async () => {
    if (!checkNetwork) return;
    Linking.addEventListener('url', event => {
      let urlString = event.url.replace('app#', 'app?');
      let url = new URL(urlString);
      let type = url.searchParams.get('type');
      let error_description = url.searchParams.get('error_description');
      if (type?.includes('recovery')) {
        let accessToken = url.searchParams.get('access_token');
        let refreshToken = url.searchParams.get('refresh_token');
        if (refreshToken) {
          setSessionLogin(accessToken, refreshToken, false);
        }
        navigate('ConfirmPassScreen', {
          accessToken: accessToken,
          refreshToken: refreshToken,
        });
      } else {
        if (error_description) {
          {
            dispatch(
              setAlertMsg({
                aType: 'danger',
                txtResultSave: error_description,
              }),
            );
          }
        } else {
          let accessToken = url.searchParams.get('access_token');
          let refreshToken = url.searchParams.get('refresh_token');
          if (refreshToken) {
            setSessionLogin(accessToken, refreshToken, true);
          }
          // dispatch(
          //   setAlertMsg({
          //     aType: 'danger',
          //     txtResultSave: 'Whoops! We hit a snag. Try again in 5 seconds.',
          //   }),
          // );
        }

        // let accessToken = url.searchParams.get('access_token');
        // let refreshToken = url.searchParams.get('refresh_token');
        // if (refreshToken) {
        //   setSessionLogin(accessToken, refreshToken, true);
        // }
      }
    });
  };

  const setSessionLogin = async (
    accessToken: string | null,
    refreshToken: string,
    isGetUser: boolean,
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
        isGetUser && getUser(res.payload?.user);
      });
  };
  const getUser = async (user: any) => {
    const userId: string = user?.id;
    await store.dispatch(getUserAction(userId)).then(res => {
      if (res.payload.data.length == 0) createUser(user);
    });
  };
  const createUser = async (user: any) => {
    if (!checkNetwork()) return;
    const newUser = {
      userId: user.id,
      mu: null,
      fullName: user?.identities[0]?.identity_data?.full_name,
      birth: null,
      avatar: null,
      sex: null,
      injuries: null,
      heightTall: null,
      comfortableWO: 1,
      goal: 1,
      fillQuestion: false,
      email: user.email,
      shareCode: Math.floor(1000 + Math.random() * 9000),
    };

    await store.dispatch(setUserDataAction(newUser)).then(res => {});
  };
  useEffect(() => {
    checkIfAppIsOpenedByDeepLinking();
  }, []);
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
  return (
    <>
      {uri == '' ? (
        <ImageBackground>
          <View style={styles.main}>
            <StatusBar
              backgroundColor={'transparent'}
              barStyle="dark-content"
              translucent={true}
            />
            <TouchableWithoutFeedback
              onPress={Keyboard.dismiss}
              accessible={false}
              style={Gstyles.background_general}
            >
              <KeyboardAvoidingView behavior={'position'}>
                <Image
                  style={Gstyles.imageLogin}
                  resizeMode="cover"
                  source={require('~/assets/images/login.png')}
                />
                {ToastC}
                {step == 0 && (
                  <SocialLogin
                    onPress={() => setStep(1)}
                    setURI={uri => setURI(uri)}
                  />
                )}
                {step == 1 && <Login />}
                <TouchableOpacity
                  style={[
                    Gstyles.arrowBtn,
                    styles.btnBack,
                    {
                      display: step != 0 ? 'flex' : 'none',
                    },
                  ]}
                  onPress={() => setStep(0)}
                >
                  <SimpleLineIcons
                    name="arrow-left"
                    style={{ fontSize: 18, color: Colors.BLACK }}
                  />
                </TouchableOpacity>
              </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
          </View>
        </ImageBackground>
      ) : (
        <View style={{}}>
          <TouchableOpacity style={styles.btnBack} onPress={() => setURI('')}>
            <SimpleLineIcons
              name="arrow-left"
              style={{ fontSize: 18, color: Colors.BLACK }}
            />
          </TouchableOpacity>
          <View style={styles.webView}>
            <WebView
              source={{
                uri: uri,
              }}
              userAgent="MyCustomUserAgent/1.0"
              javaScriptEnabled={true}
              domStorageEnabled={true}
              startInLoadingState={true}
              // userAgent={
              //   'Mozilla/5.0 (Linux; Android 12; Pixel a5 Build/SP1A.210812.016) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/114.0.5735.130 Mobile Safari/537.36'
              // }
            />
          </View>
        </View>
      )}
    </>
  );
}
const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: '100%',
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
  webView: {
    height: '90%',
  },
});
