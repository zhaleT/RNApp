import React, {memo} from 'react';
import {View, StyleSheet, Text, ScrollView} from 'react-native';
import FastImage from 'react-native-fast-image';
import {ContainerCardMain, SetsRIR} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {Gstyles} from '~/style/Gstyles';
import {space_60, space_8} from '~/constants';
import {ExerciseCardProps} from '~/types/previewWorkout';

const ExerciseCard: React.FC<ExerciseCardProps> = memo(
  ({
    children,
    iconSource,
    modelInput,
    onLine,
    sets = 0,
    fromPrev = false,
    group,
    isGenerateSets,
  }) => {
    return (
      <View style={[Gstyles.mainCard]}>
        <ContainerCardMain disable={true}>
          <View style={[Gstyles.flexDirectionRow, Gstyles.contentCard]}>
            {iconSource && (
              <FastImage
                style={styles.ImageStle}
                resizeMode={FastImage.resizeMode.contain}
                source={iconSource}
              />
            )}
            <View>
              {onLine ? (
                <View style={styles.TopToBottom}>{children}</View>
              ) : (
                <>
                  <ScrollView
                    style={[
                      modelInput ? {height: verticalScale(110)} : {},
                      {flexGrow: 1},
                    ]}
                    nestedScrollEnabled={true}>
                    <View style={styles.TopToBottom}>{children}</View>
                  </ScrollView>
                </>
              )}
              <View>
                {(fromPrev && sets && sets !== 0) || isGenerateSets ? (
                  <SetsRIR sets={sets} group={group} />
                ) : (
                  <Text style={Gstyles.txt_10_Red}>
                    this exercise has not been programed yet
                  </Text>
                )}
              </View>
            </View>
          </View>
        </ContainerCardMain>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  TopToBottom: {
    width: scale(240),
    justifyContent: 'center',
  },
  ImageStle: {
    marginRight: scale(space_8),
    height: verticalScale(space_60),
    width: scale(space_60),
  },
});
export default ExerciseCard;
