import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  getOnboardingActive,
  endDietActive,
  setOnboardingActive,
} from '~/services/supabase/diet';
import {UPDATE_DATA_ID} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getOnboardingDietAction = createAsyncThunk(
  'onboardingDiet/get',
  async (userId: string) => {
    const data = getOnboardingActive(table.onboardingDiet, userId);
    return data;
  },
);
export const setOnboardingDietAction = createAsyncThunk(
  'onboardingDiet/set',
  async (input: any) => {
    const data = setOnboardingActive(input);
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

export const updateOnboardingDietAction = createAsyncThunk(
  'diet/update',
  async (input: any) => {
    const data = UPDATE_DATA_ID(table.onboardingDiet, input.data, input.id);
    return data;
  },
);
