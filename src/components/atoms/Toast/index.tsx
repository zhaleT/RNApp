import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {AlertToast} from '~/components';
import {setAlertMsg} from '~/store/alertToast/alertSlice';

const Toast = React.memo(() => {
  const dispatch = useDispatch();
  const alertMsg = useSelector((state: any) => state.alert.value);

  if (!alertMsg?.txtResultSave) {
    return null;
  }

  return (
    <AlertToast
      data-testid="alert-toast"
      fromLogin={true}
      hide={() => {
        dispatch(setAlertMsg({aType: 'danger', txtResultSave: ''}));
      }}
    />
  );
});
export default Toast;
