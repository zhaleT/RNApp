import {userMesocycleDayModel} from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import {supabase} from './createClient';
import {filterDate, table} from './tableName';
import * as Sentry from '@sentry/react-native';
import {txtErrorConnection} from '~/constants';

export const INSERT_DATA = async (from: table, _data: any) => {
  const {data, error} = await supabase.from(from).insert(_data).select();
  if (error) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data ? data : false;
};
export const GET_DATA = async (from: table) => {
  let {data, error} = await supabase.from(from).select('*');
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return {data: data, error: error};
};
export const GET_ALL_DATA = async (from: table) => {
  let {data, error} = await supabase.from(from).select('*');
  // if (data) data = data.filter(i => i?.userId == '' || i?.userId == null);
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return {data: data, error: error};
};
export const GET_DATA_BY_USER_ID = async (from: table, userId: string) => {
  const {data, error} = await supabase
    .from(from)
    .select('*')
    .eq('userId', userId);

  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return {data: data, error: error};
};
export const GET_DATA_BY_SHARE_CODE = async (from: table, code: number) => {
  const {data, error} = await supabase
    .from(from)
    .select('*')
    .eq('shareCode', code);

  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return {data: data, error: error};
};
export const CREATE_UPDATE_DATA_USER = async (from: table, _data: any) => {
  const {data, error} = await supabase
    .from(from)
    .upsert(_data, {onConflict: 'userId'})
    .select();
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data
    ? {data: data, isSuccess: true}
    : {error: error, isSuccess: false};
};

export const UPDATE_DATA_ID = async (from: table, _data: any, id: string) => {
  const {data, error} = await supabase
    .from(from)
    .update(_data)
    .eq('id', id)
    // .upsert(_data, {onConflict: conflictS})
    .select();

  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data
    ? {data: data, isSuccess: true}
    : {error: error, isSuccess: false};
};
export const CREATE_UPDATE_DATA_S = async (
  from: table,
  _data: any,
  conflictUpdate?: string,
) => {
  const conflictS = conflictUpdate || 'id';
  const {data, error} = await supabase
    .from(from)
    .upsert(_data, {onConflict: conflictS})
    .select();
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data
    ? {data: data, isSuccess: true}
    : {error: error, isSuccess: false};
};
export const UPDATE_DATA_STOP_USERMESOCYCLE = async (
  from: table,
  id: string,
  userId: string,
) => {
  const {data, error} = await supabase
    .from(from)
    .update({start: false})
    .eq('userId', userId)
    .neq('id', id)
    // .upsert(_data, {onConflict: conflictS})
    .select();
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data
    ? {data: data, isSuccess: true}
    : {error: error, isSuccess: false};
};
export const DELETE_DATA = async (from: table, id: any) => {
  const {error, data} = await supabase.from(from).delete().eq('id', id);
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return !error
    ? {data: id, isSuccess: true}
    : {error: error, isSuccess: false};
};
export const DELETE_DATA_ARRAY = async (from: table, id: any) => {
  const {error, data} = await supabase.from(from).delete().in('id', id);
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return !error
    ? {data: id, isSuccess: true}
    : {error: error, isSuccess: false};
};
export const CREATE_USERMESOCYCLEALL = async (_data: any) => {
  const {data, error} = await supabase.rpc('create_UserMesocycleAll', {
    data: {
      userMesocycle_data: _data.userMesocycle_data,
      userMesocycleDays_data: _data.userMesocycleDays_data,
      userMesocycleExercises_data: _data.userMesocycleExercises_data,
      sets_data: _data.sets_data,
    },
  });
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data
    ? {data: data, isSuccess: true}
    : {error: error, isSuccess: false};
};
export const UPDATE_ALL_DATA = async (_data: any) => {
  return new Promise(async (resolve, reject) => {
    try {
      const {data, error} = await supabase.rpc('upsert_all_data', {
        data: _data,
      });

      if (error && error?.message !== txtErrorConnection) {
        debugger;
        Sentry.captureException(new Error(error?.message || 'Unknown error'));
      }
      return resolve(
        data ? {data: data, isSuccess: true} : {error: error, isSuccess: false},
      );
    } catch (error) {
      reject(error);
    }
  });
};
export const DELETE_ALL_DATA = async (_data: any) => {
  const {data, error} = await supabase.rpc('delete_all_data', {
    data: _data,
  });

  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data
    ? {data: data, isSuccess: true}
    : {error: error, isSuccess: false};
};
export const FILTER_DATA_BY_USERID = async (_data: any) => {
  let allData = [];
  let lastId = null;
  const limit = 10000; // Adjustable batch size

  while (true) {
    try {
      const {data, error} = await supabase.rpc(_data.name_filter, {
        user_id: _data.user_id,
        excluded_ids: _data.excluded_ids,
        page_size: limit,
        last_seen_id: lastId,
      });

      if (error) {
        if (error?.message !== txtErrorConnection) {
          debugger;
          Sentry.captureException(new Error(error?.message || 'Unknown error'));
        }
        return {data: allData, error: error};
      }

      if (data && data.length > 0) {
        allData = [...allData, ...data];
        lastId = data[data.length - 1].id;

        if (data.length < limit) {
          break; // We've reached the end
        }
      } else {
        break; // No more data
      }
    } catch (error) {
      if (error?.message !== txtErrorConnection) {
        debugger;
        Sentry.captureException(new Error(error?.message || 'Unknown error'));
      }
      return {data: allData, error: error};
    }
  }

  return {data: allData, error: null};
};
export const UPDATE_ENDDATE_USERMESOCYCLEEXERCISE = async (
  userMesocycleDayId: string,
) => {
  const {data, error} = await supabase.rpc(
    filterDate.endUserMesocycleExercises,
    {p_usermesocycledayid: userMesocycleDayId},
  );
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data
    ? {data: data, isSuccess: true}
    : {error: error, isSuccess: false};
};
export const UPDATE_JSONSETS_USERMESOCYCLEDAY = async (
  input: userMesocycleDayModel[],
) => {
  const {data, error} = await supabase.rpc(
    filterDate.updateJsonSetsUserMesocycleDay,
    {data: input},
  );

  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return data
    ? {data: data, isSuccess: true}
    : {error: error, isSuccess: false};
};
export const CREATE_DATAS = async (from: table, input: any) => {
  const {data, error} = await supabase.from(from).upsert(input, {
    onConflict: 'id',
  });

  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return error
    ? {error: error, isSuccess: false}
    : {data: data, isSuccess: true};
};
export const GET_USER_ACCESS_ARANTS_BY_OWNER_ID = async (input: any) => {
  const {data, error} = await supabase
    .from(table.userAccessArants)
    .select(
      `
              *,
              userSettings:granted_to_id(email)
            `,
    )
    .eq('owner_id', input);

  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return error
    ? {error: error, isSuccess: false}
    : {data: data, isSuccess: true};
};
export const GET_USER_ACCESS_ARANTS_BY_GRANTED_TO_ID = async (input: any) => {
  const {data, error} = await supabase
    .from(table.userAccessArants)
    .select(
      `
              *,
              userSettings:owner_id(email)
            `,
    )
    .eq('granted_to_id', input);

  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return error
    ? {error: error, isSuccess: false}
    : {data: data, isSuccess: true};
};
