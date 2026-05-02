import { StyleSheet, View } from 'react-native';
import React, { memo } from 'react';
import { scale, verticalScale } from '~/utils/styles';
import FastImage from 'react-native-fast-image';
import { ContainerCardMain } from '~/components';
import { space_12, space_4, space_52, space_68, space_8 } from '~/constants';
import { Gstyles } from '~/style/Gstyles';
import { StartedWorkoutCardProps } from '~/types/startWorkout';

const Exercise: React.FC<StartedWorkoutCardProps> = memo(
  ({
    iconSource,
    isActive,
    onPress,
    children,
    isMissingFeedback,
    backgroundColor,
  }) => {
    return (
      <View style={[Gstyles.mainCard]}>
        <ContainerCardMain
          isActive={isActive}
          onPress={() => onPress()}
          isMissingFeedback={isMissingFeedback}
          backgroundColor={backgroundColor}
        >
          <View style={[Gstyles.flexDirectionRow, styles.contentCard]}>
            <View style={styles.SideBySide}>
              <FastImage
                style={styles.imageStyle}
                resizeMode={FastImage.resizeMode.contain}
                source={iconSource}
              />
              <View style={[styles.TopToBottom, styles.content]}>
                {children}
              </View>
            </View>
          </View>
        </ContainerCardMain>
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.iconSource === nextProps.iconSource &&
    prevProps.isActive === nextProps.isActive &&
    prevProps.onPress === nextProps.onPress,
);
export default Exercise;

const styles = StyleSheet.create({
  contentCard: {
    paddingHorizontal: scale(space_4),
    paddingVertical: verticalScale(space_4),
    height: verticalScale(space_68),
  },
  content: { paddingLeft: scale(space_4) },
  SideBySide: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    width: '100%',
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_8),
  },
  TopToBottom: {
    justifyContent: 'center',
    width: '100%',
    flex: 1,
  },
  imageStyle: {
    height: scale(space_52),
    width: scale(space_52),
    paddingRight: scale(space_8),
  },
});
