import { FILTER_DATA_BY_USERID } from '~/services/supabase/getSetData';

export const getUserSetHistoryLogsAction = async (input: any) => {
  const data = await FILTER_DATA_BY_USERID(input);
  return data;
};
