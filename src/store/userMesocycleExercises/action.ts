import { FILTER_DATA_BY_USERID } from '~/services/supabase/getSetData';

export const getUserMesocycleExercisesAction = async (input: any) => {
  const data = FILTER_DATA_BY_USERID(input);
  return data;
};
