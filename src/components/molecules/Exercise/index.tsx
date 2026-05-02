// Exercise.tsx - نسخه ساده و اصلاح شده
import {
  StyleSheet,
  Text,
  Platform,
  View,
  ActivityIndicator,
} from 'react-native';
import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { StartedWorkoutCard, ThreeDotMenu } from '~/components';
import { scale, verticalScale } from '~/utils/styles';
import { Colors } from '~/style';
import { useSelector } from 'react-redux';
import {
  CheckMSetSvg,
  ReloadSvg,
  Hourglass,
  RemoveSvg,
  HistorySvg,
} from '~/assets/icons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Gstyles } from '~/style/Gstyles';
import { space_4, space_8 } from '~/constants';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import { RootState } from '~/store';
import { table } from '~/services/supabase/tableName';
import { getDatadb } from '~/services/sqllite/db';
import moment from 'moment';
var RNFS = require('react-native-fs');

interface Exercise {
  name: string;
  group: string;
  equipmentId: number;
  id: string;
  description: string;
  bodyweight: number;
  count?: number;
  index: number;
}

interface ExerciseProps {
  exercise: Exercise;
  move?: (txt: string) => void;
  onPress: () => void;
  isActive: boolean;
  showSet: boolean;
  showGroup: boolean;
  showIconDetail: boolean;
  showMenu: boolean;
  showDateit?: (item: Exercise) => void;
  isMissingFeedback?: boolean;
  setExerciseIdMove?: (value: string | null) => void;
  exerciseIdMove?: string | null;
  isBeingDragged?: boolean;
  onStartDrag?: (initialY: number, itemY: number) => void;
  onEndDrag?: (finalY: number) => void;
  onUpdatePosition?: (translationY: number, initialY: number) => void;
  onUpdateHoverPosition?: (currentY: number) => void;
}

const Exercise: React.FC<ExerciseProps> = memo(
  ({
    exercise,
    move,
    onPress,
    isActive,
    showSet,
    showGroup,
    showIconDetail,
    showMenu,
    showDateit,
    isMissingFeedback,
    setExerciseIdMove,
    exerciseIdMove,
    isBeingDragged,
    onStartDrag,
    onEndDrag,
    onUpdatePosition,
    onUpdateHoverPosition,
  }) => {
    const [exerciseLastUse, setExerciseLastUse] = React.useState<string | null>(
      null,
    );
    const itemRef = useRef<View>(null);
    const initialY = useRef(0);
    const itemY = useRef(0);

    const userSetHistoryLogs = useSelector(
      (state: RootState) => state.userSetHistoryLogs.value,
    );
    const userMesocycleExercises = useSelector(
      (state: RootState) => state.userMesocycleExercises.value,
    );

    const userMesocycleExerciseSetItems = userSetHistoryLogs.filter(
      p => p.userMesocycleExercisesId === exercise?.id && !p.isDelete,
    );
    const userMesocycleExerciseItem = userMesocycleExercises.find(
      p => p.id === exercise?.id && !p.isDelete,
    );
    const userMesocycleExerciseSets = userMesocycleExerciseSetItems
      .filter(
        (p, index) =>
          index === userMesocycleExerciseSetItems.findIndex(t => t.id === p.id),
      )
      .sort((a, b) => (a.index || 0) - (b.index || 1));

    const getImage = useCallback((equipmentId: number) => {
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${equipmentId}.webp`,
      };
    }, []);

    let comSet = userMesocycleExerciseSets.filter(
      p => p.endTime != null && !p.skip,
    ).length;
    const allSet = userMesocycleExerciseSets.length;
    const allSetWithoutSkip = userMesocycleExerciseSets.filter(
      p => !p.skip,
    ).length;

    const menuActions =
      exercise.count && exercise.count > 1
        ? ['Replace exercise', 'Rearrange', 'Remove']
        : ['Replace exercise', 'Remove'];
    const menuActionsIcons =
      exercise.count && exercise.count > 1
        ? [
            <ReloadSvg key="reload" />,
            <Feather
              key="move"
              name="move"
              size={15}
              color={Colors.GRAY_400}
            />,
            <RemoveSvg key="remove" color={true} size="15" />,
          ]
        : [
            <ReloadSvg key="reload" />,
            <RemoveSvg key="remove" color={true} size="15" />,
          ];

    const onMenuAction = useCallback(
      (menuAction: string) => {
        debugger;
        if (menuAction === 'Rearrange') {
          setExerciseIdMove && setExerciseIdMove(exercise.id);
        } else {
          move && move(menuAction === 'Remove' ? 'remove' : 'replace');
        }
      },
      [exercise.id, move, setExerciseIdMove],
    );

    useEffect(() => {
      const getExercise = async () => {
        const res = await getDatadb(
          table.userMesocycleExercises,
          `WHERE exerciseId = '${exercise.id}' AND isDelete = 0`,
        );
        if (Array.isArray(res) && res.length > 0) {
          const resLast = res.sort((a, b) => b.data - a.date);
          setExerciseLastUse(
            `Last Performed  ${moment(Number(resLast[0].date)).format(
              'MM/DD/YYYY',
            )}`,
          );
        } else {
          setExerciseLastUse('');
        }
      };
      getExercise();
    }, [exercise]);

    const translateY = useSharedValue(0);
    const isDragging = useSharedValue(false);
    const isReadyForDrag = exerciseIdMove === exercise.id;

    const gesture = Gesture.Pan()
      .enabled(isReadyForDrag)
      .minDistance(8)
      .onStart(e => {
        isDragging.value = true;

        // ✅ استفاده از absoluteY از gesture
        if (onStartDrag) {
          runOnJS(onStartDrag)(e.absoluteY, itemY.current);
        }
      })
      .onUpdate(e => {
        if (isDragging.value) {
          translateY.value = e.translationY;

          if (onUpdatePosition) {
            runOnJS(onUpdatePosition)(e.translationY, itemY.current);
          }

          if (onUpdateHoverPosition) {
            // ✅ ارسال absoluteY به جای itemY + translationY
            runOnJS(onUpdateHoverPosition)(e.absoluteY);
          }
        }
      })
      .onEnd(e => {
        isDragging.value = false;

        if (onEndDrag) {
          // ✅ ارسال absoluteY
          runOnJS(onEndDrag)(e.absoluteY);
        }

        translateY.value = withSpring(0, {
          damping: 15,
          stiffness: 200,
        });
      });

    const itemStyle = useAnimatedStyle(() => ({
      transform: [{ translateY: translateY.value }],
      opacity: isBeingDragged ? 0.2 : 1,
      zIndex: isDragging.value ? 999 : 1,
    }));

    return (
      <GestureDetector gesture={gesture}>
        <Animated.View
          ref={itemRef}
          onLayout={e => {
            itemY.current = e.nativeEvent.layout.y;
          }}
          style={[
            styles.wrapper,
            itemStyle,
            isReadyForDrag &&
              !isBeingDragged && {
                shadowColor: Colors.GRAY_100,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 5,
              },
          ]}
        >
          <StartedWorkoutCard
            iconSource={getImage(exercise.equipmentId)}
            onPress={() => !isDragging.value && onPress()}
            isMissingFeedback={isMissingFeedback}
            isActive={isActive}
            backgroundColor={isReadyForDrag ? Colors.GRAY_700 : undefined}
          >
            <View style={[styles.main]}>
              <View style={{ flex: 1 }}>
                <View style={Gstyles.flexDirectionRow}>
                  {showSet && (
                    <Text numberOfLines={1} style={[Gstyles.txt_13_Gray_400]}>
                      {`${exercise.index + 1} `}
                    </Text>
                  )}
                  <Text numberOfLines={1} style={Gstyles.txt_13_bold_GREEN_100}>
                    {exercise.name &&
                      (exercise.name.length < 35
                        ? exercise.name
                        : exercise.name.substring(0, 35) + '...')}
                  </Text>
                </View>
                <View
                  style={[
                    styles.viewContetGroup,
                    !showGroup && { paddingTop: verticalScale(space_8) },
                  ]}
                >
                  {showSet && (
                    <>
                      {allSet === 0 &&
                      !userMesocycleExerciseItem?.isGenerateSets ? (
                        <Text style={Gstyles.txt_8_Red}>
                          this exercise has not been programed yet
                        </Text>
                      ) : (
                        <>
                          <Text
                            style={Gstyles.txt_13_Gray_300}
                          >{`${comSet}/${allSet}`}</Text>
                          <Text style={Gstyles.txt_13_Gray_400}> Sets</Text>
                        </>
                      )}

                      <View style={styles.viewGroup}>
                        <Text
                          style={[Gstyles.txt_10_Gray_300, styles.textGroup]}
                        >
                          {exercise.group}
                        </Text>
                        {comSet === allSetWithoutSkip ? (
                          <CheckMSetSvg color={true} size="10" />
                        ) : (
                          comSet !== 0 && <Hourglass size="10" />
                        )}
                      </View>
                    </>
                  )}
                </View>
                {showGroup && (
                  <View
                    style={[
                      styles.viewContetGroupLastEx,
                      exerciseLastUse === '' && {
                        paddingTop: verticalScale(space_8),
                      },
                    ]}
                  >
                    <>
                      <Text style={[Gstyles.txt_10_Gray_300, styles.textGroup]}>
                        {exercise.group}
                      </Text>
                    </>
                    {exerciseLastUse != null ? (
                      <View style={styles.viewContetGroup}>
                        {exerciseLastUse !== '' && (
                          <HistorySvg size={'10'} color={Colors.BLUE_100} />
                        )}
                        <Text
                          style={[
                            Gstyles.txt_10_Blue_100,
                            { marginLeft: scale(space_4) },
                          ]}
                        >
                          {exerciseLastUse}
                        </Text>
                      </View>
                    ) : (
                      <ActivityIndicator color={Colors.GRAY_500} animating />
                    )}
                  </View>
                )}
              </View>
              <View style={styles.viewTreeDotMenu}>
                {showIconDetail && showDateit && (
                  <SimpleLineIcons
                    name="arrow-right"
                    style={styles.arrowRight}
                    onPress={() => showDateit && showDateit(exercise)}
                  />
                )}
                {showMenu && (
                  <ThreeDotMenu
                    menuActions={menuActions}
                    onMenuAction={text => {
                      onMenuAction(text);
                    }}
                    selected={true}
                    icons={menuActionsIcons}
                  />
                )}
              </View>
            </View>
          </StartedWorkoutCard>
        </Animated.View>
      </GestureDetector>
    );
  },
);

export default Exercise;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  main: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewTreeDotMenu: {
    paddingTop: verticalScale(space_4),
    flexDirection: 'row',
    alignItems: 'center',
  },
  dragIndicator: {
    marginRight: scale(6),
    paddingHorizontal: scale(2),
  },
  textGroup: {
    textAlign: 'center',
    paddingRight: scale(space_4),
  },
  viewContetGroup: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    flexDirection: 'row',
    alignContent: 'center',
    paddingTop: verticalScale(space_4),
  },
  viewContetGroupLastEx: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    width: '100%',
    alignContent: 'center',
  },
  viewGroup: {
    borderWidth: 1,
    borderRadius: scale(5),
    borderColor: Colors.GRAY_700,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: scale(space_8),
    flexDirection: 'row',
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_4),
  },
  arrowRight: {
    fontSize: 16,
    color: Colors.BLACK,
    paddingLeft: scale(space_8),
  },
});
