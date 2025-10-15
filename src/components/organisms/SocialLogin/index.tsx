import { StyleSheet, Text, View, Linking, Platform } from 'react-native';
import React from 'react';
import { CustomButton } from '~/components';
import { AppleSvg, EmailSvg, FaceBookSvg, GoogleSvg } from '~/assets/icons';
import { scale, verticalScale } from '~/utils/styles';
import { navigate } from '~/navigation/Methods';
import { SING_IN_SOCIAL } from '~/services/supabase/auth';
import { Gstyles } from '~/style/Gstyles';
import { space_16, space_20, space_32, space_8 } from '~/constants';

interface Props {
  onPress: any;
  setURI: any;
}
export default function SocialLogin(props: Props) {
  const loginWithFacebook = React.useCallback(async () => {
    SING_IN_SOCIAL('facebook').then(res => {
      debugger;
      res && Platform.OS == 'ios' ? props.setURI(res) : Linking.openURL(res);
    });
  }, []);
  const appleAuthentice = React.useCallback(async () => {
    SING_IN_SOCIAL('apple').then(res => {
      res && Platform.OS == 'ios' ? props.setURI(res) : Linking.openURL(res);
    });
  }, []);
  const googleAuthenticate = React.useCallback(async () => {
    SING_IN_SOCIAL('google').then(res => {
      res
        ? props.setURI(res)
        : Platform.OS == 'ios'
        ? Linking.canOpenURL(res)
        : Linking.openURL(res);
    });
  }, []);
  const signUpEmail = React.useCallback(
    () => navigate('SignUpEmailScreen'),
    [],
  );
  const Button = (text: string, onPress: any, src: any) => {
    return (
      <CustomButton
        type="large-simple"
        text={text}
        onPress={onPress}
        onPressClick={true}
        leftIcon={true}
        paddingStyle={true}
        leftIconComponent={src}
        // height={verticalScale(50)}
        paddingLeftLeftIcon={space_32}
        textStyle={{ fontSize: scale(18) }}
        styleContainer={{
          marginBottom: verticalScale(space_8),
        }}
      />
    );
  };
  return (
    <View style={styles.step_container}>
      <Text style={[Gstyles.txt_13_Green_100, styles.subTitle]}>
        Already have an account?
      </Text>
      <View style={{ alignItems: 'center' }}>
        <CustomButton
          type="large-primary"
          styleContainer={{
            width: '100%',
          }}
          text={'Login'}
          onPress={props.onPress}
        />
      </View>
      <Text style={[Gstyles.txt_13_Green_100, styles.subTitleNew]}>
        New to Sculp?
      </Text>
      {Button('Continue with Facebook', loginWithFacebook, <FaceBookSvg />)}
      {Button('Continue with Google', googleAuthenticate, <GoogleSvg />)}
      {Button('Continue with Apple', appleAuthentice, <AppleSvg />)}
      {Button('Sign up with Email', signUpEmail, <EmailSvg />)}
    </View>
  );
}

const styles = StyleSheet.create({
  step_container: {
    alignItems: 'center',
  },
  subTitle: {
    paddingBottom: verticalScale(space_20),
    paddingTop: verticalScale(space_16),
  },
  subTitleNew: {
    paddingVertical: verticalScale(space_20),
  },
});
