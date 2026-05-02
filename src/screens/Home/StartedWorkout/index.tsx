import { StyleSheet, Text, View } from 'react-native';
import React, { memo } from 'react';
import {
  ListExercise,
  SkeletonExercises,
  CustomButton,
  MesocycleDone,
  HeaderComponent,
  OptionsExerciseList,
  OptionsExercise,
  ModalCalenderMesocycle,
  MesocycleStatus,
  DismissWorkout,
  BlurViewHeader,
  ImageBackground,
  SkipWorkout,
} from '~/components';
import { scale, verticalScale } from '~/utils/styles';
import { space_16, space_4, space_60, space_8 } from '~/constants';
import { CalenderSvg, ErrorWrnSvg } from '~/assets/icons';
import { TouchableOpacity } from 'react-native';
import { useStartWorkoutData } from '~/hooks/useStartWrokout';
import {
  ItemStartWorkout,
  ListExerciseProps,
  WorkoutScreenProps,
} from '~/types/startWorkout';
import { userMesocycleDayModel } from '~/store/userMesocycleDays/userMesocycleDaysSlice';
import { Gstyles } from '~/style/Gstyles';

const Header = memo(
  ({
    title,
    onCalendarPress,
  }: {
    title: string;
    onCalendarPress: () => void;
  }) => (
    <HeaderComponent
      isBack={true}
      namePage={title}
      sideBar={true}
      component={
        <TouchableOpacity
          onPress={onCalendarPress}
          style={{ marginHorizontal: scale(space_4) }}
        >
          <CalenderSvg />
        </TouchableOpacity>
      }
    />
  ),
);

const ExerciseList = memo(
  ({
    data,
    activeExercise,
    move,
    setBlur,
    showMenu,
    rootSetAndRepsScreen,
    missingFeedback,
    exerciseIdMove,
    draggingIndex,
    handleDragDrop,
    handleDragStart,
    setExerciseIdMove,
    setDropZoneIndex,
    dropZoneIndex,
  }: ListExerciseProps) => (
    <ListExercise
      data={data}
      activeExercise={activeExercise}
      move={move}
      setBlur={setBlur}
      showMenu={showMenu}
      rootSetAndRepsScreen={rootSetAndRepsScreen}
      missingFeedback={missingFeedback}
      exerciseIdMove={exerciseIdMove}
      draggingIndex={draggingIndex}
      handleDragDrop={handleDragDrop}
      handleDragStart={handleDragStart}
      setExerciseIdMove={setExerciseIdMove}
      setDropZoneIndex={setDropZoneIndex}
      dropZoneIndex={dropZoneIndex}
    />
  ),
  (prevProps, nextProps) =>
    prevProps.data === nextProps.data &&
    prevProps.activeExercise === nextProps.activeExercise &&
    prevProps.dropZoneIndex === nextProps.dropZoneIndex &&
    prevProps.showMenu === nextProps.showMenu &&
    prevProps.move === nextProps.move &&
    prevProps.setBlur === nextProps.setBlur &&
    prevProps.rootSetAndRepsScreen === nextProps.rootSetAndRepsScreen &&
    prevProps.missingFeedback === nextProps.missingFeedback &&
    prevProps.exerciseIdMove === nextProps.exerciseIdMove &&
    prevProps.draggingIndex === nextProps.draggingIndex &&
    prevProps.handleDragDrop === nextProps.handleDragDrop &&
    prevProps.handleDragStart === nextProps.handleDragStart &&
    prevProps.setExerciseIdMove === nextProps.setExerciseIdMove &&
    prevProps.setDropZoneIndex === nextProps.setDropZoneIndex,
);

const StartedWorkoutScreen: React.FC<WorkoutScreenProps> = memo(
  ({ route }) => {
    const {
      userMesocycleDayCurrent,
      setShowModalCalender,
      loaded,
      data,
      activeExercise,
      clicExercise,
      setIsBlur,
      clickCompleteWorkout,
      activeUserMesocycleDays,
      rootSetAndRepsScreen,
      options,
      setOptions,
      move,
      showMesocycleDone,
      showModalCalender,
      isBlur,
      doneMesocycle,
      userMesocycle,
      changeUserMesocycleDay,
      userMesocycleDays,
      userMesocycleExercises,
      plusWeek,
      minusWeek,
      getHeaderTitle,
      checkComplateWorkout,
      feedbackExercise,
      moveClick,
      exerciseIdMove,
      draggingIndex,
      handleDragDrop,
      handleDragStart,
      setExerciseIdMove,
      setDropZoneIndex,
      dropZoneIndex,
      cancelMoveExe,
      setMove,
      setDraggingIndex,
      modalId,
    } = useStartWorkoutData(route.params.item);
    const shouldShowModal =
      loaded && move.show && (modalId !== null || move.type === 'remove');

    return (
      <ImageBackground>
        <TouchableOpacity
          style={{ flex: 1, width: '100%' }}
          onPress={() => {
            setExerciseIdMove && setExerciseIdMove(null);
            setDraggingIndex(null);
          }}
        >
          <Header
            title={getHeaderTitle()}
            onCalendarPress={() => setShowModalCalender(true)}
          />
          {loaded ? (
            <ExerciseList
              data={data}
              activeExercise={activeExercise}
              move={(type: string, item: ItemStartWorkout) => {
                debugger;
                if (type === 'replace') {
                  clicExercise({
                    val: item.group,
                    type: 'replace',
                    itemEx: item,
                  });
                } else {
                  setMove({
                    show: true,
                    item: item,
                    type: type,
                  });
                }
              }}
              setBlur={setIsBlur}
              showMenu={!activeUserMesocycleDays?.endTime}
              rootSetAndRepsScreen={(item: ItemStartWorkout) => {
                rootSetAndRepsScreen(item);
              }}
              missingFeedback={feedbackExercise}
              // exerciseIdMove={exerciseIdMove}
              draggingIndex={draggingIndex}
              exerciseIdMove={exerciseIdMove}
              handleDragDrop={handleDragDrop}
              handleDragStart={handleDragStart}
              setExerciseIdMove={setExerciseIdMove}
              setDropZoneIndex={setDropZoneIndex}
              dropZoneIndex={dropZoneIndex}
            />
          ) : (
            <SkeletonExercises />
          )}
          <View style={styles.bottomButtonContainer}>
            {feedbackExercise.length > 0 && (
              <View style={{ flexDirection: 'row' }}>
                <ErrorWrnSvg />
                <Text style={styles.txtError}>
                  Some exercises are missing feedbacks
                </Text>
              </View>
            )}
            {checkComplateWorkout && (
              <CustomButton
                disabled={feedbackExercise.length > 0}
                type={
                  feedbackExercise.length > 0
                    ? 'xlarge-disabled'
                    : 'xlarge-primary'
                }
                text={'Completed Workout'}
                onPress={clickCompleteWorkout}
              />
            )}
          </View>
          {loaded &&
            !options.show &&
            (activeUserMesocycleDays?.endTime === '' ||
              activeUserMesocycleDays?.endTime == null) && (
              <View
                style={[
                  !data.find(p => p.endTime == null) &&
                    userMesocycleDayCurrent?.endTime == null && {
                      marginBottom: verticalScale(space_60),
                    },
                ]}
              >
                <OptionsExercise
                  show={loaded && !options.show}
                  addExercise={() => {
                    clicExercise({
                      val: '',
                      type: 'add',
                      itemEx: null,
                    });
                  }}
                  dismissWorkout={() => {
                    setOptions({
                      show: true,
                      type: 'dismiss',
                    });
                  }}
                  mesocycleStatus={() => {
                    setOptions({
                      show: true,
                      type: 'mesocycleStatus',
                    });
                  }}
                  skipWorkout={() => {
                    setOptions({
                      show: true,
                      type: 'skipWorkout',
                    });
                  }}
                />
              </View>
            )}
          {loaded && showMesocycleDone && (
            <MesocycleDone
              show={showMesocycleDone}
              onPress={() => {
                doneMesocycle();
              }}
            />
          )}
          {shouldShowModal && (
            <OptionsExerciseList
              key={modalId} //
              type={move.type}
              show={true}
              close={() => {
                console.log('🚪 Close clicked');
                cancelMoveExe();
              }}
              item={move.item}
              data={data}
              moveClick={(repeat: boolean) => {
                console.log('✅ Confirm clicked');
                moveClick(repeat);
              }}
            />
          )}

          {loaded && options.show && options.type === 'dismiss' && (
            <DismissWorkout
              show={options.show}
              itemId={userMesocycleDayCurrent?.id}
              close={() =>
                setOptions({
                  show: false,
                  type: '',
                })
              }
            />
          )}
          {loaded && options.show && options.type === 'skipWorkout' && (
            <SkipWorkout
              show={options.show}
              itemId={userMesocycleDayCurrent?.id}
              close={() =>
                setOptions({
                  show: false,
                  type: '',
                })
              }
            />
          )}
          {loaded && options.show && options.type === 'mesocycleStatus' && (
            <MesocycleStatus
              show={options.show}
              userMesocycleId={userMesocycleDayCurrent?.userMesocycleId}
              close={() =>
                setOptions({
                  show: false,
                  type: '',
                })
              }
            />
          )}
          {loaded && showModalCalender && (
            <ModalCalenderMesocycle
              show={showModalCalender}
              close={() => setShowModalCalender(false)}
              userMesocycle={userMesocycle}
              userMesocycleDayCurrent={userMesocycleDayCurrent}
              changeUserMesocycleDay={(item: userMesocycleDayModel) =>
                changeUserMesocycleDay(item)
              }
              isHistory={false}
              userMesocycleDays={userMesocycleDays}
              userMesocycleExercises={userMesocycleExercises}
              plusWeek={plusWeek}
              minusWeek={minusWeek}
            />
          )}

          {!options.show &&
            !move.show &&
            !showMesocycleDone &&
            !showModalCalender &&
            isBlur && <BlurViewHeader />}
        </TouchableOpacity>
      </ImageBackground>
    );
  },
  (prevProps, nextProps) =>
    prevProps.route.params.item === nextProps.route.params.item,
);
const styles = StyleSheet.create({
  bottomButtonContainer: {
    position: 'absolute',
    bottom: verticalScale(space_16),
    left: scale(space_8),
    right: scale(space_8),
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
  },
  withMargin: {
    marginBottom: verticalScale(space_60),
  },
  optionsContainer: {
    width: '100%',
    alignItems: 'flex-start',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  txtError: {
    ...Gstyles.txt_13_Red,
    marginLeft: verticalScale(space_4),
    marginBottom: verticalScale(space_8),
  },
});
StartedWorkoutScreen.displayName = 'StartedWorkoutScreen';
export default StartedWorkoutScreen;
