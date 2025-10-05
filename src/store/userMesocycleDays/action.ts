import {
  DELETE_DATA_ARRAY,
  FILTER_DATA_BY_USERID,
  UPDATE_JSONSETS_USERMESOCYCLEDAY,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getUserMesocycleDaysAction = async (input: any) => {
  const data = FILTER_DATA_BY_USERID(input);
  return data;
};
export const deleteUserMesocycleDayAction = async (input: any) => {
  const data = DELETE_DATA_ARRAY(table.userMesocycleDays, input);
  return data;
};
export const updateJsonSetsUserMesocycleDayAction = async (input: any) => {
  const data = UPDATE_JSONSETS_USERMESOCYCLEDAY(input);
  return data;
};
