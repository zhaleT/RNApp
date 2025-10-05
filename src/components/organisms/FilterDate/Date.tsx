import {StyleSheet, View} from 'react-native';
import React, {memo, useState} from 'react';
// import {Picker} from 'react-native-wheel-pick';
import WheelPicker from '@quidone/react-native-wheel-picker';
import {CustomButton} from '~/components';
import {Colors} from '~/style';
import {verticalScale} from '~/utils/styles';
import {space_20, monthNames} from '~/constants';
import moment from 'moment';

interface Props {
  date: any;
  submite: any;
  cancel: any;
}

const Dates: React.FC<Props> = memo(
  ({date, submite, cancel}: Props) => {
    const currentMonth = moment().format('MMMM');
    const currentYear = moment().format('YYYY');
    const [month, setMonth] = useState(
      date
        ? monthNames.find(p => p.value.includes(date.split(' ')[0]))?.value
        : currentMonth,
    );
    const [year, setYear] = useState(date ? date.split(' ')[1] : currentYear);
    let years = [{value: currentYear, label: currentYear}];
    let startYear = new Date().getFullYear() - 2;
    while (startYear < Number(currentYear)) {
      years.push({
        value: (startYear++).toString(),
        label: (startYear++).toString(),
      });
    }
    return (
      <View style={styles.viewTime}>
        <View style={styles.main}>
          <WheelPicker
            data={monthNames}
            value={month}
            onValueChanged={({item: {value}}) => setMonth(value)}
            style={styles.monthPicker}
            itemTextStyle={{
              fontSize: 18,
            }}
            enableScrollByTapOnItem={true}
          />
          <WheelPicker
            data={years.reverse()}
            value={year}
            onValueChanged={({item: {value}}) => setYear(value)}
            style={styles.monthPicker}
            itemTextStyle={{
              fontSize: 18,
            }}
            enableScrollByTapOnItem={true}
          />
        </View>
        <View style={styles.viewBtnTime}>
          <CustomButton
            styleContainer={[styles.center]}
            type="small-tertiary"
            text={'Cancel'}
            onPress={() => {
              cancel();
            }}
          />
          <CustomButton
            styleContainer={[styles.center]}
            type="small-primary"
            text={'Ok'}
            onPress={() => {
              submite(`${month?.slice(0, 3)} ${year}`);
            }}
          />
        </View>
      </View>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.date === nextProps.date
      ? true
      : false && prevProps.submite === nextProps.submite
      ? true
      : false && prevProps.cancel === nextProps.cancel
      ? true
      : false;
  },
);
export default Dates;
const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewTime: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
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
  monthPicker: {
    backgroundColor: Colors.WHITE,
    width: '40%',
  },
});
