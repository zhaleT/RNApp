import { configureStore } from '@reduxjs/toolkit';
import { persistStore } from 'redux-persist';
import { persistedReducer } from './rootReducer';
import { createSyncMiddleware } from '~/middleware/syncMiddleware';

const syncMiddleware = createSyncMiddleware([
  'diet', // ✅ Sync diet slice
  'userSettings', // ✅ Sync user slice (maps to userSettings table)
  'userCustomExercise', // ✅ Sync userCustomExercise slice
  'userCardioHistoryLogs', // ✅ Sync userCardioHistoryLogs slice
  'combo', // ✅ Sync combo slice
  'userCustomFood', // ✅ Sync userCustomFood slice
  'diet', // ✅ Sync diet slice
  'userFavouriteFood', // ✅ Sync favFood slice
]);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware => {
    return getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
      thunk: true,
    }).concat(syncMiddleware);
  },
  devTools: true,
});

export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
export const persistor = persistStore(store);
