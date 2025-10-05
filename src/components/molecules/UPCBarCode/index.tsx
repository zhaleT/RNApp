import React, {memo, useCallback, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {FormProvider, useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import {
  RegexDigit,
  RegexDigitT,
  heightSize,
  space_20,
  space_24,
  space_36,
  space_40,
  space_52,
} from '~/constants';
import {UPCSvg} from '~/assets/icons';
import {
  CustomInput,
  CustomButton,
  CameraScanner,
  ScrollViewBlur,
} from '~/components';
import {getUPCFromApi} from '~/services/upc';
import FoodSelection from '~/components/atoms/FoodSelection';
import {navigate} from '~/navigation/Methods';
import {Gstyles} from '~/style/Gstyles';

const schema = yup.object().shape({
  UPCNumber: yup.string().matches(RegexDigit, RegexDigitT),
});
interface Props {
  selectedMeal: any;
  showCamera: (value: boolean) => void;
  setShowMoalNotFound: (value: boolean) => void;
  setBlur: (value: boolean) => void;
}
interface upcItem {
  item_name: string;
  carb: string;
  fat: string;
  protein: string;
  fat_grams: number;
  carb_grams: number;
  protein_grams: number;
  servingS?: number;
}
interface upcCode extends upcItem {
  category: number;
}
const UPCBarCode: React.FC<Props> = memo(props => {
  const [readCode, setReadCode] = useState(false);
  const [UPCCode, setUPCCode] = useState<upcCode>();
  const [btnLoading, setBtnLoading] = useState(false);
  const [activeCamera, setActiveCamera] = useState(false);
  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });
  const {handleSubmit, register, formState} = methods;
  const AddUPCClick = async (formData: {UPCNumber?: string}) => {
    if (formData?.UPCNumber) {
      AddUPC(formData?.UPCNumber, false);
    }
  };
  const AddUPC = useCallback(
    async (UPCNumber: string, isCamera: boolean) => {
      try {
        const roundValue = (value: string) => {
          let newValue =
            value.indexOf('.') !== -1
              ? value.slice(0, value.indexOf('.') + 3)
              : value;
          return newValue;
        };
        setBtnLoading(true);
        getUPCFromApi(UPCNumber)
          .then(res => {
            if (typeof res !== 'boolean' && res?.item_name) {
              let getUpc: upcItem = res as upcItem;
              if (getUpc && getUpc?.item_name) {
                getUpc.carb = roundValue(getUpc?.carb + '');
                getUpc.fat = roundValue(getUpc?.fat + '');
                getUpc.protein = roundValue(getUpc?.protein + '');
                getUpc.fat_grams =
                  parseFloat((Number(getUpc?.fat) / 100).toFixed(5)) || 0;
                getUpc.carb_grams =
                  parseFloat((Number(getUpc?.carb) / 100).toFixed(5)) || 0;
                getUpc.protein_grams =
                  parseFloat((Number(getUpc?.protein) / 100).toFixed(5)) || 0;
                getUpc.servingS = getUpc?.servingS
                  ? Number(roundValue(getUpc?.servingS + ''))
                  : 100;
                setReadCode(true);
                setUPCCode({
                  ...getUpc,
                  category: 9,
                });
              } else {
                props.setShowMoalNotFound(true);
              }
              setBtnLoading(false);
              if (isCamera) {
                setActiveCamera(false);
                props.showCamera(false);
              }
            }
          })
          .catch(err => {
            console.log(err, 'err');
            setBtnLoading(false);
            if (isCamera) {
              setActiveCamera(false);
              props.showCamera(false);
            }
          });
      } catch (error) {
        console.log('error', error);
      }
    },
    [props],
  );
  const addUpcSel = () => {
    navigate('FoodRoot', {
      screen: 'FoodScreen',
      params: {
        selectedMeal: props.selectedMeal,
        items: [UPCCode],
        name: `Meal ${props.selectedMeal.index}`,
      },
    });
  };

  return (
    <>
      {activeCamera ? (
        <CameraScanner
          AddUPC={(value: string) => AddUPC(value, true)}
          closeCamera={() => {
            setActiveCamera(false);
            props.showCamera(false);
          }}
        />
      ) : (
        <View style={styles.main}>
          <FormProvider {...methods}>
            <ScrollViewBlur
              setBlur={props.setBlur}
              marginTop={10}
              paddinBottom={heightSize}>
              {readCode ? (
                <View style={styles.viewFood}>
                  <FoodSelection item={UPCCode} />
                </View>
              ) : (
                <View style={styles.viewTxt}>
                  <Text style={[Gstyles.header_20_Green_100, styles.header]}>
                    Enter UPC number
                  </Text>
                  <View style={styles.center}>
                    <UPCSvg />
                  </View>
                  <Text style={[Gstyles.txt_20_Gray_100, styles.serial]}>
                    {'2  3  6  8  2  3  7  8  4  5          1  1'}
                  </Text>

                  <Text style={[Gstyles.txt_20_Gray_300, styles.detail]}>
                    {
                      'Please enter in the numbers you see under the barcodes on YOUR food package'
                    }
                  </Text>
                  <CustomInput
                    height={50}
                    {...register('UPCNumber')}
                    placeholder2={'UPC number'}
                    placeholder={'UPC'}
                    {...{formState}}
                    keyboardType="decimal-pad"
                  />
                </View>
              )}
            </ScrollViewBlur>
          </FormProvider>
          <View
            style={[
              styles.bottomContainer,
              styles.submit,
              readCode || !activeCamera ? styles.twoBtn : {},
            ]}>
            {readCode && (
              <CustomButton
                type={'small-tertiary'}
                text={'cancel'}
                onPress={() => setReadCode(false)}
              />
            )}
            {!activeCamera && !readCode && (
              <CustomButton
                type={'small-secondary'}
                text={'Camera'}
                onPress={() => {
                  if (btnLoading) {
                    return;
                  }
                  setActiveCamera(true);
                  props.showCamera(true);
                }}
                loading={btnLoading}
              />
            )}

            <CustomButton
              type={'small-primary'}
              text={readCode ? 'Add Food' : 'Submit'}
              onPress={
                readCode
                  ? () => {
                      addUpcSel();
                    }
                  : handleSubmit(AddUPCClick)
              }
              loading={btnLoading}
            />
          </View>
        </View>
      )}
    </>
  );
});
export default UPCBarCode;
const styles = StyleSheet.create({
  header: {
    textAlign: 'center',
    paddingVertical: verticalScale(space_36),
  },
  main: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    paddingTop: verticalScale(space_20),
    flex: 1,
  },
  serial: {
    textAlign: 'center',
  },
  detail: {
    textAlign: 'left',
    paddingTop: verticalScale(space_40),
    paddingBottom: verticalScale(space_24),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  submit: {
    alignItems: 'flex-end',
    paddingHorizontal: scale(space_20),
  },
  bottomContainer: {
    position: 'absolute',
    bottom: verticalScale(space_20),
    width: '100%',
  },
  twoBtn: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  viewTxt: {
    width: '100%',
    paddingHorizontal: scale(space_20),
    marginTop: verticalScale(space_52),
  },
  viewFood: {
    justifyContent: 'flex-start',
    marginTop: verticalScale(80),
  },
});
