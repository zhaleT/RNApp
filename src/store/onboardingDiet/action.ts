import { createAsyncThunk } from '@reduxjs/toolkit';
import { getOnboardingActive, endDietActive } from '~/services/supabase/diet';
import { table } from '~/services/supabase/tableName';

export const getOnboardingDietAction = createAsyncThunk(
  'onboardingDiet/get',
  async (userId: string) => {
    const data = getOnboardingActive(table.onboardingDiet, userId);
    return data;
  },
);
export const setEndOtherOnboardingDietAction = async (input: any) => {
  const data = endDietActive(
    table.onboardingDiet,
    input.onboardingId,
    input.dietJson,
  );
  return data;
};
