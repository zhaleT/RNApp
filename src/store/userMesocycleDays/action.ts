import { FILTER_DATA_BY_USERID } from '~/services/supabase/getSetData';

export const getUserMesocycleDaysAction = async (input: any) => {
  const data = FILTER_DATA_BY_USERID(input);
  return data;
};
