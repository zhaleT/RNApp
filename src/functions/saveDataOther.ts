import { getDatadb, updateDatadb } from '~/services/sqllite/db';
import { CREATE_UPDATE_DATA_S } from '~/services/supabase/getSetData';
import { table } from '~/services/supabase/tableName';
import { store } from '~/store';
import { addCardioHistoryAction } from '~/store/userCardioHistoryLogs/action';
import { userCardioHistoryModel } from '~/store/userCardioHistoryLogs/userCardioHistoryLogsSlice';
import { SUBMIT_WEEKLY_CHECKIN } from '~/services/supabase/weeklyCheckinData';
import { weeklyChekinModel } from '~/store/weeklyChekin/weeklyChekinSlice';
import { userModel } from '~/store/user/userSlice';
import { setUserDataAction } from '~/store/user/action';
import { onboardingDietModel } from '~/store/onboardingDiet/onboardingDietSlice';
import moment from 'moment';
import * as Sentry from '@sentry/react-native';
import { txtErrorConnection } from '~/constants';

//create CardioHistory
export const syncUserCardioHistory = async (item: userCardioHistoryModel) => {
  const { isSaveDB, ...rest } = item;
  const res = await store.dispatch(addCardioHistoryAction(rest));
  return res;
};
export const saveDataCardioHistoryLogDB = async (
  userCardioHistoryLogs: userCardioHistoryModel[],
) => {
  const userCardioHistoryNSave = userCardioHistoryLogs?.filter(
    p => !p.isSaveDB && p?.userId,
  );
  let userCardioHistoryNSaveDB: any[] = [];
  userCardioHistoryNSave.map((item: any) => {
    const { isSaveDB, ...rest } = item;
    userCardioHistoryNSaveDB.push(rest);
  });

  userCardioHistoryNSaveDB?.forEach(element => {
    syncUserCardioHistory(element);
  });
};
////WeeklyChekin
export const syncAddWeeklyChekin = async (item: weeklyChekinModel) => {
  const { isSaveDB, ...rest } = item;
  const res = await CREATE_UPDATE_DATA_S(table.weekly_checkin, rest);
  if (res.isSuccess) {
    await updateDatadb(table.weekly_checkin, 'isSaveDB = ? WHERE id = ?', [
      0,
      item.id,
    ]);
    await SUBMIT_WEEKLY_CHECKIN(rest);
  }
  return res;
};
//changing profile data
export const saveChangeProfile = async (Answer: userModel, userId: string) => {
  const { AllowGoogleFit, AllowHealthKit, coacheId, coacheEmail, ...rest } =
    Answer;
  rest.heightTall = Answer.heightTall;
  rest.mu = Answer.mu;
  rest.sex = Answer.sex;
  rest.userId = userId;
  await store.dispatch(setUserDataAction(rest));
};
export const isUpdateWeeklyChekin = async (
  onboardingDiet: onboardingDietModel,
) => {
  const weeklyChekins = (await getDatadb(
    `${table.weekly_checkin}`,
    null,
  )) as weeklyChekinModel[];
  if (onboardingDiet.id) {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const createdAt = new Date(onboardingDiet.created_at);
    const isCreatedBeforeSevenDays = createdAt < sevenDaysAgo;
    const weigh_in = JSON.parse(onboardingDiet.weigh_in);

    if (isCreatedBeforeSevenDays) {
      const dayName = moment().format('dddd');
      const dateNow = moment().format('yyyy-MM-DD');

      if (
        weigh_in.find(p => p === dayName.slice(0, 3)) &&
        !weeklyChekins.find(
          p => p.onboardingId == onboardingDiet.id && p.created_at == dateNow,
        )
      ) {
        return true;
      } else {
        const weeklyChekinSort = weeklyChekins
          .filter(
            p =>
              p.onboardingId === onboardingDiet.id &&
              new Date() >= new Date(p.created_at) &&
              new Date(sevenDaysAgo) <= new Date(p.created_at),
          )
          .sort(
            (a, b) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime(),
          );
        if (weeklyChekinSort.length === 0) {
          return true;
        }
        const result = weeklyChekinSort.filter((item, index, array) => {
          if (index === 0) {
            return true;
          } // Include the first date
          const prevDate = array[index - 1].date;
          const timeDifference =
            (new Date(item.date).getTime() - new Date(prevDate).getTime()) /
            (1000 * 60 * 60 * 24); // Difference in days
          return timeDifference > 2;
        });
        if (result.length === 0) {
          return true;
        }
      }
      // const dayBetween = getDaysBetweenDates(
      //   weeklyChekinSort[0].created_at,
      //   new Date(),
      // );
      // if (dayBetween >= 7) {
      //   return true;
      // }
      // if (dayBetween >= 2 && dayBetween < 7) {
      //   const weigh_in = JSON.parse(onboardingDiet.weigh_in);
      //   const dayName = moment().format('dddd');
      //   if (weigh_in.find(p => p == dayName.slice(0, 3))) {
      //     return true;
      //   }
      // }
    }
    return false;
  }
};
export const syncUserSetting = async (
  user: userModel | null = null,
  isSave: boolean | null = null,
  reject: any | null = null,
) => {
  try {
    const userSetting = store.getState().user.value; // Access the Redux store directly
    const userSettingSave = isSave ?? store.getState().user.isSaveDB; // Access the Redux store directly
    const userItem = user ? user : userSetting;
    if (!userSettingSave) {
      const { AllowGoogleFit, AllowHealthKit, coacheId, coacheEmail, ...rest } =
        userItem;
      rest.userId = userSetting.userId;
      const res = await store.dispatch(setUserDataAction(rest));
      return res;
    }
  } catch (error) {
    reject && reject(error);
    console.error('Error in getAllDataNotUpdate:', error);
    if (error?.message !== txtErrorConnection) {
      debugger;
      Sentry.captureException(
        new Error('MyFunction Mesocycle failed: ' + error?.message),
      );
    }
  }
  return false;
};
export const syncCardioHistoryLog = async (reject: any) => {
  try {
    const userCardioHistoryLogs = store.getState().userCardioHistoryLogs.value; // Access the Redux store directly
    saveDataCardioHistoryLogDB(userCardioHistoryLogs);
    return true;
  } catch (error) {
    reject && reject(error);
    console.error('Error in syncCardioHistoryLog:', error);
    if (error?.message !== txtErrorConnection) {
      debugger;
      Sentry.captureException(
        new Error('MyFunction syncCardioHistoryLog failed: ' + error?.message),
      );
    }
  }
};
