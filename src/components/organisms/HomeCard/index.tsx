import {StyleSheet, Text, View} from 'react-native';
import React, {memo, useMemo, useCallback} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {useSelector} from 'react-redux';
import {Gstyles} from '~/style/Gstyles';
import {CustomButton, ContainerCardMain} from '~/components';
import {space_4, space_16, space_12, space_8} from '~/constants';
import {CheckedSvg} from '~/assets/icons';
import {userMesocycleDayModel} from '~/store/userMesocycleDays/userMesocycleDaysSlice';

// Types

interface MesocycleExercise {
  id: string;
  userMesocycleDayId: string;
  group: string;
  index: number;
  isDelete: boolean;
}

interface Props {
  item: userMesocycleDayModel;
  index: number;
  previewWorkoutScreen: (item: userMesocycleDayModel, index: number) => void;
  start: userMesocycleDayModel | null;
}

// Custom Hook
const useExerciseGroups = (dayId: string) => {
  const userMesocycleExercises = useSelector<any, MesocycleExercise[]>(
    state => state.userMesocycleExercises.value,
  );

  return useMemo(() => {
    const groupExercises = userMesocycleExercises
      .filter(p => p.userMesocycleDayId === dayId && !p.isDelete)
      .sort((a, b) => a.index - b.index)
      .map(val => val.group);

    return Array.from(new Set(groupExercises));
  }, [userMesocycleExercises, dayId]);
};

// Memoized Components
const DayHeader = memo(
  ({
    indexInWeek,
    day,
    hasEndTime,
  }: {
    indexInWeek: number;
    day: string;
    hasEndTime: boolean;
  }) => (
    <View style={styles.viewTitle}>
      <View style={styles.titleCard}>
        <Text
          style={[
            Gstyles.header_20_Green_100,
            {marginRight: verticalScale(space_8)},
          ]}>{`Day ${indexInWeek + 1}`}</Text>
        {hasEndTime && <CheckedSvg />}
      </View>
      <Text style={[Gstyles.txt_10_Gray_400]}>{day}</Text>
    </View>
  ),
);

const StartButton = memo(
  ({isStarted, onPress}: {isStarted: boolean; onPress: () => void}) => (
    <CustomButton
      type="small-attention"
      width={101}
      textStyle={styles.txtBtn}
      text={isStarted ? 'Continue' : 'Start'}
      onPress={onPress}
    />
  ),
);

// Main Component
const HomeCard = memo(
  ({item, index, previewWorkoutScreen, start}: Props) => {
    const uniqueGroups = useExerciseGroups(item.id);

    const handlePreview = useCallback(() => {
      previewWorkoutScreen(item, index);
    }, [item, index, previewWorkoutScreen]);

    const showStartButton = useMemo(
      () => start?.id === item.id || (!start && index === 0),
      [start, item.id, index],
    );

    return (
      <View style={styles.containerCard}>
        <ContainerCardMain
          key={item.id}
          height={verticalScale(162)}
          width={240}
          onPress={handlePreview}>
          <View style={styles.viewCard}>
            <DayHeader
              indexInWeek={item.indexInWeek}
              day={item.day}
              hasEndTime={!!item.endTime}
            />

            <View
              style={[
                Gstyles.flexDirectionRow,
                {marginTop: verticalScale(space_8)},
              ]}>
              <Text style={Gstyles.txt_13_Gray_300}>
                {uniqueGroups.join(', ')}
              </Text>
            </View>

            <View style={styles.viewBtn}>
              {showStartButton && (
                <StartButton isStarted={!!item.start} onPress={handlePreview} />
              )}
            </View>
          </View>
        </ContainerCardMain>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.item.id === nextProps.item.id &&
    prevProps.index === nextProps.index &&
    prevProps.start?.id === nextProps.start?.id,
);

const styles = StyleSheet.create({
  containerCard: {
    marginLeft: scale(space_16),
    marginVertical: verticalScale(space_4),
    margin: 1,
  },
  viewCard: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
    width: '100%',
    height: '100%',
  },
  viewTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  viewBtn: {
    height: '30%',
    position: 'absolute',
    bottom: verticalScale(space_12),
    left: scale(space_12),
  },
  txtBtn: {
    fontSize: scale(13),
  },
  titleCard: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeCard;
