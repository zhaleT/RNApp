import {StyleSheet, Text, View, TouchableOpacity, Keyboard} from 'react-native';
import React, {memo} from 'react';
import {Colors} from '~/style';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import {CustomButton, FeedbackExerciseQuestion, ModalMain} from '~/components';
import {WarningSvg} from '~/assets/icons';
import {space_8, space_12, space_20, space_4, space_16} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {FeedbackProps} from '~/types/setsAndReps';
import {useFeedback} from '~/hooks/useSetsAndReps';

const FeedbackExercise: React.FC<FeedbackProps> = memo(
  ({
    show,
    exercise,
    type,
    idSoreness,
    showBtn,
    close,
    clickInfoFeedback,
    isSkipAllSets,
  }) => {
    const {
      checkDisable,
      saveDataFeedback,
      removeEnter,
      clickItem,
      Event,
      updateEvent,
    } = useFeedback({
      show: show,
      exercise: exercise,
      type: type,
      idSoreness: idSoreness,
      close: close,
      clickInfoFeedback: clickInfoFeedback,
    });
    Keyboard.dismiss();
    return (
      <ModalMain
        show={show}
        backgroundColor={
          Event.cancelFeedback ? Colors.YELLOW_800 : Colors.WHITE
        }
        marginBottom={1}>
        <View style={styles.mainContainer1}>
          {Event.cancelFeedback ? (
            <TouchableOpacity
              style={styles.viewFeedback}
              onPress={() => updateEvent({cancelFeedback: false})}>
              <WarningSvg />
              <Text style={styles.txtFeedback}>Feedback is required !</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.mainContent}>
              {!Event.showDesc.show ? (
                <>
                  <>
                    <Text
                      style={[Gstyles.header_20_Green_100, styles.textHeader]}>
                      Feedback
                    </Text>
                    {type?.map((item: number) => {
                      return (
                        <View key={Math.random() + '_'}>
                          {(item === 1 &&
                            (!Event.pain || Event.pain === '') &&
                            clickInfoFeedback) ||
                          (item === 2 &&
                            (!Event.sorenessQ || Event.sorenessQ === '') &&
                            clickInfoFeedback) ||
                          (item === 3 &&
                            (!Event.pumpRatingQ || Event.pumpRatingQ === '') &&
                            clickInfoFeedback) ||
                          (item === 4 &&
                            (!Event.workloadQ || Event.workloadQ === '') &&
                            clickInfoFeedback) ||
                          isSkipAllSets ? (
                            <View
                              key={Math.random() + ''}
                              style={{marginBottom: verticalScale(space_12)}}>
                              <Text
                                style={[
                                  Gstyles.txt_16_bold_Green_100,
                                  styles.textHeader2,
                                ]}>
                                {item === 1
                                  ? 'Joint Pain'
                                  : item === 2
                                  ? `${exercise.group} soreness`
                                  : item === 3
                                  ? `${exercise.group} Pump`
                                  : item === 4
                                  ? `${exercise.group} workload`
                                  : ''}
                              </Text>
                              <Text
                                style={[Gstyles.txt_13_Gray_200, styles.text]}>
                                Feedback is not available right now
                              </Text>
                            </View>
                          ) : (
                            <>
                              <FeedbackExerciseQuestion
                                header={
                                  item === 1
                                    ? 'Joint Pain'
                                    : item === 2
                                    ? `${exercise.group} soreness`
                                    : item === 3
                                    ? `${exercise.group} Pump`
                                    : item === 4
                                    ? `${exercise.group} workload`
                                    : ''
                                }
                                text={
                                  item === 1
                                    ? `How did your joints feel during ${exercise.exerciseName}?`
                                    : item === 2
                                    ? `How sore did you get in your ${exercise.group} After training them last time?`
                                    : item === 3
                                    ? `How much pump did you get today in your ${exercise.group}?`
                                    : item === 4
                                    ? `How would you rate the difficulty of the work you did for your ${exercise.group}?`
                                    : ''
                                }
                                type={item}
                                removeEnter={removeEnter}
                                showBtn={showBtn}
                                clickItem={clickItem}
                                pain={Event.pain}
                                sorenessQ={Event.sorenessQ}
                                pumpRatingQ={Event.pumpRatingQ}
                                workloadQ={Event.workloadQ}
                                setShowDesc={val =>
                                  updateEvent({showDesc: val})
                                }
                                group={exercise.group}
                              />
                            </>
                          )}
                        </View>
                      );
                    })}
                  </>
                  <View
                    style={[
                      styles.cancelSave,
                      showBtn && clickInfoFeedback
                        ? {justifyContent: 'space-between'}
                        : {justifyContent: 'flex-end'},
                    ]}>
                    {showBtn && clickInfoFeedback && (
                      <CustomButton
                        type={'small-tertiary'}
                        text={'cancel'}
                        onPress={() => {
                          if (
                            exercise.jointPain === '' &&
                            exercise.pumpRating === '' &&
                            exercise.workload === '' &&
                            exercise.soreness === '' &&
                            !clickInfoFeedback
                          ) {
                            updateEvent({cancelFeedback: true});
                          } else {
                            close();
                          }
                        }}
                      />
                    )}

                    {showBtn ? (
                      <CustomButton
                        type={
                          !clickInfoFeedback && checkDisable()
                            ? 'small-disabled2'
                            : 'small-primary'
                        }
                        text={clickInfoFeedback ? 'Ok' : 'Save'}
                        disabled={!clickInfoFeedback && checkDisable()}
                        onPress={() => saveDataFeedback()}
                      />
                    ) : (
                      <CustomButton
                        type={'small-primary'}
                        text={'Got it!'}
                        onPress={() => close()}
                      />
                    )}
                  </View>
                </>
              ) : (
                <View style={styles.icon}>
                  <SimpleLineIcons
                    name="arrow-left"
                    color={Colors.GRAY_100}
                    size={16}
                    style={{top: verticalScale(space_4)}}
                    onPress={() =>
                      updateEvent({
                        showDesc: {
                          show: false,
                          typeDesc: 0,
                          title: '',
                          data: [],
                        },
                      })
                    }
                  />
                  <View style={{flexDirection: 'column'}}>
                    <Text
                      style={[Gstyles.header_20_Green_100, styles.textHeader]}>
                      {Event.showDesc.title}
                    </Text>

                    {Event.showDesc.data.map(item => {
                      return (
                        <View key={Math.random() + ''}>
                          <Text
                            style={[
                              Gstyles.txt_16_bold_Green_100,
                              styles.textHeader2,
                            ]}>
                            {item.title}
                          </Text>
                          <Text style={[Gstyles.txt_13_Gray_200, styles.text]}>
                            {item.desc}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                </View>
              )}
            </View>
          )}
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) =>
    prevProps.show === nextProps.show &&
    prevProps.exercise === nextProps.exercise &&
    prevProps.close === nextProps.close &&
    prevProps.type === nextProps.type &&
    prevProps.idSoreness === nextProps.idSoreness &&
    prevProps.showBtn === nextProps.showBtn &&
    prevProps.clickInfoFeedback === nextProps.clickInfoFeedback,
);
export default FeedbackExercise;

const styles = StyleSheet.create({
  textHeader: {
    textAlign: 'justify',
    paddingHorizontal: scale(space_8),
    paddingBottom: verticalScale(space_20),
  },
  textHeader2: {
    textAlign: 'justify',
    paddingHorizontal: scale(space_8),
    paddingBottom: verticalScale(space_4),
  },
  text: {
    textAlign: 'justify',
    paddingBottom: verticalScale(space_16),
    paddingLeft: scale(space_8),
  },
  mainContent: {
    paddingHorizontal: scale(space_12),
    marginVertical: verticalScale(space_12),
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelSave: {
    flexDirection: 'row',
    marginTop: verticalScale(space_8),
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: scale(space_12),
    width: '95%',
  },
  txtFeedback: {
    fontFamily: fontFamily.regular,
    color: Colors.YELLOW_100,
    textAlign: 'justify',
    fontSize: scale(16),
    fontWeight: '400',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  viewFeedback: {
    backgroundColor: Colors.YELLOW_800,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: '100%',
  },
  mainContainer1: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  icon: {
    flexDirection: 'row',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
});
