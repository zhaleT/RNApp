import {GET_ALL_DATA} from '~/services/supabase/getSetData';
import {table} from '~/services/supabase/tableName';

export const getEquipmentsAction = async () => {
  const data = await GET_ALL_DATA(table.equipments);
  return data;
};
