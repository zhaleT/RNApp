import React, { memo, useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import uuid from 'react-native-uuid';
import { Colors } from '~/style';
import { scale, verticalScale } from '~/utils/styles';
import { FormProvider, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  CustomButton,
  CustomInput,
  ModalContainer,
  PlusFab,
} from '~/components';
import {
  RegexDigit,
  RegexDigitT,
  heightSize,
  space_20,
  space_32,
  space_36,
  space_44,
  space_8,
} from '~/constants';
import { useDispatch, useSelector } from 'react-redux';
import { useNetInfo } from '@react-native-community/netinfo';
import { insert as addCuserCustomFood } from '~/store/userCustomFood/userCustomFoodSlice';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { Gstyles } from '~/style/Gstyles';
import { RootState } from '~/store';
import { syncManager } from '~/middleware/syncMiddleware';

const ButtonAdd = memo(
  ({
    nameS,
    title,
    register,
    formState,
    handleInput,
  }: {
    nameS: string;
    title: string;
    register: any;
    formState: any;
    handleInput: () => void;
  }) => {
    return (
      <View style={[styles.input]}>
        <CustomInput
          {...register(nameS)}
          placeholder2={title}
          placeholder={title}
          {...{ formState }}
          keyboardType={nameS === 'name' ? 'default' : 'decimal-pad'}
          backgroundColor={Colors.WHITE}
          onSubmitEditing={() => handleInput()}
        />
      </View>
    );
  },
);
const schema = yup.object().shape({
  name: yup.string().required(),
  size: yup.string().matches(RegexDigit, RegexDigitT),
  fat: yup.string().matches(RegexDigit, RegexDigitT).required(),
  fiber: yup.string().matches(RegexDigit, RegexDigitT).required(),
  carb: yup.string().matches(RegexDigit, RegexDigitT).required(),
  protein: yup.string().matches(RegexDigit, RegexDigitT).required(),
});
interface Props {
  addCustomClick: (value: boolean) => void;
  customItem: any;
  addCustom: boolean;
}
interface FoodItem {
  brand_name: string;
  carb: number;
  carb_grams: number;
  category: number;
  fat: number;
  fat_grams: number;
  id: number;
  idMeal: string;
  images: string;
  isActive: boolean;
  isFav: boolean;
  item_id: number;
  item_name: string;
  protein: number;
  protein_grams: number;
  sculp_foods: number;
  servingS: number;
}
const CustomDiet: React.FC<Props> = memo(props => {
  const dispatch = useDispatch();
  const netInfo = useNetInfo();
  const { userId } = useSelector((state: RootState) => state?.user?.value);

  const [errorPortion, setErrorPortion] = useState(false);
  const [errorCom, setErrorCom] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const { handleSubmit, register, formState, setValue, getValues } = methods;
  useEffect(() => {
    if (props.customItem) {
      setValue('name', props.customItem?.item_name || '');
      setValue('size', props.customItem?.size || '');
      setValue('fat', props.customItem?.fat || '');
      setValue('carb', props.customItem?.carb || '');
      setValue('protein', props.customItem?.protein || '');
      setValue('fiber', props.customItem?.fiber || '');
    } else {
      setValue('name', '');
      setValue('size', '');
      setValue('fat', '');
      setValue('carb', '');
      setValue('protein', '');
      setValue('fiber', '');
    }
  }, [props.customItem, setValue]);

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

  const addDiet = useCallback(
    async formData => {
      if (!checkNetwork()) return;
      setBtnLoading(true);
      const totalPortion =
        parseInt(formData?.fat, 10) +
        parseInt(formData?.carb, 10) +
        parseInt(formData?.protein, 10);
      if (parseInt(formData?.size, 10) < totalPortion) {
        setErrorPortion(true);
        setBtnLoading(false);
        return;
      }
      if (parseInt(formData?.fiber, 10) > parseInt(formData?.carb, 10)) {
        setErrorCom(true);
      } else {
        let customFood = {
          item_name: formData?.name,
          item_id: props.customItem?.item_id
            ? props.customItem?.item_id
            : uuid.v4(),
          fat: formData?.fat,
          carb: formData?.carb,
          protein: formData?.protein,
          fiber: formData?.fiber,
          images: 'cat0',
          protein_grams: formData?.size,
          carb_grams: formData?.size,
          fat_grams: formData?.size,
          category: 0,
          isSaveDB: false,
        };
        dispatch(addCuserCustomFood(customFood));
        dispatch(
          setAlertMsg({
            aType: 'success',
            txtResultSave: 'Successfully Saved.',
          }),
        );
        props.addCustomClick(false);
      }
      setBtnLoading(false);
      return;
    },
    [dispatch, props],
  );
  const handleInput = useCallback(() => {
    let sizeV = parseInt(getValues()?.size, 10) || 0;

    let newsizet = Number(Math.round(sizeV / 10).toFixed(0));
    newsizet = newsizet * 10;
    if (sizeV % 10 > 5) {
    } else if (sizeV % 10 < 5) {
      newsizet = newsizet + 5;
    } else if (sizeV % 10 === 5) {
      newsizet = newsizet - 5;
    }
    if (newsizet !== sizeV) {
      setValue('size', newsizet + '');
    }
  }, [getValues, setValue]);

  const AddItem = React.useMemo(() => {
    return (
      <View style={styles.addContainer}>
        <View>
          <Text style={Gstyles.txt_16_Gray_300}>Info</Text>
          <ButtonAdd
            nameS={'name'}
            title={'Name'}
            register={register}
            formState={formState}
            handleInput={handleInput}
          />
        </View>

        <Text style={Gstyles.txt_16_Gray_300}>Serving Size</Text>
        <ButtonAdd
          nameS={'size'}
          title={'Size (g)'}
          register={register}
          formState={formState}
          handleInput={handleInput}
        />
        <Text style={Gstyles.txt_16_Gray_300}>Nutrition (gram)</Text>
        <View style={styles.fillgram}>
          <View style={{ width: '48%' }}>
            <ButtonAdd
              nameS={'fat'}
              title={'Fat (g)'}
              register={register}
              formState={formState}
              handleInput={handleInput}
            />
            <ButtonAdd
              nameS={'carb'}
              title={'Carb (g)'}
              register={register}
              formState={formState}
              handleInput={handleInput}
            />
          </View>
          <View style={{ width: '4%' }}></View>
          <View style={{ width: '48%' }}>
            <ButtonAdd
              nameS={'fiber'}
              title={'Fiber (g)'}
              register={register}
              formState={formState}
              handleInput={handleInput}
            />
            <ButtonAdd
              nameS={'protein'}
              title={'protein (g)'}
              register={register}
              formState={formState}
              handleInput={handleInput}
            />
          </View>
        </View>
      </View>
    );
  }, [formState, handleInput, register]);
  return (
    <View style={{ flex: 1, zIndex: 99 }}>
      <FormProvider {...methods}>
        {errorCom && (
          <ModalContainer
            isVisible={errorCom}
            onPressOk={() => setErrorCom(false)}
            onClose={() => setErrorCom(false)}
            header={'Error'}
            notExistClose={true}
            subTitle={`There's a problem with your custom food, please fix it before saving:
Fiber cannot be greater than carbs. If your food label provides carbs minus fiber as the carb value you can either not enter fiber or add the fiber back to the label caro value to get total carbs.`}
            okTxt={'ok'}
            danger={true}
          />
        )}
        {errorPortion && (
          <ModalContainer
            isVisible={errorPortion}
            onPressOk={() => setErrorPortion(false)}
            onClose={() => setErrorPortion(false)}
            header={'Error'}
            notExistClose={true}
            subTitle={`There is a problem with your custom food, please fix it before saving:
The weight of fat+carbs+protein is greater than the weight of a serving.`}
            okTxt={'ok'}
            danger={true}
          />
        )}

        {props.addCustom ? (
          <>
            {AddItem}
            {/* {!isKeyboardVisible && ( */}
            <View
              style={[styles.cancelSave, { bottom: verticalScale(space_20) }]}
            >
              <CustomButton
                type={'medium-secondary'}
                text={'cancel'}
                onPress={() => props.addCustomClick(false)}
              />
              <View style={{ width: scale(20) }}></View>
              <CustomButton
                type={'medium-primary'}
                text="Save"
                onPress={handleSubmit(addDiet)}
                loading={btnLoading}
              />
            </View>
            {/* )} */}
          </>
        ) : (
          <View style={styles.cancelSave}>
            <PlusFab
              onPress={() => {
                props.addCustomClick(true);
              }}
            />
          </View>
        )}
      </FormProvider>
    </View>
  );
});
export default CustomDiet;
const styles = StyleSheet.create({
  addContainer: {
    paddingHorizontal: scale(space_20),
    position: 'absolute',
    top: 100,
  },
  cancelSave: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: verticalScale(heightSize + space_36),
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fillgram: {
    flexDirection: 'row',
    paddingHorizontal: scale(space_20),
  },
  input: {
    height: verticalScale(space_44),
    width: '100%',
    marginTop: verticalScale(space_8),
    marginBottom: verticalScale(space_32),
  },
});
