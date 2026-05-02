/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { memo, useCallback, useEffect, useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import {
  heightSize,
  historyEmp,
  space_16,
  space_40,
  space_56,
  txtErrorConnection,
} from '~/constants';
import { scale, verticalScale } from '~/utils/styles';
import FastImage from 'react-native-fast-image';
import { navigate } from '~/navigation/Methods';
import {
  HeaderComponent,
  BlurViewHeader,
  ImageBackground,
  SkeletonMesocycle,
  ClientsCard,
} from '~/components';
import { Gstyles } from '~/style/Gstyles';
import { update as addAndUpdateUserMesocycle } from '~/store/userMesocycle/userMesocycleSlice';
import { RootState, store } from '~/store';
import { useDispatch, useSelector } from 'react-redux';
import {
  getUserAccessArantsByGrantedToId,
  getUserAction,
  revokeUserAccessArants,
  setUserDataAction,
} from '~/store/user/action';
import { emptyAllTables } from '~/services/sqllite/db';
import { removeCombotAgo } from '~/store/combo/comboSlice';
import {
  setCardioHistoryVer,
  setWeeklyChekinVer,
  setOnboardingDietVer,
  setUserFavFoodVer,
  setUserCustomFoodVer,
  setUserComboVer,
  setUserMesocycleVer,
  setUserMesocycleDaysVer,
  setUserMesocycleExercisesVer,
  setUserSetHistoryLogsVer,
  setUserSettingsVer,
  setUserCustomExercisesVer,
  setRestDataVer,
} from '~/store/dataUserVersion/dataUserVersionSlice';
import { deletedataVersion } from '~/store/dataVersion/dataVersionSlice';
import { deleteFavFood } from '~/store/favFood/favFoodSlice';
import { deleteOnboardingDiet } from '~/store/onboardingDiet/onboardingDietSlice';
import { deleteCardioHistory } from '~/store/userCardioHistoryLogs/userCardioHistoryLogsSlice';
import { updateCurrentUserMesocycleDays } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { setUserMesocycleDarft } from '~/store/userMesocycleDraft/userMesocycleDraftSlice';
import { updateCurrentUserMesocycleExercises } from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import { updateCurrentSets } from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import { deleteWeeklyChekin } from '~/store/weeklyChekin/weeklyChekinSlice';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { updateUserForClient } from '~/store/user/userSlice';
import { syncManager } from '~/middleware/syncMiddleware';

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
const ClientsScreen: React.FC<{}> = memo(({}) => {
  const dispatch = useDispatch();
  const [accessibleAccounts, setAccessibleAccounts] = useState<
    userAccessGrantsProsp[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [isBlur, setIsBlur] = useState(false);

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

  const fetchAccessibleAccounts = useCallback(async () => {
    if (!checkNetwork()) return;
    try {
      setLoading(true);
      const currentUserId =
        userSetting.coacheId === '' || userSetting.coacheId == null
          ? userSetting.userId
          : userSetting.coacheId;

      const { data, error } = await getUserAccessArantsByGrantedToId(
        currentUserId,
      );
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
      if (error) {
        throw error;
      }
      setAccessibleAccounts(data || []);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchAccessibleAccounts();
  }, [fetchAccessibleAccounts]);
  const changeUser = useCallback(
    async isSameUser => {
      if (!checkNetwork()) return;
      await emptyAllTables();
      // dispatch(deleteInfoUser());
      dispatch(deleteCardioHistory());
      dispatch(deleteWeeklyChekin());
      dispatch(deletedataVersion());
      dispatch(addAndUpdateUserMesocycle(null));
      dispatch(updateCurrentUserMesocycleDays([]));
      dispatch(updateCurrentUserMesocycleExercises([]));
      dispatch(updateCurrentSets([]));
      dispatch(deleteOnboardingDiet());
      // dispatch(deleteDiet());
      dispatch(removeCombotAgo());
      dispatch(deleteFavFood());
      dispatch(setCardioHistoryVer(false));
      dispatch(setWeeklyChekinVer(false));
      dispatch(setOnboardingDietVer(false));
      dispatch(setUserFavFoodVer(false));
      dispatch(setUserCustomFoodVer(false));
      dispatch(setUserComboVer(false));
      dispatch(setUserMesocycleVer(false));
      dispatch(setUserMesocycleDaysVer(false));
      dispatch(setUserMesocycleExercisesVer(false));
      dispatch(setUserSetHistoryLogsVer(false));
      dispatch(setUserSettingsVer(false));
      dispatch(setUserCustomExercisesVer(false));
      dispatch(setUserMesocycleDarft(null));
      dispatch(setRestDataVer());
      if (isSameUser) {
        navigate('AuthStack', {
          screen: 'FetchDataScreen',
          params: {
            changeUser: true,
          },
        });
      } else {
        navigate('AuthStack', {
          screen: 'FetchDataScreen',
        });
      }
    },
    [dispatch],
  );
  const handleRevokeAccess = useCallback(
    async (id: string) => {
      try {
        if (!checkNetwork()) return;
        const res = await revokeUserAccessArants(id);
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
        if (res?.isSuccess) {
          setAccessibleAccounts(
            accessibleAccounts.filter(item => item.id !== id),
          );
        }
      } catch (error) {}
    },
    [accessibleAccounts, dispatch],
  );
  const accessAccount = useCallback(
    async (ownerId: string) => {
      if (!checkNetwork()) return;
      const coacheId = userSetting.userId;
      const coacheEmail = userSetting.email;

      const resUser = await store.dispatch(getUserAction(ownerId));

      if (resUser?.payload?.error?.message === txtErrorConnection) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave:
              'Oops! Looks like your device is not connected to the Internet.',
          }),
        );
        return;
      }
      if (resUser?.payload?.data?.length > 0) {
        const newUser = {
          ...resUser?.payload?.data[0],
          coacheId: coacheId,
          coacheEmail: coacheEmail,
        };

        const { AllowGoogleFit, AllowHealthKit, isDelete, ...rest } = newUser;
        dispatch(updateUserForClient(rest));
        // const getUser = await store.dispatch(setUserDataAction(rest));

        // if (getUser?.payload?.error?.message === txtErrorConnection) {
        //   dispatch(
        //     setAlertMsg({
        //       aType: 'danger',
        //       txtResultSave:
        //         'Oops! Looks like your device is not connected to the Internet.',
        //     }),
        //   );
        //   return;
        // }
        await changeUser(true);
      }
    },
    [changeUser, dispatch, userSetting.email, userSetting.userId, checkNetwork],
  );
  const exitAccount = useCallback(async () => {
    if (!checkNetwork()) return;
    const resUser = await store.dispatch(
      getUserAction(
        userSetting.coacheId === '' || userSetting.coacheId == null
          ? userSetting.userId
          : userSetting.coacheId,
      ),
    );
    if (resUser?.payload?.error?.message === txtErrorConnection) {
      dispatch(
        setAlertMsg({
          aType: 'danger',
          txtResultSave:
            'Oops! Looks like your device is not connected to the Internet.',
        }),
      );
      return;
    }
    if (resUser?.payload?.data?.length > 0) {
      // const newUser = {
      //   ...userSetting,
      //   coacheId: null,
      //   coacheEmail: '',
      // };
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { AllowGoogleFit, AllowHealthKit, coacheId, coacheEmail, ...rest } =
        resUser?.payload?.data[0];

      // const getUser = await store.dispatch(setUserDataAction(rest));
      dispatch(updateUserForClient(rest));
      // if (getUser?.payload?.error?.message === txtErrorConnection) {
      //   dispatch(
      //     setAlertMsg({
      //       aType: 'danger',
      //       txtResultSave:
      //         'Oops! Looks like your device is not connected to the Internet.',
      //     }),
      //   );
      //   return;
      // }
      // if (getUser?.payload?.isSuccess) {
      await changeUser(true);
    }
    // }
  }, [changeUser, dispatch, userSetting, checkNetwork]);

  return (
    <ImageBackground>
      <View style={styles.main}>
        <HeaderComponent isBack={true} namePage={'Clients'} sideBar={true} />
        {loading ? (
          <View style={styles.centerActivityIndicator}>
            <SkeletonMesocycle />
          </View>
        ) : (
          <>
            {!accessibleAccounts || accessibleAccounts?.length === 0 ? (
              <View
                style={[
                  styles.center,
                  {
                    marginTop: verticalScale(space_40 + heightSize),
                  },
                ]}
              >
                <FastImage
                  style={styles.imageStyle}
                  resizeMode={FastImage.resizeMode.contain}
                  source={historyEmp}
                />
                <Text style={[Gstyles.header_20_Green_100, styles.titleEmp]}>
                  No users exist
                </Text>
              </View>
            ) : (
              <ClientsCard
                data={accessibleAccounts}
                revoke={handleRevokeAccess}
                setBlur={(val: boolean) => setIsBlur(val)}
                view={ownerId => accessAccount(ownerId)}
                exit={exitAccount}
                clientId={userSetting.userId}
              />
            )}
          </>
        )}
        {isBlur && <BlurViewHeader />}
      </View>
    </ImageBackground>
  );
});
export default ClientsScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: '100%',
  },
  imageStyle: {
    height: scale(301),
    width: scale(301),
    alignItems: 'center',
    borderRadius: 40,
  },
  titleEmp: {
    paddingTop: verticalScale(space_56),
    textAlign: 'center',
  },
  subTitleEmp: {
    paddingHorizontal: scale(space_40),
    textAlign: 'center',
    paddingTop: verticalScale(space_16),
  },
  center: {
    alignItems: 'center',
    flex: 1,
    zIndex: 1,
  },
  centerActivityIndicator: {
    flex: 1,
  },
});
