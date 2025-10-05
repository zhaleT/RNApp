import {
  FILTER_DATA_BY_USERID,
  DELETE_DATA_ARRAY,
  UPDATE_ENDDATE_USERMESOCYCLEEXERCISE,
} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getUserMesocycleExercisesAction = async (input: any) => {
  const data = FILTER_DATA_BY_USERID(input);
  return data;
};
export const deleteUserMesocycleExercisesAction = async (input: any) => {
  const data = DELETE_DATA_ARRAY(table.userMesocycleExercises, input);
  return data;
};
export const updateEndTimeUserMesocycleExercisesAction = async (input: any) => {
  const data = UPDATE_ENDDATE_USERMESOCYCLEEXERCISE(input);
  return data;
};
