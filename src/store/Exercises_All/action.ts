import {GET_DATA} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getExercises_AllAction = async () => {
  const data = await GET_DATA(table.Exercises_All);
  return data;
};
