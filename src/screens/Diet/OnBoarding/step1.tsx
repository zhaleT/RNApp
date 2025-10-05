import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, {memo} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {RadioBtnActiveSvg, RadioBtnSvg} from '~/assets/icons';
import {
  CustomButton,
  ModalContainer,
  HeaderComponent,
  ScrollViewBlur,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import FastImage from 'react-native-fast-image';
import {
  space_8,
  space_4,
  space_20,
  space_16,
  space_32,
  space_40,
  space_68,
  bodyFatData,
} from '~/constants';
import {goBack, navigate} from '~/navigation/Methods';
import WheelPicker from '@quidone/react-native-wheel-picker';
import {RemoveSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';
import {useOnBoardingStep1} from '~/hooks/useOnBoarding';
import {CardImageProps, RadioButtonItemProps} from '~/types/onBoarding';
const RadioButtonItem = memo(
  ({textTitle, value, changeValue, persentWeight}: RadioButtonItemProps) => {
    return (
      <TouchableOpacity
        style={[styles.goalButtons]}
        onPress={() => {
          changeValue(value);
        }}>
        <View style={styles.goalContainer}>
          {persentWeight === value ? (
            <RadioBtnActiveSvg size="15" />
          ) : (
            <RadioBtnSvg size="15" />
          )}
          <Text style={[Gstyles.txt_13_Gray_100, styles.goalButtonsText]}>
            {textTitle + ''}
          </Text>
        </View>
      </TouchableOpacity>
    );
  },
);
const CardImage = memo(
  ({source, textTitle, value, changeValue, persentWeight}: CardImageProps) => {
    return (
      <TouchableOpacity
        style={styles.viewImage}
        onPress={() => {
          changeValue(value);
        }}>
        <FastImage
          style={[
            styles.imageStyle,
            persentWeight === value && {
              borderColor: Colors.GRAY_100,
              borderWidth: 1,
            },
          ]}
          resizeMode={FastImage.resizeMode.contain}
          source={source}
        />
        <RadioButtonItem
          textTitle={textTitle}
          value={value}
          changeValue={changeValue}
          persentWeight={persentWeight}
        />
      </TouchableOpacity>
    );
  },
);
const Step1: React.FC<{route: any}> = React.memo(({route}) => {
  const {
    onClick,
    itemsAge,
    Event,
    sex,
    mu,
    updateEvent,
    onSubmitEditing,
    onEndEditing,
    checkDisabled,
  } = useOnBoardingStep1();
  return (
    <ImageBackground>
      <View style={styles.mainContainer}>
        <HeaderComponent
          isBack={route?.params?.showBack === true}
          namePage={'Onboarding questions'}
          sideBar={false}
          onPressBack={() =>
            route?.params?.endDiet === true
              ? navigate('HomeStack', {
                  screen: 'HomeRoot',
                  params: {
                    screen: 'HomeScreen',
                  },
                })
              : goBack()
          }
        />
        <ScrollViewBlur
          setBlur={val =>
            updateEvent({
              setBlur: val,
            })
          }>
          <View style={styles.main}>
            <View style={styles.viewContainer}>
              <Text style={[Gstyles.txt_16_bold_Gray_100]}>Body fat</Text>
            </View>
            <View style={styles.viewContainer}>
              {bodyFatData.map((data, index) => {
                const imageData = sex === '0' ? data.male : data.female;
                return (
                  <CardImage
                    key={index}
                    source={imageData.image}
                    textTitle={imageData.text}
                    value={index}
                    changeValue={(val: number) => {
                      updateEvent({
                        persentWeight: val,
                      });
                    }}
                    persentWeight={Event.persentWeight}
                  />
                );
              })}
            </View>
            <View style={styles.viewItemsWeight}>
              <View style={[styles.view]}>
                <Text style={Gstyles.txt_16_bold_Gray_100}>
                  what’s your weight?
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    updateEvent({
                      showWeight: true,
                      showAge: false,
                    });
                  }}>
                  {Event.showWeight ? (
                    <View
                      style={{
                        justifyContent: 'flex-end',
                      }}>
                      <View
                        style={[
                          styles.viewWeight,
                          Event.errorWeight && {
                            borderBottomColor: Colors.RED_500,
                          },
                        ]}>
                        <TextInput
                          value={Event.weight}
                          autoFocus={true}
                          keyboardType="decimal-pad"
                          returnKeyType="done"
                          onChange={val => {
                            updateEvent({
                              errorWeight:
                                mu === '1'
                                  ? parseFloat(val.nativeEvent.text) < 30 ||
                                    parseFloat(val.nativeEvent.text) > 200
                                  : parseFloat(val.nativeEvent.text) < 60 ||
                                    parseFloat(val.nativeEvent.text) > 230,
                              weight: val.nativeEvent.text,
                            });
                          }}
                          style={[
                            Gstyles.txt_13_Green_100,
                            styles.txtInput,
                            styles.txtInputWeight,
                          ]}
                          onSubmitEditing={val => {
                            onSubmitEditing(val);
                          }}
                          onEndEditing={val => {
                            onEndEditing(val);
                          }}
                        />
                        <Text
                          style={[Gstyles.txt_13_Green_100, styles.txtInput]}>
                          {mu === '0' ? 'lbs' : 'kg'}
                        </Text>
                      </View>
                      <View style={styles.viewRemove}>
                        {Event.errorWeight && (
                          <View
                            style={{
                              flexDirection: 'row',
                            }}>
                            <RemoveSvg size="10" color={true} />
                            <Text style={Gstyles.txt_8_Red}>
                              {mu === '1'
                                ? 'between 30 and 200'
                                : 'between 100 and 400'}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>
                  ) : (
                    <Text style={[Gstyles.txt_16_Green_100, styles.txt]}>
                      {Event.weight !== ''
                        ? `${Number(Event.weight)}${
                            mu === '0' ? ' lbs' : ' kg'
                          }`
                        : 'Add weight'}
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
              <>
                <View style={styles.view}>
                  <Text style={Gstyles.txt_16_bold_Gray_100}>
                    what’s your Age?
                  </Text>
                  <TouchableOpacity
                    style={styles.viewAge}
                    onPress={() => {
                      updateEvent({
                        showAge: true,
                        showWeight: false,
                      });
                    }}>
                    <Text style={[Gstyles.txt_16_Green_100, styles.txt]}>
                      {Event.age ? Event.age : 'Add age'}
                    </Text>
                  </TouchableOpacity>
                </View>
                {Event.showAge && itemsAge && (
                  <View style={styles.viewDate}>
                    <View style={styles.viewPicker}>
                      <WheelPicker
                        data={itemsAge}
                        value={Event.age?.toString()}
                        onValueChanged={({item: {value}}) =>
                          updateEvent({
                            age: value,
                          })
                        }
                        style={styles.agePicker}
                        itemTextStyle={{
                          fontSize: 18,
                        }}
                        enableScrollByTapOnItem={true}
                      />
                    </View>
                    <View style={styles.viewBtnConfirm}>
                      <CustomButton
                        styleContainer={[styles.center]}
                        type="small-tertiary"
                        text={'Cancel'}
                        onPress={() => {
                          updateEvent({
                            showAge: false,
                            age: Event.ageConfirm,
                          });
                        }}
                        width={140}
                      />
                      <CustomButton
                        styleContainer={[styles.center]}
                        type="small-primary"
                        text={'Confirm'}
                        onPress={() => {
                          updateEvent({
                            showAge: false,
                            ageConfirm: Event.age,
                          });
                        }}
                        width={140}
                      />
                    </View>
                  </View>
                )}
              </>
            </View>
          </View>
        </ScrollViewBlur>
        <View style={styles.viewBtn}>
          {!Event.showWeight && (
            <CustomButton
              styleContainer={[styles.center]}
              type={checkDisabled ? 'medium-disabled' : 'medium-primary'}
              disabled={checkDisabled}
              text={'continue'}
              onPress={onClick}
            />
          )}
        </View>
        {Event.showModal && (
          <ModalContainer
            isVisible={Event.showModal}
            onPressOk={() => updateEvent({showModal: false})}
            header={'Create your diet'}
            notExistClose={true}
            subTitle={
              "To set up your diet, we'll ask some questions. Note that future changes to your diet goals will only affect your activity level and diet; your workout stays just as intense. This is to preserve muscle during fat loss and promote growth under a hypocaloric diet."
            }
            okTxt={'ok'}
            danger={false}
            justify={true}
          />
        )}
        {!Event.showModal && Event.setBlur && <BlurViewHeader />}
      </View>
    </ImageBackground>
  );
});
export default Step1;
const styles = StyleSheet.create({
  main: {
    flex: 1,
    marginTop: verticalScale(space_8),
    alignItems: 'center',
  },
  mainContainer: {
    flex: 1,
    width: '100%',
  },
  goalButtonsText: {
    paddingLeft: scale(2),
    marginBottom: verticalScale(space_4),
  },
  goalButtons: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_16),
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_4),
  },
  imageStyle: {
    height: verticalScale(88),
    width: scale(78),
    borderRadius: 10,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_40),
    right: scale(space_20),
  },
  view: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    height: verticalScale(space_40),
    alignItems: 'flex-end',
    marginBottom: verticalScale(space_4),
  },
  txt: {
    textDecorationLine: 'underline',
  },
  viewDate: {
    flexDirection: 'column',
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtnConfirm: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: verticalScale(space_20),
  },
  viewItemsWeight: {
    marginTop: verticalScale(space_32),
    width: '100%',
    alignItems: 'center',
  },
  txtInput: {
    textAlign: 'left',
  },
  viewImage: {
    height: verticalScale(116),
    width: scale(90),
    alignItems: 'center',
  },
  viewWeight: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderBottomColor: Colors.GREEN_100,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  txtInputWeight: {
    width: scale(space_68),
    borderWidth: 0,
  },
  viewRemove: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScale(space_8),
  },
  viewAge: {
    width: '20%',
    alignItems: 'flex-end',
  },
  agePicker: {
    backgroundColor: Colors.WHITE,
    width: '100%',
  },
  viewPicker: {
    width: '100%',
  },
});
