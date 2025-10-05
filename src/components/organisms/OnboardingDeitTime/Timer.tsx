import {StyleSheet, Text, View} from 'react-native';
import React, {useReducer} from 'react';
import WheelPicker from '@quidone/react-native-wheel-picker';
import {CustomButton} from '~/components';
import {Colors} from '~/style';
import {verticalScale} from '~/utils/styles';
import {space_20, space_8} from '~/constants';

interface Props {
  time: any;
  submite: any;
  cancel: any;
  color?: string;
  isNotife?: boolean | false;
}
export default function Timer(props: Props) {
  const [Event, updateEvent] = useReducer(
    (
      prev: {
        timeH: string;
        timeM: string;
        timeType: string;
      },
      next: {
        timeH?: string;
        timeM?: string;
        timeType?: string;
      },
    ) => {
      return {...prev, ...next};
    },
    {
      timeH: props.time?.toString().split(' ')[0].split(':')[0],
      timeM: props.time?.toString().split(' ')[0].split(':')[1],
      timeType: props.time?.toString().split(' ')[1],
    },
  );
  const [hours, minutes]: [
    Array<{value: string; label: string}>,
    Array<{value: string; label: string}>,
  ] = [[], []];

  for (let i = props.isNotife ? 1 : 0; i < 12; i += 1) {
    if (i.toString().length === 1) {
      hours.push({
        value: i.toString().padStart(2, '0'),
        label: i.toString().padStart(2, '0'),
      });
    } else {
      hours.push({value: i.toString(), label: i.toString()});
    }
  }

  for (let i = 0; i <= 59; i += 1) {
    if (i.toString().length === 1) {
      minutes.push({
        value: i.toString().padStart(2, '0'),
        label: i.toString().padStart(2, '0'),
      });
    } else {
      minutes.push({value: i.toString(), label: i.toString()});
    }
  }

  return (
    <View style={styles.viewTime}>
      <View style={styles.main}>
        <View style={styles.viewPicker}>
          <WheelPicker
            data={hours}
            value={Event.timeH}
            onValueChanged={({item: {value}}) =>
              updateEvent({
                timeH: value,
              })
            }
            style={{
              backgroundColor: props.color ? props.color : Colors.GRAY_1000,
              width: '30%',
            }}
            itemTextStyle={{
              fontSize: 18,
            }}
            enableScrollByTapOnItem={true}
          />
        </View>
        <View style={styles.viewTxtTime}>
          <Text style={styles.txt}>:</Text>
        </View>
        <View style={styles.viewPicker}>
          <WheelPicker
            data={minutes}
            value={Event.timeM}
            onValueChanged={({item: {value}}) =>
              updateEvent({
                timeM: value,
              })
            }
            style={{
              backgroundColor: props.color ? props.color : Colors.GRAY_1000,
              width: '30%',
            }}
            itemTextStyle={{
              fontSize: 20,
            }}
            enableScrollByTapOnItem={true}
          />
        </View>
        <View style={styles.viewPicker}>
          <WheelPicker
            data={[
              {value: 'AM', label: 'AM'},
              {value: 'PM', label: 'PM'},
            ]}
            value={Event.timeType}
            onValueChanged={({item: {value}}) =>
              updateEvent({
                timeType: value,
              })
            }
            style={{
              backgroundColor: props.color ? props.color : Colors.GRAY_1000,
              width: '30%',
            }}
            itemTextStyle={{
              fontSize: 20,
            }}
            enableScrollByTapOnItem={true}
          />
        </View>
      </View>
      <View style={styles.viewBtnTime}>
        <CustomButton
          styleContainer={[styles.center]}
          type="small-tertiary"
          text={'Cancel'}
          onPress={() => {
            props.cancel();
          }}
          width={140}
        />
        <CustomButton
          styleContainer={[styles.center]}
          type="small-primary"
          text={'Ok'}
          onPress={() => {
            const time =
              (Event.timeH ? Event.timeH : props.isNotife ? '01' : '00') +
              ':' +
              (Event.timeM ? Event.timeM : props.isNotife ? '01' : '00') +
              ' ' +
              (Event.timeType ? Event.timeType : 'AM');

            props.submite(time);
          }}
          width={140}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  txt: {
    fontSize: 25,
    textAlign: 'center',
  },
  viewTime: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewTxtTime: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  viewBtnTime: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: verticalScale(space_20),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewPicker: {
    width: '20%',
    marginHorizontal: verticalScale(space_8),
  },
});
