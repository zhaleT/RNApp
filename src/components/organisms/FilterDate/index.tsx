import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo, useCallback, useReducer} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import Date from './Date';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_20, monthNames} from '~/constants';
import {FilterDateProps} from '~/types/progressPic';

const FilterDate: React.FC<FilterDateProps> = memo(
  ({submite, item, setError}: FilterDateProps) => {
    const [Event, updateEvent] = useReducer(
      (
        prev: {
          showDateStart: boolean;
          showDateEnd: boolean;
          dateStart: string;
          dateEnd: string;
        },
        next: {
          showDateStart?: boolean;
          showDateEnd?: boolean;
          dateStart?: string;
          dateEnd?: string;
        },
      ) => {
        return {...prev, ...next};
      },
      {
        showDateStart: false,
        showDateEnd: false,
        dateStart: item?.dateStart ?? '',
        dateEnd: item?.dateEnd ?? '',
      },
    );
    const validDate = useCallback(
      (dateStart: string, dateEnd: string) => {
        if (dateStart === '' || dateEnd === '') {
          setError(false);
          return true;
        }
        const yearSatrt = dateStart.split(' ')[1];
        const yearEnd = dateEnd.split(' ')[1];
        const monthSatrt = monthNames.findIndex(p =>
          p.includes(dateStart.split(' ')[0]),
        );
        const monthEnd = monthNames.findIndex(p =>
          p.includes(dateEnd.split(' ')[0]),
        );
        if (
          yearEnd < yearSatrt ||
          (yearEnd > yearSatrt && monthEnd < monthSatrt)
        ) {
          setError(true);
          return false;
        }
        setError(false);
        return true;
      },
      [setError],
    );
    return (
      <View style={styles.viewDate}>
        <View style={styles.main}>
          <View style={styles.container1}>
            <TouchableOpacity
              onPress={() => {
                updateEvent({
                  showDateStart: true,
                  showDateEnd: false,
                });
              }}>
              <Text style={[Gstyles.txt_16_Green_300, styles.txt2]}>
                {Event.dateStart == '' ? 'Start Date' : Event.dateStart}
              </Text>
            </TouchableOpacity>
            <Text style={[Gstyles.txt_16_bold_Green_100, styles.txt1]}>to</Text>
            <TouchableOpacity
              onPress={() => {
                updateEvent({
                  showDateEnd: true,
                  showDateStart: false,
                });
              }}>
              <Text style={[Gstyles.txt_16_Green_300, styles.txt2]}>
                {Event.dateEnd == '' ? 'End Date' : Event.dateEnd}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        {Event.showDateStart && (
          <Date
            date={Event.dateStart}
            submite={(value: string) => {
              let allowChange = validDate(value, Event.dateEnd);
              if (allowChange) {
                updateEvent({
                  showDateStart: false,
                  dateStart: value,
                });
                submite(value, Event.dateEnd);
              }
            }}
            cancel={() => {
              updateEvent({
                showDateStart: false,
                dateStart: item?.dateStart ? item?.dateStart : 'Start Date',
              });
            }}
          />
        )}
        {Event.showDateEnd && (
          <Date
            date={Event.dateEnd}
            submite={(value: string) => {
              let allowChange = validDate(Event.dateStart, value);
              if (allowChange) {
                updateEvent({
                  showDateEnd: false,
                  dateEnd: value,
                });
                submite(Event.dateStart, value);
              }
            }}
            cancel={() => {
              updateEvent({
                showDateEnd: false,
                dateEnd: item?.dateEnd ? item?.dateEnd : 'End Date',
              });
            }}
          />
        )}
      </View>
    );
  },
  (prev, next) => {
    return prev.item === next.item &&
      prev.submite === next.submite &&
      prev.setError === next.setError
      ? true
      : false;
  },
);
export default FilterDate;
const styles = StyleSheet.create({
  container1: {
    flexDirection: 'row',
    marginTop: verticalScale(space_12),
  },
  viewDate: {
    width: scale(345),
    backgroundColor: Colors.WHITE,
    marginHorizontal: scale(space_20),
    paddingHorizontal: scale(space_20),
    alignItems: 'center',
  },
  main: {alignItems: 'flex-start', width: '100%'},
  txt1: {
    paddingHorizontal: scale(space_12),
  },
  txt2: {
    textDecorationLine: 'underline',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    alignItems: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
});
