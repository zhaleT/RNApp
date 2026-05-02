import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useCallback, useReducer, useState } from 'react';
import { scale, verticalScale } from '~/utils/styles';
import { Colors } from '~/style';
import { RadioBtnActiveSvg, RadioBtnSvg } from '~/assets/icons';
import {
  CustomButton,
  ImageBackground,
  HeaderComponent,
  ModalWorkoutDiet,
} from '~/components';
import {
  space_4,
  space_8,
  space_20,
  space_16,
  heightSize,
  space_40,
} from '~/constants';
import { navigate } from '~/navigation/Methods';
import { useSelector, useDispatch } from 'react-redux';
import { update as updateUser } from '~/store/user/userSlice';
import { Gstyles } from '~/style/Gstyles';
import WheelPicker from '@quidone/react-native-wheel-picker';
import { setAlertMsg } from '~/store/alertToast/alertSlice';
import { syncManager } from '~/middleware/syncMiddleware';

export default function InfoUser() {
  const dispatch = useDispatch();
  const userSetting = useSelector((state: any) => state?.user?.value);
  const [showModal, setShowModal] = useState(false);
  const [Event, updateEvent] = useReducer(
    (
      prev: {
        sex: string;
        unit: string;
        heightTall: string;
        isSaveDBItem: boolean;
        showHeight: boolean;
        height: string;
      },
      next: {
        sex?: string;
        unit?: string;
        heightTall?: string;
        isSaveDBItem?: boolean;
        showHeight?: boolean;
        height?: string;
      },
    ) => {
      return { ...prev, ...next };
    },
    {
      sex: userSetting.sex != null ? userSetting.sex : '0',
      unit: userSetting.mu != null ? userSetting.mu : '0',
      heightTall: userSetting.mu === 1 ? '121' : '4’',
      isSaveDBItem: false,
      showHeight: false,
      height: userSetting.mu === 1 ? '121' : '4’',
    },
  );

  const RadioButtonItem = React.useCallback(
    ({
      sizeTitle,
      textTitle,
      value,
      goalIn,
    }: {
      sizeTitle: number;
      textTitle: string;
      value: number;
      goalIn?: number;
    }) => {
      return (
        <TouchableOpacity
          style={[styles.goalButtons]}
          onPress={() => {
            changeValue(value, goalIn);
          }}
        >
          <View style={styles.goalContainer}>
            {(goalIn == 1 ? Event.sex.toString() : Event.unit.toString()) ==
            value ? (
              <RadioBtnActiveSvg />
            ) : (
              <RadioBtnSvg />
            )}
            <Text
              style={[
                Gstyles.txt_13_Gray_100,
                goalIn == 3
                  ? {
                      fontSize: scale(sizeTitle),
                      paddingLeft: scale(space_4),
                    }
                  : { fontSize: scale(sizeTitle), paddingLeft: scale(space_8) },
              ]}
            >
              {textTitle + ''}
            </Text>
          </View>
        </TouchableOpacity>
      );
    },
    [Event.unit, Event.sex, Event.heightTall],
  );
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

  const changeValue = React.useCallback((value, goalIn) => {
    if (goalIn == 1) {
      updateEvent({ sex: value });
    } else if (goalIn == 2) {
      updateEvent({ unit: value, heightTall: value == 0 ? '4’' : '121' });
    }
  }, []);
  const onClick = React.useCallback(() => {
    if (!checkNetwork()) return;
    const sex = Event.sex;
    const mu = Event.unit;

    const heightTall =
      mu == '1'
        ? parseFloat(Event.heightTall) / 30.48
        : parseFloat(Event.heightTall.split('’').join('.'));
    dispatch(updateUser({ ...userSetting, sex, mu, heightTall }));
    updateEvent({
      isSaveDBItem: true,
    });
    setShowModal(true);
    // if (userMesocycle) {
    //   if (!userSetting.isOnboarding)
    //     navigate('DietStack', {
    //       screen: 'OnBoardingScreenStep1',
    //     });
    //   else
    //     navigate('HomeStack', {
    //       screen: 'HomeRoot',
    //       params: {
    //         screen: 'HomeScreen',
    //       },
    //     });
    // } else
    //   navigate('MesocycleStack', {
    //     screen: 'PlanMesocycleRoot',
    //     params: {
    //       screen: 'PlanMesocycleScreen',
    //     },
    //   });
  }, [Event.sex, Event.unit, Event.heightTall, dispatch, userSetting]);
  const itemsHeight =
    Event.unit == '1'
      ? Array.from({ length: 243 - 121 + 1 }, (_, i) => i + 121)
      : Array.from({ length: 8 + 1 }, (_, i) => i / 10 + 4).map(item => {
          return item.toString().indexOf('.') > 0
            ? item.toString().split('.').join('’') + '”'
            : item.toString() + '’';
        });
  let newItemsHeight: { value: string; label: string }[] = [];
  itemsHeight.forEach(item => {
    newItemsHeight.push({
      label: item.toString(),
      value: item.toString(),
    });
  });
  return (
    <ImageBackground>
      <View
        style={{
          flex: 1,
          width: '100%',
        }}
      >
        <HeaderComponent
          isBack={false}
          namePage={'Mesocycle'}
          sideBar={false}
        />
        <View style={styles.main}>
          <View style={{ width: '100%' }}>
            <Text style={[Gstyles.txt_16_bold_Gray_100, styles.titleH]}>
              what’s your gender?
            </Text>
            <View style={styles.viewContainer}>
              <RadioButtonItem
                sizeTitle={14}
                textTitle="Male"
                value={0}
                goalIn={1}
              />
              <RadioButtonItem
                sizeTitle={14}
                textTitle="Female"
                value={1}
                goalIn={1}
              />
            </View>
          </View>
          <View style={{ width: '100%', marginTop: verticalScale(space_20) }}>
            <Text style={[Gstyles.txt_16_bold_Gray_100, styles.titleH]}>
              Unit Measurement:
            </Text>
            <View style={styles.viewContainer}>
              <RadioButtonItem
                sizeTitle={14}
                textTitle="lbs/feet"
                value={0}
                goalIn={2}
              />
              <RadioButtonItem
                sizeTitle={14}
                textTitle="Kg/Cm"
                value={1}
                goalIn={2}
              />
            </View>
          </View>
          <View style={styles.view}>
            <Text style={Gstyles.txt_16_bold_Gray_100}>
              What’s your height?
            </Text>
            <TouchableOpacity
              style={styles.viewHeight}
              onPress={() => {
                updateEvent({
                  showHeight: true,
                });
              }}
            >
              <Text style={[Gstyles.txt_16_Green_100, styles.txt]}>
                {Event.height.toString() ?? Event.heightTall.toString()}
              </Text>
            </TouchableOpacity>
          </View>
          {Event.showHeight && (
            <View style={styles.viewDate}>
              <WheelPicker
                data={newItemsHeight}
                value={Event.height?.toString()}
                onValueChanged={({ item: { value } }) => {
                  updateEvent({
                    height: value,
                  });
                }}
                style={styles.heightPicker}
                itemTextStyle={{
                  fontSize: 18,
                }}
                enableScrollByTapOnItem={true}
              />
              <View style={styles.viewBtnConfirm}>
                <CustomButton
                  styleContainer={[styles.center]}
                  type="small-tertiary"
                  text={'Cancel'}
                  onPress={() => updateEvent({ showHeight: false })}
                  width={140}
                />
                <CustomButton
                  styleContainer={[styles.center]}
                  type="small-primary"
                  text={'Confirm'}
                  onPress={() =>
                    updateEvent({ showHeight: false, heightTall: Event.height })
                  }
                  width={140}
                />
              </View>
            </View>
          )}
        </View>
      </View>
      {!Event.showHeight && (
        <View style={styles.viewBtn}>
          <CustomButton
            styleContainer={[styles.center]}
            type={'medium-primary'}
            text={'continue'}
            onPress={onClick}
          />
        </View>
      )}
      {showModal && (
        <ModalWorkoutDiet
          show={showModal}
          workout={() => {
            setShowModal(false);
            navigate('MesocycleStack', {
              screen: 'PlanMesocycleRoot',
              params: {
                screen: 'PlanMesocycleScreen',
              },
            });
          }}
          workoutDiet={() => {
            setShowModal(false);
            navigate('DietStack', {
              screen: 'OnBoardingScreenStep1',
            });
          }}
        />
      )}
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  main: { flex: 1, marginTop: verticalScale(heightSize), alignItems: 'center' },
  titleH: {
    marginLeft: scale(space_16),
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
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_20),
    right: scale(space_20),
  },
  heightPicker: {
    backgroundColor: Colors.WHITE,
    width: '40%',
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
  view: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    height: verticalScale(space_40),
    alignItems: 'flex-end',
    marginBottom: verticalScale(space_4),
  },
  viewHeight: {
    width: '20%',
    alignItems: 'flex-end',
  },
  txt: {
    textDecorationLine: 'underline',
  },
});
