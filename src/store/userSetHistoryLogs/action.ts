import {
  FILTER_DATA_BY_USERID,
  DELETE_DATA_ARRAY,
  CREATE_DATAS,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getUserSetHistoryLogsAction = async (input: any) => {
  const data = await FILTER_DATA_BY_USERID(input);
  return data;
};
export const deleteUserSetHistoryLogsAction = async (input: any) => {
  const data = DELETE_DATA_ARRAY(table.userSetHistoryLogs, input);
  return data;
};
export const addUserSetHistorysLogsAction = async (input: any) => {
  const data = CREATE_DATAS(table.userSetHistoryLogs, input);
  return data;
};
