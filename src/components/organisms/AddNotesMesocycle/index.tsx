import { StyleSheet, Text, View } from 'react-native';
import React, { memo, useCallback } from 'react';
import { Gstyles } from '~/style/Gstyles';
import { verticalScale } from '~/utils/styles';
import { CustomButton, CustomInput, ModalMain } from '~/components';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import {
  update as addAndUpdateUserMesocycle,
  userMesocycleModel,
} from '~/store/userMesocycle/userMesocycleSlice';
import { space_20 } from '~/constants';
import { table } from '~/services/supabase/tableName';
import { syncDB } from '~/middleware/syncDB';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { syncManager } from '~/middleware/syncMiddleware';

interface Props {
  show: boolean;
  item: userMesocycleModel;
  close: () => void;
}
const schema = yup.object().shape({
  notes: yup.string().required('This field is required'),
});
const AddNotesMesocycle: React.FC<Props> = memo(
  props => {
    const dispatch = useDispatch();
    const methods = useForm({
      resolver: yupResolver(schema),
      mode: 'onChange',
    });
    const userMesocycle = useSelector(
      (state: any) => state.userMesocycle.value,
    );

    const { register, formState, getValues, setValue } = methods;
    React.useEffect(() => {
      setValue('notes', props.item.notes);
    }, [props.item, setValue]);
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
    const addNotes = async () => {
      if (!checkNetwork()) return;
      const notes = getValues('notes');
      const item = props.item;
      item.notes = notes;
      if (userMesocycle.id === item.id) {
        dispatch(addAndUpdateUserMesocycle(item));
      }
      await syncDB.update(table.userMesocycle, item);
      props.close();
    };

    return (
      <ModalMain show={props.show}>
        <View style={styles.mainContainer}>
          <FormProvider {...methods}>
            <View style={{ height: verticalScale(180) }}>
              <Text style={[Gstyles.headerGray_100, styles.text]}>
                Add a new note
              </Text>
              <CustomInput
                {...register('notes')}
                placeholder2="Type..."
                placeholder="Notes"
                {...{ formState }}
                textArea
              />
            </View>
            <View style={styles.viewBtn}>
              <CustomButton
                type={'small-tertiary'}
                text="Cancel"
                onPress={props.close}
              />
              <CustomButton
                type={'small-primary'}
                text="Add"
                onPress={addNotes}
              />
            </View>
          </FormProvider>
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) =>
    prevProps.show === nextProps.show &&
    prevProps.item === nextProps.item &&
    prevProps.close === nextProps.close,
);
export default AddNotesMesocycle;

const styles = StyleSheet.create({
  text: {
    textAlign: 'justify',
    fontWeight: '700',
    paddingVertical: verticalScale(space_20),
  },
  mainContainer: {
    padding: verticalScale(space_20),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
