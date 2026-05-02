import React, { memo, useCallback, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import uuid from 'react-native-uuid';
import { Colors } from '~/style';
import { scale, verticalScale } from '~/utils/styles';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  CustomButton,
  CustomInput,
  HeaderComponent,
  ImageBackground,
} from '~/components';
import {
  groupMasocycle,
  exerciseTypeDropdown,
  exerciseType,
  heightSize,
  space_20,
  space_32,
  space_36,
  space_44,
  space_8,
  space_40,
} from '~/constants';
import { useDispatch, useSelector } from 'react-redux';
import { useNetInfo } from '@react-native-community/netinfo';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { Gstyles } from '~/style/Gstyles';
import { Dropdown } from 'react-native-element-dropdown';
import { insert as addUserCustomExercise } from '~/store/userCustomExercise/userCustomExerciseSlice';
import { goBack } from '~/navigation/Methods';
import { capitalizeExerciseName } from '~/functions';
import {
  DropdownAddProps,
  ButtonAddProps,
  AddItemProps,
} from '~/types/exercise';
import { RootState } from '~/store';
import { syncManager } from '~/middleware/syncMiddleware';

const schema = yup.object().shape({
  name: yup.string().required(),
});
const DropdownAdd = memo(({ onChange, data, firstValue }: DropdownAddProps) => {
  return (
    <View style={[styles.input]}>
      <Dropdown
        onChange={val => onChange(val.label)}
        data={data}
        labelField="label"
        valueField="value"
        value={firstValue}
        style={styles.dropdown}
        itemTextStyle={Gstyles.txt_13_Gray_100}
        selectedTextStyle={Gstyles.txt_13_Gray_100}
        inputSearchStyle={Gstyles.txt_13_Gray_100}
        autoScroll={true}
        flatListProps={{
          showsVerticalScrollIndicator: true,
          persistentScrollbar: true,
        }}
        containerStyle={[
          Gstyles.dropdownContent,
          Platform.OS == 'android' && {
            marginTop: verticalScale(space_8),
          },
        ]}
        search={false}
        searchPlaceholder="Search"
      />
    </View>
  );
});
const ButtonAdd = memo(
  ({ nameS, maxtextArea, register, formState }: ButtonAddProps) => {
    return (
      <View style={[styles.input]}>
        <CustomInput
          {...register(nameS)}
          {...{ formState }}
          keyboardType={'default'}
          textArea={maxtextArea}
        />
      </View>
    );
  },
);
const AddItem = memo(
  ({
    register,
    formState,
    setGroup,
    group,
    setExerciseType,
    exerciseT,
  }: AddItemProps) => {
    return (
      <View style={styles.addContainer}>
        <Text style={Gstyles.txt_16_Gray_300}>Name</Text>
        <ButtonAdd
          nameS={'name'}
          maxtextArea={false}
          register={register}
          formState={formState}
        />
        <Text style={Gstyles.txt_16_Gray_300}>Description</Text>
        <ButtonAdd
          nameS={'description'}
          maxtextArea={true}
          register={register}
          formState={formState}
        />
        <View style={{ marginTop: verticalScale(space_44) }}>
          <Text style={Gstyles.txt_16_Gray_300}>Muscle group </Text>
          <DropdownAdd
            onChange={setGroup}
            data={groupMasocycle}
            firstValue={
              group === ''
                ? groupMasocycle[0]
                : groupMasocycle.find(p => p.label === group)
            }
          />

          <Text style={Gstyles.txt_16_Gray_300}>Exercise type</Text>
          <DropdownAdd
            onChange={setExerciseType}
            data={exerciseTypeDropdown}
            firstValue={
              exerciseT === ''
                ? exerciseTypeDropdown[0]
                : exerciseTypeDropdown.find(p => p.label == exerciseT)
            }
          />
        </View>
      </View>
    );
  },
);
const CreateExercise: React.FC<{ route }> = memo(({ route }) => {
  const { exerciseGroup, exerciseTypee } = route.params;
  const dispatch = useDispatch();
  const netInfo = useNetInfo();
  const [group, setGroup] = useState(exerciseGroup);
  const { userId } = useSelector((state: RootState) => state.user.value);
  const [exerciseT, setExerciseType] = useState(
    exerciseTypee === '' ? exerciseTypeDropdown[0].label : exerciseTypee,
  );
  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const { handleSubmit, register, formState, getValues } = methods;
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

  const addEx = useCallback(() => {
    if (!checkNetwork()) return;
    const nameEx = capitalizeExerciseName(getValues('name'));

    let newItem = {
      id: uuid.v4().toString(),
      name: nameEx,
      description: getValues('description'),
      equipmentId:
        exerciseType.find(p => p.lable === exerciseT)?.equipmentId ??
        exerciseType[0].equipmentId,
      group: group,
      bodyweight:
        exerciseType.find(p => p.lable === exerciseT)?.value ??
        exerciseType[0].value,
      userId: userId,
    };
    dispatch(addUserCustomExercise(newItem));
    dispatch(
      setAlertMsg({
        aType: 'success',
        txtResultSave: 'Registration was done successfully!',
      }),
    );
    goBack();
  }, [dispatch, exerciseT, getValues, group, userId, checkNetwork]);

  return (
    <ImageBackground>
      <HeaderComponent isBack={true} namePage={'exercises'} sideBar={true} />
      <FormProvider {...methods}>
        <View style={[styles.view]}>
          <AddItem
            register={register}
            formState={formState}
            setGroup={setGroup}
            group={group}
            setExerciseType={setExerciseType}
            exerciseT={exerciseT}
          />
        </View>
        <View style={[styles.cancelSave, { bottom: verticalScale(space_40) }]}>
          <CustomButton
            type={'medium-tertiary'}
            text={'cancel'}
            onPress={() => goBack()}
          />
          <CustomButton
            type={'medium-primary'}
            text="Save"
            onPress={handleSubmit(addEx)}
          />
        </View>
      </FormProvider>
    </ImageBackground>
  );
});
export default React.memo(CreateExercise);
const styles = StyleSheet.create({
  view: { width: '100%', flex: 1 },
  addContainer: {
    paddingHorizontal: scale(space_20),
    marginTop: verticalScale(110),
  },
  cancelSave: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: verticalScale(heightSize + space_36),
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  input: {
    height: verticalScale(space_44),
    width: '100%',
    marginTop: verticalScale(space_8),
    marginBottom: verticalScale(space_32),
  },
  dropdown: {
    ...Gstyles.dropdown,
    borderColor: Colors.Gray_100,
    borderWidth: 1,
  },
});
