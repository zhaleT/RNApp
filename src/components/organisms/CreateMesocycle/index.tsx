import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo, useCallback, useMemo, useState} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {CustomButton, CustomInput, ModalMain} from '~/components';
import {FormProvider, useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import {RadioBtnActiveSvg, RadioBtnSvg} from '~/assets/icons';
import {emphasisItems, space_20, space_32, space_8} from '~/constants';
import {Dropdown} from 'react-native-element-dropdown';

interface Props {
  show: boolean;
  save: (nameMesocycle: string, selectedWeek: string, emphasis: string) => void;
  close: () => void;
  plan: number;
  isSaveMesocycles: boolean;
}
const schema = yup.object().shape({
  nameW: yup.string().required('This field is required'),
});
const CreateMesocycle: React.FC<Props> = memo(
  ({show, save, close, plan, isSaveMesocycles}: Props) => {
    const [selectedWeek, setSelectedWeek] = useState('');
    const [nameMesocycle, setNameMesocycle] = useState('');
    const [emphasis, setEmphasis] = useState(emphasisItems[0].value);
    const methods = useForm({
      resolver: yupResolver(schema),
      mode: 'onChange',
    });
    const {register, formState} = methods;

    const RadioButtonItem = useCallback(
      ({textTitle}: {textTitle: string}) => {
        return (
          <TouchableOpacity
            style={[styles.goalButtons]}
            onPress={() => {
              setSelectedWeek(textTitle);
            }}>
            <View style={styles.goalContainer}>
              {selectedWeek == textTitle ? (
                <RadioBtnActiveSvg />
              ) : (
                <RadioBtnSvg />
              )}
              <Text style={[Gstyles.txt_14_Gray_100, styles.goalButtonsText]}>
                {selectedWeek == textTitle
                  ? textTitle.slice(0, 3)
                  : textTitle + ''}
              </Text>
            </View>
          </TouchableOpacity>
        );
      },
      [selectedWeek],
    );
    const checkDisabled = useMemo(() => {
      if (
        nameMesocycle === '' ||
        !nameMesocycle ||
        selectedWeek === '' ||
        isSaveMesocycles
      ) {
        return true;
      }
      return false;
    }, [nameMesocycle, selectedWeek, isSaveMesocycles]);

    return (
      <ModalMain show={show} backgroundClick={close}>
        <View style={[styles.mainContainer]}>
          <FormProvider {...methods}>
            <View style={styles.viewName}>
              <Text style={[Gstyles.txt_16_bold_Gray_100, styles.text]}>
                Mesocycle Name
              </Text>
              <CustomInput
                {...register('nameC')}
                placeholder2="Enter a  name for this mesocycle..."
                placeholder="Name"
                {...{formState}}
                onChangeTxt={val => {
                  setNameMesocycle(val);
                }}
              />
            </View>
            <View
              style={{
                width: '100%',
              }}>
              <Text style={[Gstyles.txt_16_bold_Gray_100, styles.text]}>
                How many weeks will you train including deload?
              </Text>
            </View>
            <View style={styles.viewRadio}>
              {RadioButtonItem({
                textTitle: '4',
              })}
              {RadioButtonItem({
                textTitle: '5',
              })}
              {RadioButtonItem({
                textTitle: '6',
              })}
              {RadioButtonItem({
                textTitle: '7',
              })}
              {RadioButtonItem({
                textTitle: '8',
              })}
            </View>
            {plan === 1 && (
              <>
                <Text
                  style={[styles.txtHeaderDrop, Gstyles.txt_16_bold_Gray_100]}>
                  Emphasis
                </Text>
                <View style={[styles.viewDropdown]}>
                  <Dropdown
                    onChange={val => {
                      setEmphasis(val.value);
                    }}
                    data={emphasisItems}
                    placeholder="Nothing yet..."
                    placeholderStyle={Gstyles.txt_13_Gray_400}
                    labelField="label"
                    valueField="value"
                    value={emphasis}
                    style={Gstyles.dropdown}
                    itemTextStyle={Gstyles.txt_13_Gray_200}
                    selectedTextStyle={Gstyles.txt_13_Gray_200}
                    inputSearchStyle={Gstyles.txt_13_Gray_200}
                    autoScroll={true}
                    flatListProps={{
                      showsVerticalScrollIndicator: true,
                      persistentScrollbar: true,
                    }}
                    containerStyle={[Gstyles.dropdownContent]}
                  />
                </View>
              </>
            )}

            <View style={styles.viewBtn}>
              <CustomButton
                type={'small-tertiary'}
                text="Cancel"
                onPress={close}
              />
              <CustomButton
                type={checkDisabled ? 'small-disabled' : 'small-primary'}
                text="Create"
                onPress={() =>
                  !checkDisabled && save(nameMesocycle, selectedWeek, emphasis)
                }
                disabled={checkDisabled}
              />
            </View>
          </FormProvider>
        </View>
      </ModalMain>
    );
  },
  (props, nextProps) => {
    return (
      props.show === nextProps.show &&
      props.plan === nextProps.plan &&
      props.close === nextProps.close &&
      props.save === nextProps.save &&
      props.isSaveMesocycles === nextProps.isSaveMesocycles
    );
  },
);
export default memo(CreateMesocycle);

const styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  viewName: {height: verticalScale(100), width: '100%'},
  text: {
    marginBottom: verticalScale(space_8),
  },
  goalButtons: {
    paddingRight: scale(space_32),
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalButtonsText: {
    fontWeight: '600',
    paddingLeft: scale(space_8),
  },
  viewRadio: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: verticalScale(space_20),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    width: '100%',
  },
  viewDropdown: {
    width: '100%',
    marginVertical: verticalScale(space_8),
  },
  txtHeaderDrop: {
    width: '100%',
    textAlign: 'justify',
  },
});
