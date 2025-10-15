import React, { memo, useMemo } from 'react';
import {
  AddCommentExercise,
  BlurViewHeader,
  BodyWeight,
  ContainerCardMain,
  ExerciseDetailInfo,
  ExerciseInfo,
  ExerciseSetsHistory,
  FeedbackExercise,
  HeaderComponent,
  ImageBackground,
  InfoMyorep,
  InputCard,
  MesocycleDone,
  ModalContainer,
  ModalContainerBlur,
  SkipSets,
} from '~/components';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { fontFamily, scale, verticalScale } from '~/utils/styles';
import {
  heightSize,
  space_12,
  space_16,
  space_24,
  space_28,
  space_4,
  space_8,
} from '~/constants';
// import {SharedElement} from 'react-navigation-shared-element';
import { FlatList } from 'react-native-gesture-handler';
import { Gstyles } from '~/style/Gstyles';
import SetsAndRepsInputs from './Input/index';
import { Colors } from '~/style';
import { useSetsAndReps } from '~/hooks/useSetsAndReps';
import { goBack } from '~/navigation/Methods';

const SetsAndRepsScreen: React.FC<{
  route: { params: { exercise: any } };
}> = memo(
  ({ route }) => {
    const exerciseItem = useMemo(
      () => route.params.exercise,
      [route.params.exercise],
    );
    const {
      scrollViewRef,
      handleScroll,
      showModalRIR,
      exerciseData,
      setShowModalRIR,
      setShowMoadlFeedback,
      indexSelectedSet,
      showInfoMyorep,
      setShowInfoMyorep,
      removeSet,
      deleteSet,
      setRemoveSet,
      skipSet,
      clickSkipSet,
      setSkipSet,
      setsCurrentExercise,
      showMoadlFeedback,
      userMesocycleDays,
      setsCurrentDay,
      clickNextExercise,
      showMesocycleDone,
      doneMesocycle,
      showModalInfo,
      setShowModalInfo,
      isBlur,
      userMesocycle,
      activeUserMesocycleDays,
      userSetting,
      setsData,
      setIndexSelectedSet,
      onMenuAction,
      setsPrevious,
      clickLog,
      addSet,
      setIndexActiveSet,
      indexActiveSet,
      updateWeightSet,
      updateRepSet,
      updateInjuriesSet,
      updateNotesSet,
      exerciseHistory,
      isSkipAllSets,
      showModalAddComment,
      setShowModalAddComment,
      onPressComment,
      dataExercise,
    } = useSetsAndReps(exerciseItem);
    return (
      <ImageBackground>
        <HeaderComponent
          isBack={true}
          namePage={`${dataExercise.exerciseName ?? dataExercise.name}`}
          sideBar={true}
        />

        <ScrollView
          style={{
            width: '100%',
            marginTop: verticalScale(
              Platform.OS === 'android' ? heightSize : heightSize - space_24,
            ),
          }}
          ref={scrollViewRef}
          keyboardShouldPersistTaps="handled"
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {/* <SharedElement id={`exercise-${exerciseItem?.id}`}> */}
          {exerciseData && (
            <ExerciseInfo
              exercise={exerciseData}
              exerciseMeso={dataExercise}
              showModalRIR={() => setShowModalRIR(true)}
              addComment={() => {
                setShowModalAddComment(true);
              }}
            />
          )}
          {/* </SharedElement> */}
          <View
            style={[
              styles.main,
              exerciseHistory.length === 0 && {
                marginBottom: verticalScale(400),
              },
            ]}
          >
            <View style={styles.header}>
              <Text style={Gstyles.txt_14_Gray_100}>{userMesocycle?.name}</Text>
              <Text style={Gstyles.txt_14_Gray_100}>
                {Number(userMesocycle?.weekReload) ===
                Number(activeUserMesocycleDays?.week)
                  ? `Deload - Day ${
                      (activeUserMesocycleDays?.indexInWeek || 0) + 1
                    }`
                  : `Week ${activeUserMesocycleDays?.week} - Day ${
                      (activeUserMesocycleDays?.indexInWeek || 0) + 1
                    }`}
              </Text>
            </View>

            <ContainerCardMain disable={true}>
              <View style={styles.headerMain}>
                <View>
                  {(exerciseItem?.bodyWeight === 8 ||
                    exerciseItem?.bodyWeight === 6 ||
                    exerciseItem?.bodyWeight === 9) && (
                    <TouchableOpacity
                      style={styles.viewBodyWeight}
                      onPress={() => {
                        exerciseItem?.bodyWeight === 8
                          ? setShowModalInfo({
                              show: true,
                              txt: 'Your body weight automatically updates from your latest weekly check-in.',
                              title: 'Body weight',
                            })
                          : setShowModalInfo({
                              show: true,
                              txt: 'On the assistant machine record how much assisted weight you used. Your body weight automatically updates from your latest weekly check-in.',
                              title: 'Assistant machine',
                            });
                      }}
                    >
                      <Text
                        style={[
                          Gstyles.txt_10_Gray_400,
                          { marginRight: verticalScale(space_4) },
                        ]}
                      >
                        {exerciseItem?.bodyWeight === 8 ||
                        exerciseItem?.bodyWeight === 9
                          ? 'Bodyweight'
                          : 'Assistant machine'}
                      </Text>
                      <Text style={[Gstyles.txt_10_Gray_200]}>
                        {`${
                          userSetting.mu === '1'
                            ? (Number(userSetting.weight) / 2.20462)
                                .toFixed(2)
                                .toString()
                            : userSetting.weight
                        } ${userSetting.mu === '1' ? 'kg' : 'lbs'}`}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
                <TouchableOpacity
                  onPress={() => {
                    setShowMoadlFeedback({
                      exercise: dataExercise,
                      show: true,
                      type: [1, 2, 3, 4],
                      idSoreness: null,
                      showBtn: true,
                      clickInfoFeedback: true,
                      indexSetActive: indexSelectedSet,
                    });
                  }}
                >
                  <Text style={[Gstyles.txt_10_Gray_200]}>Feedback</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={setsData}
                keyboardShouldPersistTaps="handled"
                keyExtractor={item => item.id || ''}
                renderItem={({ item, index }) => {
                  return (
                    <View style={styles.mainContent}>
                      {indexSelectedSet !== index ? (
                        <TouchableOpacity
                          disabled={
                            item.endTime === null &&
                            (setsData.find(p => p.endTime == null)?.index ||
                              0) < index
                          }
                          onPress={() => {
                            if (item.endTime) {
                              setIndexActiveSet(index);
                              setIndexSelectedSet(-1);
                            } else {
                              setIndexActiveSet(-1);
                              setIndexSelectedSet(index);
                            }
                          }}
                        >
                          <>
                            <ExerciseDetailInfo
                              item={item}
                              index={index}
                              selected={indexActiveSet === index}
                              showTreeDotMenu={
                                activeUserMesocycleDays?.endTime === '' ||
                                activeUserMesocycleDays?.endTime == null
                              }
                              onPressIcons={(text: string) => {
                                if (
                                  text === 'Straight' ||
                                  text === 'Myorep' ||
                                  text === 'Myorep match'
                                ) {
                                  setShowInfoMyorep(true);
                                }
                              }}
                              onMenuAction={(text: string) => {
                                onMenuAction(text, item);
                              }}
                            />
                          </>
                        </TouchableOpacity>
                      ) : (
                        <SetsAndRepsInputs
                          item={item}
                          bodyweight={exerciseItem?.bodyWeight}
                          week={dataExercise.week}
                          clickLog={clickLog}
                          index={index}
                          onPressIcons={(text: string) => {
                            if (
                              text === 'Straight' ||
                              text === 'Myorep' ||
                              text === 'Myorep match'
                            ) {
                              setShowInfoMyorep(true);
                            }
                          }}
                          onMenuAction={(text: string) => {
                            onMenuAction(text, item);
                          }}
                          setPrevious={setsPrevious.find(
                            p => p.index === item.index,
                          )}
                          updateWeightSet={updateWeightSet}
                          updateRepSet={updateRepSet}
                          updateInjuriesSet={updateInjuriesSet}
                          updateNotesSet={updateNotesSet}
                        />
                      )}
                    </View>
                  );
                }}
              />
              {(activeUserMesocycleDays?.endTime === '' ||
                activeUserMesocycleDays?.endTime == null) && (
                <TouchableOpacity
                  style={[styles.WorkoutCardContent]}
                  onPress={addSet}
                >
                  <Text
                    style={[
                      Gstyles.txt_13_Gray_600,
                      styles.mainText,
                      {
                        paddingLeft: scale(space_8),
                        marginBottom: verticalScale(space_12),
                      },
                    ]}
                  >
                    + Add set
                  </Text>
                </TouchableOpacity>
              )}
            </ContainerCardMain>
          </View>
          <FlatList
            data={exerciseHistory}
            initialNumToRender={3}
            maxToRenderPerBatch={2}
            windowSize={5}
            updateCellsBatchingPeriod={50}
            keyExtractor={item => item.id || ''}
            renderItem={({ item }) => {
              const indexSelected =
                indexSelectedSet === -1 ? indexActiveSet : indexSelectedSet;

              return (
                <ExerciseSetsHistory
                  itemExercise={item}
                  indexSelected={indexSelected}
                  mu={userSetting.mu || '1'}
                  clickFeedback={() => {
                    setShowMoadlFeedback({
                      exercise: item,
                      show: true,
                      type: [1, 2, 3, 4],
                      idSoreness: null,
                      showBtn: false,
                      clickInfoFeedback: true,
                      indexSetActive: indexSelectedSet,
                    });
                  }}
                  weight={userSetting.weight}
                />
              );
            }}
          />
        </ScrollView>
        {showModalRIR && (
          <ModalContainerBlur
            show={showModalRIR}
            close={() => setShowModalRIR(false)}
            title={'Reps in reserve'}
            txt={
              'To promote maximum muscle-building results, we will provide specific target reps for you to shoot for whenever we can. \n \n Always do your best to perform that many reps to ensure you are progressing. If you feel like the final reps in a set are super easy, you can do 1-2 extra reps and record that new rep result, but erring on the conservative side is usually wiser.\n \nIf it’s a new set without specific target reps, perform your reps with great technique and do your best to stop at the target RIR for the exercise.'
            }
          />
        )}
        {showInfoMyorep && (
          <InfoMyorep
            show={showInfoMyorep}
            close={() => {
              setShowInfoMyorep(false);
            }}
          />
        )}
        {removeSet.show && (
          <ModalContainer
            isVisible={removeSet.show}
            onPressOk={deleteSet}
            onClose={() =>
              setRemoveSet({
                show: false,
                id: '',
              })
            }
            header={'Delete Set?'}
            subTitle={'This action can not be undone.'}
            okTxt={'Delete'}
            danger={true}
          />
        )}
        {skipSet.show && (
          <SkipSets
            show={skipSet.show}
            skipSet={clickSkipSet}
            close={() =>
              setSkipSet({
                show: false,
                id: '',
              })
            }
          />
        )}
        {!setsCurrentExercise &&
          !showMoadlFeedback.show &&
          userMesocycleDays.find(p => p.id === dataExercise.userMesocycleDayId)
            ?.endTime == null && (
            <InputCard
              type={setsCurrentDay ? 'next' : 'back'}
              setClick={() => {
                setsCurrentDay ? clickNextExercise() : goBack();
              }}
            />
          )}
        {showMesocycleDone && (
          <MesocycleDone
            show={showMesocycleDone}
            onPress={() => {
              doneMesocycle();
            }}
          />
        )}
        {showModalInfo.show && (
          <BodyWeight
            show={showModalInfo.show}
            close={() =>
              setShowModalInfo({
                show: false,
                txt: '',
                title: '',
              })
            }
            txt={showModalInfo.txt}
            title={showModalInfo.title}
          />
        )}

        {showMoadlFeedback.show && showMoadlFeedback.exercise && (
          <FeedbackExercise
            show={showMoadlFeedback.show}
            exercise={showMoadlFeedback.exercise}
            type={showMoadlFeedback.type}
            idSoreness={showMoadlFeedback.idSoreness}
            showBtn={showMoadlFeedback.showBtn}
            close={() => {
              setShowMoadlFeedback({
                exercise: dataExercise,
                show: false,
                type: [],
                idSoreness: null,
                showBtn: false,
                clickInfoFeedback: false,
                indexSetActive: -1,
              });
              setIndexSelectedSet(showMoadlFeedback.indexSetActive);
            }}
            isSkipAllSets={isSkipAllSets}
            clickInfoFeedback={showMoadlFeedback.clickInfoFeedback}
          />
        )}
        {showModalAddComment && (
          <AddCommentExercise
            show={showModalAddComment}
            close={() => setShowModalAddComment(false)}
            onPressComment={text => onPressComment(text)}
            comment={dataExercise.comment || ''}
          />
        )}
        {isBlur && <BlurViewHeader />}
      </ImageBackground>
    );
  },
  (prevProps, nextProps) =>
    prevProps.route.params.exercise.id === nextProps.route.params.exercise.id,
);
export default SetsAndRepsScreen;
const styles = StyleSheet.create({
  mainText: {
    paddingLeft: scale(space_12),
    paddingRight: scale(space_8),
    marginTop: verticalScale(10),
  },
  spaceV: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: verticalScale(space_8),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewTreeDotMenu: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  viewIconOffer: {
    left: scale(space_8),
    zIndex: 99,
    width: verticalScale(space_16),
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  txtLog: {
    ...Gstyles.txt_14_Gray_100,
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_4),
  },
  viewLog: {
    borderRadius: 3,
    left: verticalScale(space_8),
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputStyle: {
    flex: 1,
    fontFamily: fontFamily.regular,
    height: verticalScale(space_28),
  },
  txtInputWeight: {
    fontWeight: '700',
  },
  viewTxtBodyweight: {
    width: scale(40),
    alignItems: 'center',
  },
  middle: {
    fontFamily: fontFamily.bold,
    marginHorizontal: scale(space_8),
  },
  main: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: verticalScale(space_4),
    width: '100%',
  },
  WorkoutCardContent: {
    marginVertical: verticalScale(space_8),
  },
  mainContent: {
    flexDirection: 'row',
    marginVertical: 5,
    alignItems: 'flex-start',
    width: '100%',
  },
  viewBodyWeight: {
    flexDirection: 'row',
    borderBottomColor: Colors.GRAY_500,
    borderBottomWidth: 1,
  },
  headerMain: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_8),
  },
});
