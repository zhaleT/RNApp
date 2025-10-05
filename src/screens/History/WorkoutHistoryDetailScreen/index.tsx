import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {
  ExerciseHistory,
  FeedbackExercise,
  ModalInfo,
  HeaderComponent,
  ModalCalenderMesocycle,
  ScrollViewBlur,
  BlurViewHeader,
  ImageBackground,
  CustomButton,
  MesocycleStatus,
} from '~/components';
import {CalenderSvg, CheckedSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';
import {heightSize, space_16, space_20, space_4, space_8} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import moment from 'moment';
import {WorkoutHistoryDetailProps} from '~/types/workoutHistory';
import {useWorkoutHistoryDetail} from '~/hooks/useWorkoutHistory';

type WorkoutHistoryDetailScreenProps = {
  route: {
    params: WorkoutHistoryDetailProps;
  };
  navigation: any;
};
const WorkoutHistoryDetailScreen: React.FC<WorkoutHistoryDetailScreenProps> =
  memo(
    ({route}) => {
      const {userMesocycle} = route.params;

      const {
        showMoadlFeedback,
        setShowMoadlFeedback,
        showModalInfo,
        setShowModalInfo,
        showModalCalender,
        setShowModalCalender,
        isBlur,
        userMesocycleDayCurrent,
        userMesocycleExercisesCurrent,
        clickFeedback,
        changeUserMesocycleDay,
        showMesocycleStatus,
        setBlur,
        setShowMesocycleStatus,
        isSkipAllSets,
        userData,
        loading,
      } = useWorkoutHistoryDetail({
        userMesocycle,
      });

      return (
        <ImageBackground>
          <View style={styles.mainContainer}>
            <HeaderComponent
              isBack={true}
              namePage={userMesocycle?.name}
              sideBar={true}
            />
            {!loading && (
              <View style={styles.mainContent}>
                <TouchableOpacity
                  style={styles.main}
                  onPress={() => setShowModalCalender(true)}>
                  <View style={Gstyles.flexDirectionRow}>
                    <Text
                      style={[
                        Gstyles.txt_14_Gray_400,
                        styles.txtCurrentDay,
                      ]}>{`Week ${userMesocycleDayCurrent?.week} `}</Text>
                    <Text style={[Gstyles.txt_16_Green_100]}>{`Day ${
                      (userMesocycleDayCurrent?.indexInWeek || 0) + 1
                    }`}</Text>
                    {userMesocycleDayCurrent?.day &&
                      userMesocycleDayCurrent?.day !== '' && (
                        <Text
                          style={[
                            Gstyles.txt_16_Green_100,
                          ]}>{` / ${userMesocycleDayCurrent?.day}`}</Text>
                      )}
                    <View style={styles.txtCurrentDay}>
                      <CalenderSvg size="17" />
                    </View>
                  </View>
                  <View style={styles.mainTitile}>
                    <CheckedSvg />
                    <Text style={[Gstyles.txt_14_Gray_200, styles.checked]}>
                      {moment(Number(userMesocycleDayCurrent?.endTime)).format(
                        'MMM/DD/’YY',
                      )}
                    </Text>
                  </View>
                </TouchableOpacity>
                <ScrollViewBlur
                  setBlur={setBlur}
                  marginTop={verticalScale(space_8)}
                  paddinBottom={verticalScale(space_20)}>
                  {userMesocycleExercisesCurrent?.map((item, index) => {
                    return (
                      <ExerciseHistory
                        itemExercise={item}
                        key={index}
                        clickFeedback={() => clickFeedback(item)}
                        clickBodyWight={() => {
                          setShowModalInfo({
                            show: true,
                            txt: 'Your body weight automatically updates from your latest weekly check-in.',
                            title: 'Body weight',
                          });
                        }}
                        clickAssistant={() => {
                          setShowModalInfo({
                            show: true,
                            txt: 'On the assistant machine record how much assisted weight you used. Your body weight automatically updates from your latest weekly check-in.',
                            title: 'Assistant machine',
                          });
                        }}
                        showHistory={true}
                      />
                    );
                  })}
                </ScrollViewBlur>
              </View>
            )}

            {showMoadlFeedback.show && (
              <FeedbackExercise
                show={showMoadlFeedback.show}
                exercise={showMoadlFeedback.exercise}
                type={showMoadlFeedback.type}
                idSoreness={null}
                showBtn={false}
                close={() => {
                  setShowMoadlFeedback({
                    exercise: null,
                    show: false,
                    type: [],
                  });
                }}
                clickInfoFeedback={true}
                isSkipAllSets={isSkipAllSets}
              />
            )}
            {showModalInfo.show && (
              <ModalInfo
                show={showModalInfo.show}
                close={() =>
                  setShowModalInfo({show: false, txt: '', title: ''})
                }
                txt={showModalInfo.txt}
                title={showModalInfo.title}
              />
            )}
            {showModalCalender && userMesocycleDayCurrent && userMesocycle && (
              <ModalCalenderMesocycle
                show={showModalCalender}
                close={() => setShowModalCalender(false)}
                userMesocycle={userMesocycle}
                userMesocycleDayCurrent={userMesocycleDayCurrent}
                changeUserMesocycleDay={item => changeUserMesocycleDay(item)}
                isHistory={true}
                userMesocycleDays={userData.userMesocycleDays}
                userMesocycleExercises={userData.userMesocycleExercises}
              />
            )}
            <View style={styles.viewBtn}>
              <CustomButton
                type={'small-primary'}
                text={'Mesocycle Status'}
                onPress={() => setShowMesocycleStatus(true)}
              />
            </View>
            {showMesocycleStatus &&
              userMesocycleDayCurrent?.userMesocycleId && (
                <MesocycleStatus
                  show={showMesocycleStatus}
                  userMesocycleId={userMesocycleDayCurrent?.userMesocycleId}
                  close={() => setShowMesocycleStatus(false)}
                />
              )}
            {!showMesocycleStatus && isBlur && <BlurViewHeader />}
          </View>
        </ImageBackground>
      );
    },
    (prevProps, nextProps) => {
      return (
        prevProps.route.params.userMesocycle ===
        nextProps.route.params.userMesocycle
      );
    },
  );
export default WorkoutHistoryDetailScreen;
const styles = StyleSheet.create({
  main: {
    width: '95%',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  txtCurrentDay: {
    marginHorizontal: scale(space_8),
    marginTop: verticalScale(2),
  },
  mainTitile: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: {
    marginLeft: scale(space_4),
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_16),
    right: 0,
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
  },
  mainContainer: {
    flex: 1,
    alignItems: 'flex-start',
    width: '100%',
  },
  mainContent: {
    paddingTop: verticalScale(heightSize),
    width: '100%',
  },
});
