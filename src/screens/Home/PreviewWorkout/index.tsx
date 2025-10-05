// screens/PreviewWorkout/index.tsx
import React, {memo} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  CustomButton,
  ListExerciseCard,
  SkeletonPreviewWorkout,
  HeaderComponent,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import {useWorkoutData} from '~/hooks/usePreviewWorkout';
import {RouteParams} from '~/types/previewWorkout';
import {verticalScale, scale} from '~/utils/styles';
import {heightSize, space_32, space_40} from '~/constants';

// Content Component
const PreviewWorkoutScreen: React.FC<{route: {params: RouteParams}}> = memo(
  ({route}) => {
    const {loaded, data, setIsBlur, isBlur, startWorkout} = useWorkoutData(
      route.params,
    );

    const {fromHome, name} = route.params;

    return (
      <ImageBackground>
        <HeaderComponent isBack={true} namePage={name} sideBar={true} />
        {loaded && data?.length > 0 ? (
          <ListExerciseCard
            exercises={data}
            setBlur={setIsBlur}
            paddinBottom={heightSize + 10}
          />
        ) : (
          <SkeletonPreviewWorkout />
        )}
        {fromHome && (
          <View style={styles.startContinueBtn}>
            <CustomButton
              type="small-attention"
              text={data.some(p => p.start) ? 'Continue' : 'Start'}
              onPress={startWorkout}
            />
          </View>
        )}
        {isBlur && <BlurViewHeader />}
      </ImageBackground>
    );
  },
  (prevProps, nextProps) =>
    prevProps.route.params.fromHome === nextProps.route.params.fromHome &&
    prevProps.route.params.name === nextProps.route.params.name &&
    prevProps.route.params.previewWorkout.id ===
      nextProps.route.params.previewWorkout.id,
);

// Add display names
PreviewWorkoutScreen.displayName = 'PreviewWorkoutScreen';
const styles = StyleSheet.create({
  startContinueBtn: {
    position: 'absolute',
    bottom: verticalScale(space_32),
    right: scale(space_40),
  },
});
export default PreviewWorkoutScreen;
