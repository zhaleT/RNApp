import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { memo, useCallback, useEffect, useState } from 'react';
import { CustomButton, CustomInput } from '~/components';
import { scale, verticalScale } from '~/utils/styles';
import { Colors } from '~/style';
import Modal from 'react-native-modal';
import { BlurView } from '@react-native-community/blur';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '~/store';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { AddCircle, TrashSvg } from '~/assets/icons';
import {
  getUserAccessArantsByOwnerId,
  getUserByShareCodeAction,
  revokeUserAccessArants,
  setUserAccessArants,
} from '~/store/user/action';
import { Gstyles } from '~/style/Gstyles';
import {
  space_20,
  space_8,
  space_12,
  txtErrorConnection,
  space_36,
  space_28,
} from '~/constants';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { syncManager } from '~/middleware/syncMiddleware';

interface CoachesProps {
  show: boolean;
  close: any;
}
interface userAccessGrantsProsp {
  id: string;
  owner_id: string;
  granted_to_id: string;
  granted_at: string;
  expires_at: string;
  access_level: string;
  revoked: boolean;
  revoked_at: string;
  userSettings: {
    email: string;
  };
}
const schema = yup.object().shape({
  nameW: yup.string().required('This field is required'),
});
const Coaches: React.FC<CoachesProps> = memo(
  (props: CoachesProps) => {
    const dispatch = useDispatch();
    const methods = useForm({
      resolver: yupResolver(schema),
      mode: 'onChange',
    });
    const { register, formState } = methods;
    const [add, showAdd] = useState(false);
    const [isClickAdd, setIsClickAdd] = useState(false);

    const [shareCode, setShareCode] = useState('');
    const [grantedAccess, setGrantedAccess] = useState<userAccessGrantsProsp[]>(
      [],
    );

    const userSetting = useSelector((state: RootState) => state?.user?.value);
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
    const fetchGrantedAccess = useCallback(async () => {
      try {
        if (!checkNetwork()) return;
        const ownerId = userSetting.userId;

        const { data, error } = await getUserAccessArantsByOwnerId(ownerId);

        if (error?.message === txtErrorConnection) {
          dispatch(
            setAlertMsg({
              aType: 'danger',
              txtResultSave:
                'Oops! Looks like your device is not connected to the Internet.',
            }),
          );
          return;
        }
        setGrantedAccess((data as userAccessGrantsProsp[]) || []);
      } catch (error) {}
    }, [checkNetwork, dispatch, userSetting.userId]);
    useEffect(() => {
      fetchGrantedAccess();
    }, [fetchGrantedAccess]);
    const grantAccessToUser = useCallback(
      async ({
        userIdToGrant,
        accessLevel = 'full',
        expiryDays = 30,
      }: {
        userIdToGrant: string;
        accessLevel?: string;
        expiryDays?: number;
      }) => {
        const ownerId = userSetting.userId;

        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + expiryDays);
        const input = {
          owner_id: ownerId,
          granted_to_id: userIdToGrant,
          access_level: accessLevel,
          expires_at: expiresAt.toISOString(),
          revoked: false,
          revoked_at: null,
        };
        const { data, error } = await setUserAccessArants(input);

        return data
          ? { data: data, isSuccess: true }
          : { error: error, isSuccess: false };
      },
      [userSetting.userId],
    );
    const handleGrantAccess = useCallback(async () => {
      try {
        if (!checkNetwork()) return;
        setIsClickAdd(true);
        const { data: userData, error: userError } =
          await getUserByShareCodeAction(parseInt(shareCode, 10));
        if (userError?.message === txtErrorConnection) {
          dispatch(
            setAlertMsg({
              aType: 'danger',
              txtResultSave:
                'Oops! Looks like your device is not connected to the Internet.',
            }),
          );
          setIsClickAdd(false);
          return;
        }
        if (userData?.length === 0) {
          dispatch(
            setAlertMsg({
              aType: 'danger',
              txtResultSave: 'The user does not exist',
            }),
          );
          setIsClickAdd(false);
          return;
        }
        if (userError || !userData) {
          return;
        }

        const resGrant = await grantAccessToUser({
          userIdToGrant: userData[0].userId,
        });
        if (resGrant?.error?.message === txtErrorConnection) {
          dispatch(
            setAlertMsg({
              aType: 'danger',
              txtResultSave:
                'Oops! Looks like your device is not connected to the Internet.',
            }),
          );
          setIsClickAdd(false);
          return;
        }
        setShareCode('');
        fetchGrantedAccess();
        showAdd(false);
        setIsClickAdd(false);
      } catch (error) {}
    }, [
      checkNetwork,
      dispatch,
      fetchGrantedAccess,
      grantAccessToUser,
      shareCode,
    ]);
    const handleRevokeAccess = useCallback(
      async (id: string) => {
        try {
          if (!checkNetwork()) return;
          const res = await revokeUserAccessArants(id);

          if (res?.isSuccess) {
            setGrantedAccess(grantedAccess.filter(item => item.id !== id));
          }
          if (res?.error?.message === txtErrorConnection) {
            dispatch(
              setAlertMsg({
                aType: 'danger',
                txtResultSave:
                  'Oops! Looks like your device is not connected to the Internet.',
              }),
            );
            return;
          }
        } catch (error) {}
      },
      [checkNetwork, dispatch, grantedAccess],
    );
    return (
      <View style={styles.main}>
        <Modal
          isVisible={props.show}
          backdropOpacity={0}
          animationIn={'bounceIn'}
          animationOut={'bounceOut'}
          animationInTiming={150}
          animationOutTiming={75}
          style={styles.mainModal}
        >
          <View style={Gstyles.shadowL2T1}>
            <View
              style={[
                {
                  backgroundColor: Colors.WHITE,
                },
                Gstyles.shadowL1T1,
              ]}
            >
              {!add ? (
                <>
                  <View style={styles.mainContainer}>
                    <View style={styles.viewTitile}>
                      <Text style={Gstyles.header_20_Green_100}>
                        {`Coaches (${userSetting.shareCode})`}
                      </Text>
                      <TouchableOpacity onPress={() => showAdd(!add)}>
                        <AddCircle size="17" />
                      </TouchableOpacity>
                    </View>
                    <FlatList
                      style={{ width: '95%' }}
                      data={grantedAccess.filter(item => !item.revoked)}
                      keyExtractor={item => item.id}
                      renderItem={({ item }) => (
                        <View style={styles.view}>
                          <Text style={Gstyles.txt_14_Gray_100}>
                            {item.userSettings.email}
                          </Text>
                          <TouchableOpacity
                            onPress={() => {
                              handleRevokeAccess(item.id);
                            }}
                          >
                            <TrashSvg size="30" danger />
                          </TouchableOpacity>
                        </View>
                      )}
                    />
                  </View>
                  <View style={styles.viewBtn}>
                    <CustomButton
                      type="small-tertiary"
                      text={'Close'}
                      onPress={() => props.close()}
                      textStyle={{ color: Colors.RED_500 }}
                    />
                  </View>
                </>
              ) : (
                <View style={styles.viewAddCoaches}>
                  <FormProvider {...methods}>
                    <View style={{}}>
                      <View style={styles.contentAddCoaches}>
                        <Text
                          style={[
                            Gstyles.txt_16_bold_Green_100,
                            styles.viewTitile,
                          ]}
                        >
                          Add a Coach
                        </Text>
                        <CustomInput
                          {...register('code')}
                          placeholder2="Enter a Profile Code"
                          placeholder="Code"
                          {...{ formState }}
                          onChangeTxt={val => {
                            setShareCode(val);
                          }}
                          inputType="numeric"
                        />
                      </View>
                      <View style={styles.btnAddCoaches}>
                        <CustomButton
                          type="small-tertiary"
                          text={'Close'}
                          onPress={() => !isClickAdd && showAdd(false)}
                          textStyle={{ color: Colors.RED_500 }}
                        />
                        <CustomButton
                          type={
                            !isClickAdd ? 'small-primary' : 'small-disabled'
                          }
                          text={'Add'}
                          onPress={() => !isClickAdd && handleGrantAccess()}
                          disabled={isClickAdd}
                        />
                      </View>
                    </View>
                  </FormProvider>
                </View>
              )}
            </View>
          </View>
        </Modal>
        <BlurView style={styles.blurView} blurType={'light'} />
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.close === nextProps.close && prevProps.show === nextProps.show,
);
export default Coaches;
const styles = StyleSheet.create({
  mainModal: {
    width: '96%',
    right: scale(12),
    marginBottom: verticalScale(100),
  },
  mainContainer: {
    alignItems: 'flex-start',
    marginVertical: verticalScale(space_20),
    paddingHorizontal: scale(space_8),
    width: '100%',
  },
  viewBtn: {
    flexDirection: 'row',
    width: '95%',
    justifyContent: 'flex-end',
    marginBottom: verticalScale(space_20),
  },
  view: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: verticalScale(space_12),
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    zIndex: 999,
    flex: 1,
  },
  main: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    zIndex: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  borderBottom: {
    marginVertical: verticalScale(space_12),
    borderBottomColor: Colors.GRAY_600,
    borderBottomWidth: 0.5,
    paddingBottom: verticalScale(space_8),
  },
  viewTitile: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_8),
    borderBottomColor: Colors.GRAY_100,
    borderBottomWidth: 0.5,
    marginVertical: verticalScale(space_28),
  },
  viewAddCoaches: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_8),
  },
  btnAddCoaches: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contentAddCoaches: {
    height: verticalScale(150),
    width: '100%',
  },
});
