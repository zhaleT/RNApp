import React, {memo} from 'react';
import {Text, TouchableOpacity, View, StyleSheet} from 'react-native';
import {FormProvider} from 'react-hook-form';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {
  ProfileSvg,
  CheckinSmallSvg,
  HeightSvg,
  CheckinSmallCSvg,
} from '~/assets/icons';
import {
  CustomButton,
  CustomInput,
  ModalContainer,
  ProfileInfoP1,
  HeaderComponent,
  ScrollViewBlur,
  BlurViewHeader,
  ImageBackground,
  Coaches,
} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {space_20, space_24, space_40, space_44, space_8} from '~/constants';
import {useProfile} from '~/hooks/useProfile';

const ProfileScreen: React.FC<{}> = memo(() => {
  const {
    edit,
    logoutM,
    btnLoading,
    goal,
    sexIn,
    muUnit,
    isBlur,
    methods,
    handleEdit,
    SaveSettings,
    logOut,
    setIsBlur,
    setLogoutM,
    backUp,
    register,
    formState,
    changeMU,
    handleSubmit,
    setSexIn,
    deleteAccount,
    setDeleteAccount,
    deleteAccountOnPress,
    showCoaches,
    setShowCoaches,
    userSetting,
  } = useProfile();
  return (
    <ImageBackground>
      <HeaderComponent isBack={true} namePage={'Profile'} sideBar={true} />

      <View style={{flex: 1}}>
        <FormProvider {...methods}>
          {deleteAccount && (
            <ModalContainer
              isVisible={deleteAccount}
              onPressOk={deleteAccountOnPress}
              onClose={() => setDeleteAccount(false)}
              header={'Delete your account?'}
              subTitle={
                'This action is permanent. After you confirm, we’ll contact you within 3 business days with an update.'
              }
              okTxt={'Delete Account!'}
              danger={true}
              cancelTxt="Cancel"
              justify
            />
          )}
          {logoutM && (
            <ModalContainer
              isVisible={logoutM}
              onPressOk={logOut}
              onClose={() => setLogoutM(false)}
              header={'Log Out'}
              subTitle={
                'Are you sure that you want to log out of your account?'
              }
              okTxt={'Log out'}
              danger={true}
            />
          )}
          <ScrollViewBlur setBlur={val => setIsBlur(val)} paddinBottom={200}>
            <View style={[styles.viewContainerS]}>
              <CustomButton
                type={'xlarge-primary'}
                text="Backup all data"
                onPress={backUp}
              />
              <View style={styles.contTitle}>
                <Text style={[Gstyles.txt_16_bold_Green_100, styles.textTitle]}>
                  User Info:
                </Text>
                <TouchableOpacity onPress={() => setLogoutM(true)}>
                  <Text style={[Gstyles.txt_16_Red_500, styles.logOut]}>
                    Log Out
                  </Text>
                </TouchableOpacity>
              </View>
              <CustomInput
                {...register('Username')}
                placeholder2="Username"
                placeholder="Username"
                {...{formState}}
                leftIcon={true}
                disabled={true}
                opacity={edit}
                disableColor={edit ? Colors.GRAY_500 : ''}>
                <ProfileSvg color={edit} />
              </CustomInput>
              <View
                style={{
                  paddingTop: verticalScale(space_20),
                  marginTop: verticalScale(space_40),
                }}>
                <View style={styles.weightBox}>
                  <CustomInput
                    {...register('Height')}
                    placeholder2={
                      'Height' + (muUnit === '1' ? ' (cm)' : ' (feet)')
                    }
                    placeholder={
                      'Height' + (muUnit === '1' ? ' (cm)' : ' (feet)')
                    }
                    {...{formState}}
                    leftIcon={true}
                    disabled={!edit}>
                    <HeightSvg />
                  </CustomInput>
                  <View style={{width: scale(16)}} />
                  <CustomInput
                    {...register('lbsKg')}
                    placeholder={muUnit === '1' ? 'kg' : 'lbs'}
                    placeholder2={muUnit === '1' ? 'kg' : 'lbs'}
                    {...{formState}}
                    keyboardType="decimal-pad"
                    leftIcon={true}
                    disabled={true}
                    opacity={edit}
                    disableColor={edit ? Colors.GRAY_500 : ''}>
                    {edit ? <CheckinSmallCSvg /> : <CheckinSmallSvg />}
                  </CustomInput>
                </View>
              </View>
              <ProfileInfoP1
                goal={goal}
                edit={edit}
                getMu={(mu: string) => changeMU(mu, edit)}
                getSex={setSexIn}
                muUnit={muUnit}
                sexIn={sexIn}
              />
              <TouchableOpacity
                style={styles.viewAddCoaches}
                onPress={() => setShowCoaches(true)}>
                <Text style={Gstyles.txt_16_Green_100}>Add a Coach</Text>
                <View style={Gstyles.flexDirectionRow}>
                  <Text style={Gstyles.txt_16_Green_100}>Profile Code:</Text>
                  <Text style={Gstyles.txt_16_bold_Green_100}>
                    {`  ${userSetting.shareCode}`}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={{marginBottom: verticalScale(space_20)}}
                onPress={() => setDeleteAccount(true)}>
                <Text style={Gstyles.txt_16_Red_500}>Delete Account!</Text>
              </TouchableOpacity>
            </View>
          </ScrollViewBlur>
          <View style={[styles.viewBtn, Gstyles.bottomContainer]}>
            <CustomButton
              type={edit ? 'small-secondary' : 'small-primary'}
              text={edit ? 'cancel' : 'Edit'}
              onPress={() => handleEdit()}
            />
            <CustomButton
              type={edit ? 'small-primary' : 'small-disabled'}
              text="Update"
              disabled={!edit}
              onPress={handleSubmit(SaveSettings)}
              loading={btnLoading}
            />
          </View>
        </FormProvider>
        {showCoaches && (
          <Coaches show={showCoaches} close={() => setShowCoaches(false)} />
        )}
        {isBlur && <BlurViewHeader />}
      </View>
    </ImageBackground>
  );
});
export default ProfileScreen;
const styles = StyleSheet.create({
  containerMain: {
    height: '100%',
    width: '100%',
  },
  viewContainerS: {
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: scale(space_24),
  },
  weightBox: {
    width: '100%',
    height: verticalScale(space_44),
    flexDirection: 'row',
    marginBottom: verticalScale(space_8),
  },
  textTitle: {
    paddingVertical: verticalScale(space_20),
  },
  logOut: {
    paddingVertical: verticalScale(space_20),
  },
  contTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: verticalScale(space_8),
  },
  viewAddCoaches: {
    marginVertical: verticalScale(space_20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
