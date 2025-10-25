import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { persistor, RootState, store } from '~/store';
import { setUserDataAction, signOutAction } from '~/store/user/action';
import { navigate } from '~/navigation/Methods';
import { deleteCardioHistory } from '~/store/userCardioHistoryLogs/userCardioHistoryLogsSlice';
import { updateCurrentSets } from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import { deleteWeeklyChekin } from '~/store/weeklyChekin/weeklyChekinSlice';
import { deletedataVersion } from '~/store/dataVersion/dataVersionSlice';
import { removeCustomFavFood } from '~/store/customFoodTemp/customFoodTempSlice';
import {
  changeProfileData,
  deleteInfoUser,
  userModel,
} from '~/store/user/userSlice';
import { addAndUpdateUserMesocycle } from '~/store/userMesocycle/userMesocycleSlice';
import { updateCurrentUserMesocycleDays } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { updateCurrentUserMesocycleExercises } from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import { deleteOnboardingDiet } from '~/store/onboardingDiet/onboardingDietSlice';
import { deleteDiet } from '~/store/diet/dietSlice';
import { removeCombotAgo } from '~/store/combo/comboSlice';
import { deleteFavFood } from '~/store/favFood/favFoodSlice';
import { emptyAllTables, syncAllData } from '~/services/sqllite/db';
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
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';
import { setUserMesocycleDarft } from '~/store/userMesocycleDraft/userMesocycleDraftSlice';
import { saveChangeProfile } from '~/functions/saveDataOther';

const schema = yup.object().shape({
  Height: yup.string().matches(/^\d+(\.\d)?\d*$/, 'Must be only digits'),
});
export const useProfile = () => {
  const { isConnected, isInternetReachable } = useNetInfo();
  const dispatch = useDispatch();
  const [edit, sEdit] = useState(false);
  const [logoutM, setLogoutM] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [deleteAccount, setDeleteAccount] = useState(false);
  const [showCoaches, setShowCoaches] = useState(false);

  const [goal, setGoal] = useState(0);
  const userSetting = useSelector((state: RootState) => state?.user?.value);
  const [sexIn, setSexIn] = useState<string>(userSetting.sex || '0');
  const [muUnit, setMuUnit] = useState<string>('0');
  const [isBlur, setIsBlur] = useState(false);
  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const { handleSubmit, register, formState, setValue, getValues } = methods;
  const isFirstLoaded = useRef(false);

  const logOut = useCallback(async () => {
    await emptyAllTables();
    await store.dispatch(signOutAction());
    dispatch(deleteInfoUser());
    dispatch(deleteCardioHistory());
    dispatch(deleteWeeklyChekin());
    dispatch(deletedataVersion());
    dispatch(removeCustomFavFood());
    dispatch(addAndUpdateUserMesocycle(null));
    dispatch(updateCurrentUserMesocycleDays([]));
    dispatch(updateCurrentUserMesocycleExercises([]));
    dispatch(updateCurrentSets([]));
    dispatch(deleteOnboardingDiet());
    dispatch(deleteDiet());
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
    // saveUserMesocycleAllDB();
    persistor
      .purge()
      .then(() => {
        console.log('Purge complete');
        // Any other actions after purge
      })
      .catch(error => {
        console.error('Purge failed: ', error);
      });
    setLogoutM(false);

    setTimeout(() => {
      navigate('AuthStack', {
        screen: 'LoginScreen',
      });
    }, 300);
  }, [dispatch]);

  const cancelSave = useCallback(() => {
    setMuUnit(userSetting?.mu || '0');
    setSexIn(userSetting?.sex || '0');
    setValue('Height', userSetting?.heightTall);
    setValue(
      'lbsKg',
      userSetting?.mu === '0'
        ? userSetting?.weight?.toString()
        : (parseFloat(userSetting?.weight || '0') * 2.2)
            .toFixed(2)
            .toString() || '',
    );
  }, [
    setValue,
    userSetting?.heightTall,
    userSetting?.mu,
    userSetting?.sex,
    userSetting?.weight,
  ]);

  const handleEdit = useCallback(() => {
    if (edit) {
      cancelSave();
    }
    sEdit(!edit);
  }, [cancelSave, edit]);

  const SaveSettings = useCallback(
    async (formData: { Height: string }) => {
      const Answer = {
        mu: '0',
        heightTall: '',
        sex: '0',
        userId: userSetting?.userId,
      };
      setBtnLoading(true);
      Answer.heightTall = (
        muUnit === '1' ? parseFloat(formData?.Height) / 30.48 : formData?.Height
      ).toString();
      Answer.mu = muUnit.toString();
      Answer.sex = sexIn?.toString();
      dispatch(changeProfileData(Answer));
      dispatch(
        setAlertMsg({
          aType: 'success',
          txtResultSave: 'Your settings have been saved successfully!',
        }),
      );
      if (isConnected && isInternetReachable) {
        saveChangeProfile(Answer as userModel, userSetting?.userId);
      }
      setBtnLoading(false);
      sEdit(false);
    },
    [
      dispatch,
      isConnected,
      isInternetReachable,
      muUnit,
      sexIn,
      userSetting?.userId,
    ],
  );
  const reoundNumber = useCallback((num: any) => {
    return num.toFixed(2).split('.')[1] === '00'
      ? num.toFixed(2).split('.')[0]
      : num.toFixed(2).split('.')[1].split('')[1] === '0'
      ? num.toFixed(2).split('.')[0] +
        '.' +
        num.toFixed(2).split('.')[1].split('')[0]
      : num.toFixed(2);
  }, []);
  const getData = useCallback(async () => {
    setGoal(userSetting?.goal);
    setValue(
      'Username',
      userSetting?.fullName ? userSetting?.fullName : userSetting?.email,
    );
    setValue(
      'Height',
      userSetting?.mu === '1'
        ? reoundNumber(
            parseFloat(
              (parseFloat(userSetting?.heightTall || '0') * 30.48).toFixed(2),
            ),
          )
        : userSetting?.heightTall,
    );

    setMuUnit(userSetting?.mu || '0');
    setSexIn(userSetting?.sex || '0');
    setValue(
      'lbsKg',
      userSetting?.mu === '0'
        ? userSetting?.weight?.toString()
        : (parseFloat(userSetting?.weight || '0') * 2.2)
            .toFixed(2)
            .toString() || '',
    );
  }, [
    reoundNumber,
    setValue,
    userSetting?.email,
    userSetting?.fullName,
    userSetting?.goal,
    userSetting?.heightTall,
    userSetting?.mu,
    userSetting?.sex,
    userSetting?.weight,
  ]);
  useEffect(() => {
    if (!isFirstLoaded.current) {
      isFirstLoaded.current = true;
      getData();
    }
  }, [getData]);

  const changeMU = useCallback(
    (mu: string, editM: boolean) => {
      setMuUnit(mu);
      const valueHeight = getValues('Height');
      const valueWeigth = getValues('lbsKg');
      if (mu === '1' && editM) {
        setValue('Height', reoundNumber(valueHeight * 30.48));
        setValue('lbsKg', reoundNumber(valueWeigth / 2.2));
      }
      if (mu === '0' && editM) {
        setValue('Height', reoundNumber(valueHeight / 30.48));
        setValue('lbsKg', reoundNumber(valueWeigth * 2.2));
      }
    },
    [getValues, reoundNumber, setValue],
  );
  const backUp = useCallback(async () => {
    NetInfo.fetch().then(async state => {
      if (state.isConnected) {
        const res = await syncAllData();
        // const res = await saveUserMesocycleAllDB();

        if (res) {
          dispatch(
            setAlertMsg({
              aType: 'success',
              txtResultSave: 'Data backup successfully',
            }),
          );
        } else {
          dispatch(
            setAlertMsg({
              aType: 'error',
              txtResultSave: 'Data backup failed',
            }),
          );
        }
      } else {
        dispatch(
          setAlertMsg({
            aType: 'error',
            txtResultSave: 'No internet connection',
          }),
        );
      }
    });
  }, [dispatch]);
  const deleteAccountOnPress = useCallback(async () => {
    setDeleteAccount(false);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { AllowGoogleFit, AllowHealthKit, coacheId, coacheEmail, ...rest } =
      userSetting;
    const newUser = {
      ...rest,
      userId: userSetting?.userId,
      isDelete: true,
    };
    await store.dispatch(setUserDataAction(newUser)).then(res => {
      logOut();
    });
  }, [logOut, userSetting]);
  return {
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
  };
};
