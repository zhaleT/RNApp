import {StyleSheet, Text, View} from 'react-native';
import React, {memo, useMemo, useState} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {
  space_12,
  space_16,
  space_20,
  space_4,
  space_40,
  space_8,
} from '~/constants';
import {ModalMain, CustomButton, FilterDate} from '~/components';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {TouchableOpacity} from 'react-native';
import {FilterProgressPicProps} from '~/types/progressPic';

const FilterProgressPic: React.FC<FilterProgressPicProps> = memo(
  ({
    show,
    close,
    apply,
    dateStart,
    dateEnd,
    goal,
    clearItems,
  }: FilterProgressPicProps) => {
    const [date, setDate] = useState({
      dateStart: dateStart,
      dateEnd: dateEnd,
    });
    const [typeGoal, setTypeGoal] = useState<number[]>(goal);
    const [error, setError] = useState(false);

    const clear = React.useCallback(() => {
      setDate({
        dateStart: '',
        dateEnd: '',
      });
      setTypeGoal([]);
      close();
    }, [close]);
    const checkDisabled = useMemo(() => {
      return date.dateStart === '' && date.dateEnd === '' && typeGoal == null;
    }, [date.dateEnd, date.dateStart, typeGoal]);
    return (
      <ModalMain show={show}>
        <View style={[styles.modalContainer]}>
          <View style={styles.header}>
            <Text style={Gstyles.headerGray_100}>Date</Text>
            {error && (
              <Text style={[Gstyles.txt_11_Red, styles.txtError]}>
                End time cannot be before the start end. Please adjust the dates
                and try again.
              </Text>
            )}
          </View>
          <View style={styles.viewDate}>
            <FilterDate
              submite={(valS: string, valE: string) => {
                setDate({
                  dateStart: valS,
                  dateEnd: valE,
                });
              }}
              item={date}
              setError={setError}
            />
          </View>
          <View style={styles.header}>
            <Text style={Gstyles.headerGray_100}>Goal</Text>
          </View>
          <View style={[Gstyles.flexDirectionRow, styles.header]}>
            {['Fat Loss', 'Maintenance', 'Muscle Gain']?.map((item, index) => {
              return (
                <TouchableOpacity
                  key={Math.random() + ''}
                  style={[
                    styles.viewItem,
                    typeGoal.includes(index)
                      ? {backgroundColor: Colors.BLUE_200}
                      : {},
                  ]}
                  onPress={() => {
                    typeGoal.includes(index)
                      ? setTypeGoal(typeGoal.filter(p => p != index))
                      : setTypeGoal([...typeGoal, index]);
                  }}>
                  <Text
                    style={[
                      Gstyles.txt_13_400_Gray_100,
                      typeGoal.includes(index) ? {color: Colors.WHITE} : {},
                    ]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.viewBtn}>
            <CustomButton
              type={'medium-tertiary'}
              text={'Clear'}
              onPress={() => {
                clearItems();
                clear();
              }}
              textStyle={{color: Colors.RED_500}}
            />
            <CustomButton
              type={checkDisabled ? 'small-disabled' : 'medium-primary'}
              text="Apply"
              onPress={() => !checkDisabled && apply(date, typeGoal)}
              disabled={checkDisabled}
            />
          </View>
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) => {
    return prevProps.show === nextProps.show &&
      prevProps.dateStart === nextProps.dateStart &&
      prevProps.dateEnd === nextProps.dateEnd &&
      prevProps.apply === nextProps.apply &&
      prevProps.clearItems === nextProps.clearItems &&
      prevProps.close === nextProps.close &&
      prevProps.goal === nextProps.goal
      ? true
      : false;
  },
);

export default FilterProgressPic;

const styles = StyleSheet.create({
  modalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  viewDate: {
    flexDirection: 'column',
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  picker: {backgroundColor: Colors.WHITE, width: '100%'},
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
  header: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: verticalScale(space_12),
    flexDirection: 'row',
  },
  viewItem: {
    borderRadius: 5,
    paddingHorizontal: scale(space_12),
    backgroundColor: Colors.GRAY_900,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    marginBottom: verticalScale(space_16),
    height: verticalScale(space_40),
    marginHorizontal: scale(space_4),
    borderColor: Colors.BLUE_100,
    borderWidth: 0.5,
  },
  viewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: verticalScale(space_8),
  },
  txtError: {
    marginLeft: scale(space_8),
    width: '80%',
    textAlign: 'justify',
  },
});
