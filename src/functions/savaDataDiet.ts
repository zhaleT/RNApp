import { getDaysBetweenDates } from '~/functions';
import { store } from '~/store';
import { setEndOtherOnboardingDietAction } from '~/store/onboardingDiet/action';
import { dietModel } from '~/store/diet/dietSlice';
import * as Sentry from '@sentry/react-native';
import { txtErrorConnection } from '~/constants';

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
      Sentry.captureException(
        new Error('MyFunction syncCardioHistoryLog failed: ' + error?.message),
      );
    }
  }
};
