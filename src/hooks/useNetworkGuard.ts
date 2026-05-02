// hooks/useNetworkGuard.js
import { useCallback } from 'react';
import { syncManager } from '~/middleware/syncMiddleware';
import { setAlertMsg } from '~/store/alertToast/alertSlice';

export const useNetworkGuard = (dispatch: any) => {
  const checkNetwork = useCallback(
    (message = 'No internet connection!\nPlease try again when online.') => {
      if (!syncManager.isOnline) {
        dispatch(
          setAlertMsg({
            aType: 'danger',
            txtResultSave: message,
          }),
        );
        return false; // ❌ offline
      }
      return true; // ✅ online
    },
    [dispatch],
  );

  return { checkNetwork, isOnline: syncManager.isOnline };
};
