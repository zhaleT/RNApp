import { StyleSheet, Text, View } from 'react-native';
import React, { memo, useCallback, useState } from 'react';
import { Gstyles } from '~/style/Gstyles';
import { scale, verticalScale } from '~/utils/styles';
import { CustomButton, CustomInput, ModalMain } from '~/components';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch } from 'react-redux';
import { userMesocycleModel } from '~/store/userMesocycle/userMesocycleSlice';
import { space_12, space_8, txtErrorConnection } from '~/constants';
import { useNetInfo } from '@react-native-community/netinfo';
import { Colors } from '~/style';
import { getUserByShareCodeAction } from '~/store/user/action';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { userMesocycleDayModel } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { userMesocycleExercisesModel } from '~/store/userMesocycleExercises/userMesocycleExercisesSlice';
import { userSetHistoryLogsModel } from '~/store/userSetHistoryLogs/userSetHistoryLogsSlice';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { initializeSets, Sets } from '~/functions';
import { setUserMesocycleAllAction } from '~/store/userMesocycle/action';
import { syncManager } from '~/middleware/syncMiddleware';

interface Props {
  show: boolean;
  item: userMesocycleModel;
  close: () => void;
}
const schema = yup.object().shape({
  notes: yup.string().required('This field is required'),
});
const ShareMesocycle: React.FC<Props> = memo(
  props => {
    const netInfo = useNetInfo();
    const dispatch = useDispatch();
    const methods = useForm({
      resolver: yupResolver(schema),
      mode: 'onChange',
    });
    const [shareCode, setShareCode] = useState('');
    const [isClickAdd, setIsClickAdd] = useState(false);
    const { register, formState } = methods;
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
    const shareMesocycle = React.useCallback(async () => {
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

        const userMesocycleJson =
          props.item?.jsonData && JSON.parse(props.item?.jsonData);

        const userMesocycleDaysItems = userMesocycleJson?.userMesocycleDays;
        const userMesocycleExercises =
          userMesocycleJson?.userMesocycleExercises;
        let userMesocycleDayData: userMesocycleDayModel[] = [];
        let userMesocycleExercisesData: userMesocycleExercisesModel[] = [];
        let userSetHistoryData: userSetHistoryLogsModel[] = [];
        const idUserMesocycle = uuid.v4();
        let newItemUserMesocycle = {
          isSaveDB: false,
          id: idUserMesocycle.toString(),
          name: props.item.name,
          weekReload: props.item.weekReload,
          isDelete: false,
          notes: null,
          training: props.item.training,
          date: moment().format(),
          start: false,
          startWeek: 1,
          endTime: null,
          countDay: userMesocycleDaysItems.length,
          groupProgressions: props.item.groupProgressions,
          perWeekStyle: props.item.perWeekStyle,
          userId: userData[0].userId.toString(),
          jsonData: '',
        };

        [...Array(Number(props.item.weekReload)).keys()]?.forEach(
          elementWeek => {
            userMesocycleDaysItems?.forEach(
              (element: userMesocycleDayModel, index: number) => {
                const idUserMesocycleDay = uuid.v4();

                const itemsUserMesocycleExercises = userMesocycleExercises
                  .filter(
                    (p: { userMesocycleDayId: string }) =>
                      p.userMesocycleDayId === element.id,
                  )
                  .sort(
                    (a: { index: number }, b: { index: number }) =>
                      a.index - b.index,
                  );
                let exercisesDay: userMesocycleExercisesModel[] = [];
                let setsDay: userSetHistoryLogsModel[] = [];
                itemsUserMesocycleExercises?.forEach(
                  (itemEx: userMesocycleExercisesModel, indexEx: number) => {
                    const idUserMesocycleExercises = uuid.v4();
                    const newItemUserMesocycleExercises = {
                      isSaveDB: false,
                      id: idUserMesocycleExercises.toString(),
                      exerciseId: itemEx.exerciseId.toString(),
                      userMesocycleDayId: idUserMesocycleDay.toString(),
                      isDelete: false,
                      group: itemEx.group,
                      date: new Date().getTime().toString(),
                      startTime: null,
                      endTime: null,
                      jointPain: '',
                      pumpRating: '',
                      workload: '',
                      soreness: '',
                      week: elementWeek + 1,
                      userMesocycleId: idUserMesocycle.toString(),
                      index: indexEx,
                      exerciseName: itemEx.exerciseName,
                      indexGroup: itemEx.indexGroup,
                      idSoreness: null,
                      userId: userData[0].userId.toString(),
                      isGenerateSets: elementWeek + 1 === 1,
                    };
                    userMesocycleExercisesData = [
                      ...userMesocycleExercisesData,
                      newItemUserMesocycleExercises,
                    ];
                    exercisesDay = [
                      ...exercisesDay,
                      newItemUserMesocycleExercises,
                    ];
                    if (elementWeek === 0) {
                      const isPrimary = JSON.parse(
                        props.item.groupProgressions || '',
                      ).find(
                        (p: { group: string }) => p.group === itemEx.group,
                      )?.primary;
                      const countSet = itemEx.group ? Sets(itemEx.group) : 0;
                      const itemsSets = initializeSets(
                        isPrimary ? countSet : 1,
                        idUserMesocycleExercises,
                        idUserMesocycle,
                        userData[0].userId.toString(),
                      );
                      setsDay = [...setsDay, ...itemsSets];
                      userSetHistoryData =
                        itemsSets.length > 0
                          ? [...userSetHistoryData, ...itemsSets]
                          : userSetHistoryData;
                    }
                  },
                );
                userMesocycleDayData.push({
                  isSaveDB: 0,
                  id: idUserMesocycleDay.toString(),
                  userMesocycleId: idUserMesocycle.toString(),
                  day: element.day,
                  isDelete: 0,
                  startTime: undefined,
                  endTime: undefined,
                  date: new Date().getTime().toString(),
                  index: element.index,
                  week: elementWeek + 1,
                  indexInWeek: index,
                  jsonSets: JSON.stringify({
                    sets: setsDay,
                    exercises: exercisesDay,
                  }),
                  userId: userData[0].userId.toString(),
                  start: 0,
                });
              },
            );
          },
        );
        const jsonData = {
          userMesocycleDays: userMesocycleDayData
            .filter(p => p.week === 1)
            .map(p => ({
              day: p.day,
              id: p.id,
            })),
          userMesocycleExercises: userMesocycleExercisesData
            .filter(p => p.week === 1)
            .map(p => ({
              exerciseId: p.exerciseId,
              exerciseName: p.exerciseName,
              group: p.group,
              userMesocycleDayId: p.userMesocycleDayId,
            })),
        };
        newItemUserMesocycle.jsonData = JSON.stringify(jsonData);
        const data = {
          userMesocycle_data: [newItemUserMesocycle],
          userMesocycleDays_data: userMesocycleDayData,
          userMesocycleExercises_data: userMesocycleExercisesData,
          sets_data: userSetHistoryData,
        };

        if (netInfo.isConnected && netInfo.isInternetReachable) {
          const resCreateMeso = await setUserMesocycleAllAction(data);
          if (resCreateMeso.error?.message === txtErrorConnection) {
            dispatch(
              setAlertMsg({
                aType: 'danger',
                txtResultSave:
                  'Oops! Looks like your device is not connected to the Internet.',
              }),
            );
            setShareCode('');
            setIsClickAdd(false);
            return;
          }
        }
        setShareCode('');
        setIsClickAdd(false);
        props.close();
      } catch (error) {}
    }, [
      dispatch,
      netInfo.isConnected,
      netInfo.isInternetReachable,
      props,
      shareCode,
    ]);

    return (
      <ModalMain show={props.show}>
        <View style={styles.main}>
          <FormProvider {...methods}>
            <View style={{}}>
              <View style={styles.content}>
                <Text
                  style={[Gstyles.txt_16_bold_Green_100, styles.viewTitile]}
                >
                  Share a Mesocycle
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
              <View style={styles.btnAdd}>
                <CustomButton
                  type="small-tertiary"
                  text={'Close'}
                  onPress={props.close}
                  textStyle={{ color: Colors.RED_500 }}
                />
                <CustomButton
                  type={!isClickAdd ? 'small-primary' : 'small-disabled'}
                  text={'Share'}
                  onPress={() => !isClickAdd && shareMesocycle()}
                  disabled={isClickAdd}
                />
              </View>
            </View>
          </FormProvider>
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) =>
    prevProps.show === nextProps.show &&
    prevProps.item === nextProps.item &&
    prevProps.close === nextProps.close,
);
export default ShareMesocycle;

const styles = StyleSheet.create({
  main: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_8),
  },
  content: {
    height: verticalScale(100),
    width: '100%',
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
  },
  btnAdd: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
