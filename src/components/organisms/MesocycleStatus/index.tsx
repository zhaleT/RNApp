import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {memo} from 'react';
import {CustomButton, MesocycleStatusChart} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_20, space_4, space_8} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {ArrowSvg} from '~/assets/icons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Modal from 'react-native-modal';
import {BlurView} from '@react-native-community/blur';
import {useMesocycleStatus} from '~/hooks/useStartWrokout';

interface MesocycleStatusProps {
  show: boolean;
  userMesocycleId: string;
  close: any;
}
const MesocycleStatus: React.FC<MesocycleStatusProps> = memo(
  (props: MesocycleStatusProps) => {
    const {
      showMuscleGroup,
      setShowMuscleGroup,
      loading,
      activeUserMesocycle,
      activeUserMesocycleDays,
      activeUserMesocycleExercises,
    } = useMesocycleStatus(props.userMesocycleId);
    return (
      <View style={styles.main}>
        <Modal
          isVisible={props.show}
          backdropOpacity={0}
          animationIn={'bounceIn'}
          animationOut={'bounceOut'}
          animationInTiming={150}
          animationOutTiming={75}
          style={styles.mainModal}>
          <View style={Gstyles.shadowL2T1}>
            <View
              style={[
                {
                  backgroundColor: Colors.WHITE,
                },
                Gstyles.shadowL1T1,
              ]}>
              {!loading && (
                <>
                  {!showMuscleGroup ? (
                    <View style={styles.mainContainer}>
                      <Text style={Gstyles.header_20_Green_100}>
                        Mesocycle summary
                      </Text>
                      <Text
                        style={[
                          Gstyles.txt_16_Green_100,
                          {marginTop: verticalScale(space_12)},
                        ]}>
                        {activeUserMesocycle?.name}
                      </Text>

                      <View style={[styles.view, styles.borderBottom]}>
                        <Text style={[Gstyles.txt_14_Gray_100]}>
                          Workouts Completed
                        </Text>
                        <Text style={[Gstyles.txt_14_Gray_100]}>
                          {`${
                            activeUserMesocycleDays.filter(p => p.endTime)
                              .length
                          } / ${activeUserMesocycleDays.length}`}
                        </Text>
                      </View>
                      <View style={styles.viewDate}>
                        <Text style={[Gstyles.txt_16_bold_Green_100]}>
                          Stats
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => {
                          setShowMuscleGroup(!showMuscleGroup);
                        }}
                        style={[styles.view]}>
                        <Text style={[Gstyles.txt_14_Gray_100]}>
                          Muscle groups
                        </Text>

                        <ArrowSvg />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <View style={styles.mainContainer}>
                      <TouchableOpacity
                        style={styles.centerText}
                        onPress={() => {
                          setShowMuscleGroup(!showMuscleGroup);
                        }}>
                        <SimpleLineIcons
                          name="arrow-left"
                          color={Colors.GRAY_100}
                          size={14}
                          onPress={() => setShowMuscleGroup(!showMuscleGroup)}
                        />
                        <Text
                          style={[
                            Gstyles.txt_14_Gray_100,
                            {marginLeft: scale(space_8)},
                          ]}>
                          Mesocycle summary
                        </Text>
                      </TouchableOpacity>

                      <MesocycleStatusChart
                        activeUserMesocycle={activeUserMesocycle}
                        activeUserMesocycleExercises={
                          activeUserMesocycleExercises
                        }
                      />
                    </View>
                  )}
                </>
              )}
              <View style={styles.viewBtn}>
                <CustomButton
                  type="small-primary"
                  text={'Close'}
                  onPress={() => props.close()}
                />
              </View>
            </View>
          </View>
        </Modal>
        <BlurView style={styles.blurView} blurType={'light'} />
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.close === nextProps.close &&
    prevProps.show === nextProps.show &&
    prevProps.userMesocycleId === nextProps.userMesocycleId,
);
export default MesocycleStatus;
const styles = StyleSheet.create({
  mainModal: {width: '96%', right: scale(12), marginBottom: verticalScale(100)},
  mainContainer: {
    alignItems: 'flex-start',
    marginVertical: verticalScale(space_20),
    paddingHorizontal: scale(space_8),
    width: '100%',
  },
  viewDate: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtn: {
    flexDirection: 'row',
    width: '95%',
    justifyContent: 'flex-end',
    marginBottom: verticalScale(space_20),
  },
  view: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginVertical: verticalScale(space_12),
  },
  centerText: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: verticalScale(space_20),
  },
  viewChart: {
    width: '70%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: scale(space_4),
  },
  viewWeek: {
    width: '100%',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    borderBottomColor: Colors.GRAY_500,
    borderBottomWidth: 0.2,
    paddingBottom: verticalScale(space_4),
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    zIndex: 999,
    flex: 1,
  },
  main: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    zIndex: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  borderBottom: {
    marginVertical: verticalScale(space_12),
    borderBottomColor: Colors.GRAY_600,
    borderBottomWidth: 0.5,
    paddingBottom: verticalScale(space_8),
  },
});
