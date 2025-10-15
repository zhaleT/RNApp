// src/components/ModalCalenderMesocycle.tsx

import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { memo } from 'react';
import { Colors } from '~/style';
import { CustomButton, ModalMain } from '~/components';
import { scale, verticalScale } from '~/utils/styles';
import { CalenderSvg } from '~/assets/icons';
import {
  space_12,
  space_20,
  space_28,
  space_4,
  space_44,
  space_52,
  space_76,
  space_8,
} from '~/constants';
import { Gstyles } from '~/style/Gstyles';
import { calculationRIR } from '~/functions';
import {
  DayItemProps,
  WeekItemProps,
  HeaderCalenderProps,
  WeekControlsProps,
  RemoveWeekModalProps,
  ModalCalenderMesocycleProps,
  arePropsCalenderEqual,
} from '~/types/startWorkout';
import { useMesocycleCalender } from '~/hooks/useStartWrokout';
import { userMesocycleDayModel } from '~/store/userMesocycleDays/userMesocycleDaysSlice';

const DayItem = memo(
  ({ day, isActive, isSelected, totalWeeks, onPress }: DayItemProps) => {
    const dayLabel =
      day.day === 'Not Lable' || day.day === 'No Label'
        ? `Day ${day.indexInWeek + 1}`
        : totalWeeks > 4
        ? day.day.slice(0, 3)
        : day.day;

    return (
      <TouchableOpacity
        onPress={() => isActive && onPress()}
        style={[
          styles.viewItem,
          totalWeeks > 4
            ? {
                width: scale(
                  totalWeeks >= 8 ? 38 : totalWeeks >= 7 ? space_44 : space_52,
                ),
                height: verticalScale(space_44),
              }
            : {
                width: scale(space_76),
                height: verticalScale(space_52),
              },
          isSelected && isActive && { backgroundColor: Colors.BLUE_200 },
          !isActive && { backgroundColor: Colors.GRAY_900 },
        ]}
      >
        <Text
          style={[
            Gstyles.txt_10_bold_Gray_100,
            isSelected && isActive && { color: Colors.WHITE },
            !isActive && { color: Colors.GRAY_400 },
          ]}
        >
          {dayLabel}
        </Text>
      </TouchableOpacity>
    );
  },
  arePropsCalenderEqual.dayItem,
);

const WeekItem = memo(
  ({
    week,
    totalWeeks,
    rir,
    days,
    userMesocycleDayCurrent,
    changeUserMesocycleDay,
    isHistory,
    userMesocycleExercises,
  }: WeekItemProps) => {
    return (
      <View style={styles.content}>
        <View style={styles.itemWeek}>
          <Text style={Gstyles.txt_13_Gray_100}>
            {`${week === totalWeeks ? 'DL' : week}`}
          </Text>
          <Text
            style={[
              Gstyles.txt_11_Gray_400,
              { marginTop: verticalScale(space_4) },
            ]}
          >
            {`${rir} RIR`}
          </Text>
          {days.map((day: userMesocycleDayModel, index: any) => (
            <DayItem
              key={index}
              day={day}
              isActive={
                isHistory
                  ? userMesocycleExercises.filter(
                      p => p.userMesocycleDayId === day.id && p.endTime != null,
                    ).length > 0
                  : day.start == 1
              }
              isSelected={userMesocycleDayCurrent.id === day.id}
              totalWeeks={totalWeeks}
              onPress={() => changeUserMesocycleDay(day)}
            />
          ))}
        </View>
      </View>
    );
  },
  arePropsCalenderEqual.weekItem,
);

const Header = memo(({ userMesocycleName }: HeaderCalenderProps) => (
  <View style={styles.header}>
    <Text style={[Gstyles.txt_16_Green_100]}>{userMesocycleName}</Text>
    <CalenderSvg size="17" />
  </View>
));

const WeekControls = memo(
  ({
    onPlusWeek,
    onMinusWeek,
    showControls,
    disabledMinus,
    disabledPlus,
  }: WeekControlsProps) => (
    <View style={styles.headerWeek}>
      <Text style={Gstyles.txt_13_Gray_100}>Weeks</Text>
      {showControls && (
        <View style={styles.minusPlus}>
          <TouchableOpacity
            style={[
              styles.viewPlus,
              disabledMinus
                ? { backgroundColor: Colors.GRAY_800 }
                : { backgroundColor: Colors.GRAY_600 },
            ]}
            onPress={onMinusWeek}
            disabled={disabledMinus}
          >
            <Text
              style={[
                styles.txtIcon,
                disabledMinus
                  ? { color: Colors.GRAY_500 }
                  : { color: Colors.GRAY_100 },
              ]}
            >
              -
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.viewPlus,
              disabledPlus
                ? { backgroundColor: Colors.GRAY_800 }
                : { backgroundColor: Colors.GRAY_600 },
            ]}
            onPress={onPlusWeek}
            disabled={disabledPlus}
          >
            <Text
              style={[
                styles.txtIcon,
                disabledPlus
                  ? { color: Colors.GRAY_500 }
                  : { color: Colors.GRAY_100 },
              ]}
            >
              +
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  ),
);

const RemoveWeekModal = memo(
  ({ onCancel, onConfirm }: RemoveWeekModalProps) => (
    <View style={styles.modalContainer}>
      <Text style={[Gstyles.header_20_Green_100, styles.headerTitle]}>
        Remove week
      </Text>
      <Text style={[Gstyles.txt_16_Gray_100, styles.subTitle]}>
        If you proceed, your final accumulation week will be deleted and you
        will lose any customizations you have made.
      </Text>
      <View style={styles.btnContainer}>
        <CustomButton type="small-tertiary" text="Cancel" onPress={onCancel} />
        <View style={{ width: scale(24) }} />
        <CustomButton type="small-primary" text="OK" onPress={onConfirm} />
      </View>
    </View>
  ),
);

const ModalContent: React.FC<ModalCalenderMesocycleProps> = ({
  show,
  close,
  userMesocycle,
  userMesocycleDayCurrent,
  changeUserMesocycleDay,
  isHistory,
  userMesocycleDays = [],
  userMesocycleExercises = [],
  plusWeek,
  minusWeek,
}) => {
  const {
    handlePlusWeek,
    handleMinusWeek,
    showModalMinusWeek,
    setShowModalMinusWeek,
  } = useMesocycleCalender(userMesocycle);

  return (
    <ModalMain show={show} backgroundClick={close}>
      {!showModalMinusWeek ? (
        <View style={Gstyles.contentCard}>
          <Header userMesocycleName={userMesocycle.name} />
          <WeekControls
            onPlusWeek={() => handlePlusWeek(plusWeek)}
            onMinusWeek={() => handleMinusWeek()}
            showControls={!!plusWeek && !!minusWeek}
            disabledMinus={userMesocycle.weekReload <= 4}
            disabledPlus={userMesocycle.weekReload >= 8}
          />
          <View style={styles.week}>
            {Array.from(Array(userMesocycle.weekReload).keys()).map(
              (_, index) => (
                <WeekItem
                  key={index}
                  week={index + 1}
                  totalWeeks={userMesocycle.weekReload}
                  rir={
                    calculationRIR(userMesocycle.weekReload, index + 1) || ''
                  }
                  days={userMesocycleDays
                    .filter(
                      (day: { userMesocycleId: string; week: number }) =>
                        day.userMesocycleId === userMesocycle.id &&
                        day.week === index + 1,
                    )
                    .sort((a, b) => a.indexInWeek - b.indexInWeek)}
                  userMesocycleDayCurrent={userMesocycleDayCurrent}
                  changeUserMesocycleDay={changeUserMesocycleDay}
                  isHistory={isHistory}
                  userMesocycleExercises={userMesocycleExercises}
                />
              ),
            )}
          </View>
        </View>
      ) : (
        <RemoveWeekModal
          onCancel={() => setShowModalMinusWeek(false)}
          onConfirm={() => {
            minusWeek?.();
            setShowModalMinusWeek(false);
          }}
        />
      )}
    </ModalMain>
  );
};

const ModalCalenderMesocycle: React.FC<ModalCalenderMesocycleProps> = props => {
  return <ModalContent {...props} />;
};

export default memo(
  ModalCalenderMesocycle,
  arePropsCalenderEqual.modalCalender,
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    borderBottomColor: Colors.GRAY_400,
    borderBottomWidth: 0.7,
    paddingBottom: verticalScale(space_8),
  },
  week: {
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
    width: '85%',
  },
  viewItem: {
    borderRadius: 5,
    paddingHorizontal: scale(space_8),
    backgroundColor: Colors.GRAY_700,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    marginTop: verticalScale(space_12),
  },
  itemWeek: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  content: {
    justifyContent: 'space-between',
    marginTop: verticalScale(space_20),
    alignItems: 'center',
    width: '20%',
  },
  minusPlus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  viewPlus: {
    width: scale(space_28),
    height: verticalScale(space_20),
    borderRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(space_8),
    marginTop: verticalScale(space_4),
    backgroundColor: Colors.GRAY_800,
  },
  txtIcon: {
    color: Colors.GRAY_100,
    fontSize: 15,
  },
  modalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  headerTitle: {
    textAlign: 'center',
  },
  subTitle: {
    paddingTop: verticalScale(space_12),
    textAlign: 'justify',
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: verticalScale(space_20),
    paddingHorizontal: scale(space_20),
  },
  headerWeek: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: verticalScale(space_8),
  },
});
