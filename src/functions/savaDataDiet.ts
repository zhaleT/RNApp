import {getDaysBetweenDates} from '~/functions';
import {store} from '~/store';
import {
  setEndOtherOnboardingDietAction,
  setOnboardingDietAction,
  updateOnboardingDietAction,
} from '~/store/onboardingDiet/action';
import {
  deleteDietAction,
  setDietAction,
  updateDietAction,
} from '~/store/diet/action';
import {dietModel} from '~/store/diet/dietSlice';
import {
  deleteUserFavFoodAction,
  setUserFavFoodAction,
} from '~/store/favFood/action';
import {favFoodModel} from '~/store/favFood/favFoodSlice';
import {addUserCustomFoodAction} from '~/store/customFoodTemp/action';
import {customFoodTempModel} from '~/store/customFoodTemp/customFoodTempSlice';
import * as Sentry from '@sentry/react-native';
import {combotModel} from '~/store/combo/comboSlice';
import {setComboAction} from '~/store/combo/action';
import {txtErrorConnection} from '~/constants';

// ajaustPlanDiet
export const ajaustPlanDiet = (
  weeklyChekindDataItems: any[],
  onboardingDietId: string,
  targetWeight: string | null,
  updateDate: string,
) => {
  if (onboardingDietId) {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7); ///date 7 days ago
    const dayBetween = getDaysBetweenDates(updateDate, new Date()); ///days passed update
    const weeklyChekinSort = weeklyChekindDataItems
      .filter(
        p =>
          p.onboardingId === onboardingDietId &&
          new Date() >= new Date(p.created_at) &&
          new Date(sevenDaysAgo) <= new Date(p.created_at),
      )
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
    if (dayBetween >= 7) {
      const result = weeklyChekinSort.filter((item, index, array) => {
        if (index === 0) {
          return true;
        } // Include the first date
        const prevDate = array[index - 1].date;
        const timeDifference = (item.date - prevDate) / (1000 * 60 * 60 * 24); // Difference in days
        return timeDifference > 1;
      }); ///distance between dates more one day
      if (result.length > 0) {
        //// Total weight  in the last week
        const sum = weeklyChekinSort.reduce(
          (acc, item) => acc + (item.weight || 0),
          0,
        );
        const wAvg = sum / weeklyChekinSort.length; ///Avg weight until now
        ////Calculation of deviation percent
        const differencePercent =
          ((wAvg - Number(targetWeight)) / Number(targetWeight)) * 100;
        let adjustFactor = 1; // defult
        let typeIncreaseDecrease = 1;
        if (differencePercent > 2 && differencePercent < 5) {
          adjustFactor = 0;
          typeIncreaseDecrease = 0; //decrease 10%
        } else if (differencePercent >= 5) {
          adjustFactor = 0;
          typeIncreaseDecrease = 2; // decrease 20%
        } else if (differencePercent < -2 && differencePercent > -5) {
          adjustFactor = 2;
          typeIncreaseDecrease = 0; // increase 10%
        } else if (differencePercent <= -5) {
          adjustFactor = 2;
          typeIncreaseDecrease = 2; //increase 20%
        }
        return {
          typePlan: adjustFactor,
          typeIncreaseDecrease: typeIncreaseDecrease,
          isAjust: true,
        };
      }
    }
  }
  return {
    typePlan: null,
    typeIncreaseDecrease: null,
    isAjust: false,
  };
};
const syncDeletedDiets = async (itemId: string) => {
  const res = await store.dispatch(deleteDietAction(itemId));
  return res;
};
export const syncDietDB = async (
  dietsNotSaveDB: dietModel[],
  userId: string,
) => {
  const newItems = dietsNotSaveDB.map((item, index) => {
    const {isSaveDB, isDelete, ...rest} = item;
    return {...rest, userId};
  });
  const input = {
    data: newItems,
    userId: userId,
  };
  const res = await store.dispatch(setDietAction(input));
  return res;
};
export const syncFavFood = async (item: favFoodModel, userId: string) => {
  const {isSaveDB, isDeleted, ...rest} = item;

  const res = await store.dispatch(setUserFavFoodAction({...rest, userId}));
  return res;
};
export const syncDeletedFavFood = async (itemId: string) => {
  const res = await store.dispatch(deleteUserFavFoodAction(itemId));
  return res;
};
// CustomFood
export const syncCustomFood = async (
  item: customFoodTempModel,
  userId: string,
) => {
  const {isSaveDB, category, images, ...rest} = item;
  const res = await store.dispatch(addUserCustomFoodAction({...rest, userId}));
  return res;
};
export const saveEndOtherOnboardingDietDB = async (
  onboardingId: string,
  diets: dietModel[],
) => {
  const dietJson = JSON.stringify(diets);
  const input = {
    onboardingId: `${onboardingId}`,
    dietJson: dietJson,
  };
  const res = await setEndOtherOnboardingDietAction(input);
  return res;
};
export const syncUpdateOnboardingDiet = async (
  updateDate: string,
  onboardingDietId: string,
) => {
  const input = {
    id: onboardingDietId,
    data: updateDate,
  };
  const res = await store.dispatch(updateOnboardingDietAction(input));

  if (res?.payload?.error?.message === txtErrorConnection) {
    syncUpdateOnboardingDiet(updateDate, onboardingDietId);
  }
  return res;
};
// DietSync
export const syncDiet = async (data: any, id: string) => {
  const input = {
    id: id,
    data: data,
  };
  const res = await store.dispatch(updateDietAction(input));
  return res;
};
export const syncFavFoodDB = async (reject: any) => {
  try {
    const favouritList = store.getState().favFood.favList; // Access the Redux store directly
    const {userId} = store.getState().user.value; // Access the Redux store directly

    const newItems = favouritList
      .filter(p => !p.isSaveDB && !p.isDeleted)
      .map((item, index) => {
        const {isSaveDB, isDeleted, ...rest} = item;
        rest.userId = userId;
        return rest;
      });
    if (newItems.length > 0) {
      const res = await store.dispatch(setUserFavFoodAction(newItems));
    }
    const deleteItems = favouritList.filter(p => p.isDeleted);
    deleteItems?.forEach(element => {
      syncDeletedFavFood(element);
    });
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
export const syncCustomFoodDB = async (reject: any) => {
  try {
    const customFoodTemp = store.getState().customFoodTemp.value; // Access the Redux store directly
    const {userId} = store.getState().user.value; // Access the Redux store directly

    const customFoodTempNotSave = customFoodTemp?.filter(p => !p.isSaveDB);
    customFoodTempNotSave?.forEach(element => {
      syncCustomFood(element, userId);
    });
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
export const syncCombosDB = async (reject: any) => {
  try {
    const combos = store.getState().combo.value; // Access the Redux store directly
    const {userId} = store.getState().user.value; // Access the Redux store directly

    const combosNotSaveDB = combos.filter(p => !p.isSaveDB);
    combosNotSaveDB?.forEach(element => {
      syncCombo(element, userId);
    });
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
export const saveDietDB = async (
  diets: dietModel[] | null = null,
  userId: string | null = null,
  reject: any | null = null,
) => {
  try {
    const dietsData = store.getState().diet.value ?? diets; // Access the Redux store directly
    const userIdData = store.getState().user.value.userId ?? userId; // Access the Redux store directly

    const dietsNotSaveDB = dietsData.filter(p => !p.isSaveDB && !p.isDelete);
    if (dietsNotSaveDB.length > 0) {
      syncDietDB(dietsNotSaveDB, userIdData);
    }
    const dietsDeletedNotSaveDB = dietsData.filter(p => p.isDelete);
    dietsDeletedNotSaveDB?.forEach(element => {
      syncDeletedDiets(element.id);
    });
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
export const saveEndOtherOnboardingDiet = async (reject: any) => {
  try {
    const onboardingEndDiet = store.getState().onboardingDiet.endDiet; // Access the Redux store directly
    const diets = store.getState().diet.value; // Access the Redux store directly

    onboardingEndDiet
      ?.filter(p => p !== null && p !== '')
      .forEach(element => {
        saveEndOtherOnboardingDietDB(element, diets);
      });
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
export const syncCombo = async (item: combotModel, userId: string) => {
  const {isSaveDB, ...rest} = item;
  const res = await store.dispatch(setComboAction({...rest, userId}));
  return res;
};
export const saveCombosDB = async (combos: combotModel[], userId: string) => {
  const combosNotSaveDB = combos.filter(p => !p.isSaveDB);
  combosNotSaveDB?.forEach(element => {
    syncCombo(element, userId);
  });
};
export const syncOnboardingDiet = async (
  item: any | null = null,
  reject: any | null = null,
) => {
  try {
    const onboardingDiet = store.getState().onboardingDiet.value; // Access the Redux store directly
    const {userId} = store.getState().user.value; // Access the Redux store directly
    item = {...(item ?? onboardingDiet), userId: userId};
    if (item.id === '') {
      return;
    }
    const created_at = item.created_at === '' ? null : item.created_at;
    item.created_at = created_at;
    const {isSaveDB, ...rest} = item;
    const res = await store.dispatch(setOnboardingDietAction(rest));
    return res;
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
