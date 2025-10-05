import {GET_DATA} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getWorkoutPlan_MenAction = async () => {
  const data = await GET_DATA(table.WorkoutPlans_Men);
  return data;
};
