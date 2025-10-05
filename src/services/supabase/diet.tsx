import {txtErrorConnection} from '~/constants';
import {supabase} from './createClient';
import {table} from './tableName';
import * as Sentry from '@sentry/react-native';

const configAll = (tableN, sortBy, direction) => {
  const selectedColumn =
    tableN == table.CommonFood
      ? 'food_name,id,serving_weight_grams,nf_total_fat,nf_protein,nf_total_carbohydrate,logo,sculp_foods'
      : tableN == table.GroceryFood
      ? 'id,item_name,item_id,serving_qty,nf_total_fat,nf_protein,nf_total_carbohydrate,thumbnail'
      : 'id,item_name,item_id,serving_qty,nf_total_fat,nf_protein,nf_total_carbohydrate';
  const searchFilter = tableN == table.CommonFood ? 'food_name' : 'item_name';
  const sortName =
    sortBy == 0
      ? searchFilter
      : sortBy == 1
      ? 'nf_total_carbohydrate'
      : 'nf_protein';
  const sortOrder = direction == 3 ? true : false;
  const idName = tableN == table.CommonFood ? 'id' : 'item_id';
  return {
    selectedColumn: selectedColumn,
    searchFilter: searchFilter,
    sortName: sortName,
    sortOrder: sortOrder,
    idName: idName,
  };
};
export const getPagination = (page, size) => {
  const from = 1; //page * size;
  const to = (page + 1) * size;

  return {from, to};
};
export async function getServerSideProps(
  page,
  tableN,
  getBrand,
  searchTxt,
  sortBy,
  direction,
  favlist,
  filter,
) {
  const {from, to} = getPagination(page, 1000);
  const {selectedColumn, searchFilter, sortName, sortOrder} = configAll(
    tableN,
    sortBy,
    direction,
  );
  const buildFinalQuery = query => {
    if (tableN === 'CommonFoodV3') {
      return query.eq('country', 'en_US');
    }
    return query;
  };
  const {data, count, error} =
    filter != undefined
      ? searchTxt == ''
        ? await buildFinalQuery(
            supabase
              .from(tableN)
              .select(selectedColumn + getBrand, {count: 'exact'})
              .filter('sculp_foods', 'in', `(${filter})`)
              .not(sortName, 'is', null)
              .range(from, to)
              .order(sortName, {ascending: sortOrder}),
          )
        : await buildFinalQuery(
            supabase
              .from(tableN)
              .select(selectedColumn + getBrand, {count: 'exact'})
              .in('sculp_foods', [...filter.split(',')])
              .not(sortName, 'is', null)
              .range(from, to)
              .order(sortName, {ascending: sortOrder})
              .ilike(searchFilter, '%' + (searchTxt || '').trim() + '%'),
          )
      : searchTxt == ''
      ? favlist != undefined
        ? await buildFinalQuery(
            supabase
              .from(tableN)
              .select(selectedColumn + getBrand, {count: 'exact'})
              .filter('id', 'in', `(${favlist.join(',')})`)
              .not(sortName, 'is', null)
              .range(from, to)
              .order(sortName, {ascending: sortOrder}),
          )
        : await buildFinalQuery(
            supabase
              .from(tableN)
              .select(selectedColumn + getBrand, {count: 'exact'})
              .not(sortName, 'is', null)
              .range(from, to)
              .order(sortName, {ascending: sortOrder}),
          )
      : //
      favlist != undefined
      ? await buildFinalQuery(
          supabase
            .from(tableN)
            .select(selectedColumn + getBrand, {count: 'exact'})
            .filter('id', 'in', `(${favlist.join(',')})`)
            .not(sortName, 'is', null)
            .range(from, to)
            .order(sortName, {ascending: sortOrder})
            .ilike(searchFilter, '%' + (searchTxt || '').trim() + '%'),
        )
      : await buildFinalQuery(
          supabase
            .from(tableN)
            .select(selectedColumn + getBrand, {count: 'exact'})
            .not(sortName, 'is', null)
            .range(from, to)
            .order(sortName, {ascending: sortOrder})
            .ilike(searchFilter, '%' + (searchTxt || '').trim() + '%'),
        );
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return {
    data: data,
    count: count,
  };
}
export async function getFavServerSide(
  tableN,
  getBrand,
  searchTxt,
  sortBy,
  direction,
  favlist,
) {
  const {selectedColumn, searchFilter, sortName, sortOrder, idName} = configAll(
    tableN,
    sortBy,
    direction,
  );
  const {data, count, error} =
    searchTxt == ''
      ? await supabase
          .from(tableN)
          .select(selectedColumn + getBrand, {count: 'exact'})
          .order(sortName, {ascending: sortOrder})
          .in(idName, favlist)
      : await supabase
          .from(tableN)
          .select(selectedColumn + getBrand, {count: 'exact'})
          .order(sortName, {ascending: sortOrder})
          .ilike(searchFilter, '%' + (searchTxt || '').trim() + '%')
          .in(idName, favlist);
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return {
    data: data,
    count: count,
  };
}
export const getOnboardingActive = async (from: table, userId: string) => {
  let {data, error} = await supabase
    .from(from)
    .select('*')
    .eq('userId', userId)
    .eq('endDiet', false);
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return {data: data, error: error};
};
export const endDietActive = async (
  from: table,
  onboardingId: string,
  dietJson: string,
) => {
  let {data, error} = await supabase
    .from(from)
    .update({endDiet: true, dietJson: dietJson})
    .eq('id', onboardingId);
  await supabase.from(table.diet).delete().eq('onboardingId', onboardingId);
  if (error && error?.message !== txtErrorConnection) {
    debugger;
    Sentry.captureException(new Error(error?.message || 'Unknown error'));
  }
  return {data: data, error: error};
};
export const setOnboardingActive = async (
  _data: any,
  conflictUpdate?: string,
) => {
  {
    const {error} = await supabase
      .from(table.onboardingDiet)
      .delete()
      .eq('userId', _data.userId)
      .eq('endDiet', false);
    if (error && error?.message !== txtErrorConnection) {
      debugger;
      Sentry.captureException(new Error(error?.message || 'Unknown error'));
    }
  }
  const conflictS = conflictUpdate || 'id';

  const {data, error} = await supabase
    .from(table.onboardingDiet)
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
export const setDietActive = async (_data: any, conflictUpdate?: string) => {
  {
    const {error} = await supabase
      .from(table.diet)
      .delete()
      .eq('userId', _data.userId);
    if (error && error?.message !== txtErrorConnection) {
      debugger;
      Sentry.captureException(new Error(error?.message || 'Unknown error'));
    }
  }
  const conflictS = conflictUpdate || 'id';
  const {data, error} = await supabase
    .from(table.diet)
    .upsert(_data.data, {onConflict: conflictS})
    .select();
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
        onboarding_id: _data.onboarding_id,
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
