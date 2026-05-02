// MesocycleCardItems.tsx - نسخه نهایی
import React, { memo, useCallback } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  Platform,
} from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { scale, verticalScale } from '~/utils/styles';
import { Colors } from '~/style';
import { QuestionHelpSvg, TrashSvg } from '~/assets/icons';
import { Gstyles } from '~/style/Gstyles';
import { space_28, space_4, space_40, space_48, space_8 } from '~/constants';
import FastImage from 'react-native-fast-image';
import { PaginateTwoSvg } from '~/assets/icons';

const RNFS = require('react-native-fs');
const ITEM_HEIGHT = verticalScale(70);
const LIST_WIDTH_VALUE = scale(330);
const PADDING_VALUE = scale(24);

interface MesocycleCardItemsProps {
  item: any;
  itemIndex: number;
  totalItems: number;
  listId: string;
  isBeingDragged: boolean;
  deleteItemData: () => void;
  clicExercise: () => void;
  progressions: any[];
  preview: boolean;
  onStartDrag: (pageX: number, pageY: number) => void;
  onEndDrag: (absoluteX: number, absoluteY: number) => void;
  onAutoScroll: (absoluteX: number, isDragging: boolean) => void;
  onUpdatePosition?: (x: number, y: number) => void;
  onUpdateHoverPosition?: (absoluteX: number, absoluteY: number) => void;
  onReorder: (from: number, to: number) => void;
  onReorderHover?: (hoveredIndex: number | null) => void;
  onVerticalAutoScroll?: (translateY: number) => void;
  onStopVerticalAutoScroll?: () => void;
}

const ViewSelectList = memo(
  ({
    item,
    progressions,
    preview,
    clicExercise,
  }: {
    item: any;
    progressions: any[];
    preview: boolean;
    clicExercise: () => void;
  }) => {
    const isPrimary =
      item?.groupEx && progressions
        ? progressions.find((p: { group: string }) => p.group === item.groupEx)
            ?.primary
        : true;

    const getImage = useCallback((equipmentId: number) => {
      return {
        uri:
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${equipmentId}.webp`,
      };
    }, []);

    return (
      <View style={{ flexDirection: 'row' }}>
        <View>
          {item.equipmentId ? (
            <FastImage
              style={styles.ImageStle}
              resizeMode={FastImage.resizeMode.contain}
              source={getImage(item.equipmentId)}
            />
          ) : (
            <View style={{ top: verticalScale(space_4), left: scale(space_4) }}>
              <QuestionHelpSvg
                color={Colors.GRAY_500}
                width={scale(space_48).toString()}
                height={verticalScale(space_48).toString()}
              />
            </View>
          )}
        </View>
        <View style={styles.viewItem}>
          <View style={[Gstyles.flexDirectionRow, Gstyles.CenterContent]}>
            <Text
              style={[
                Gstyles.txt_13_Gray_400,
                { marginRight: verticalScale(space_4) },
              ]}
            >
              {(item.index || 0) + 1}
            </Text>
            <TouchableOpacity
              disabled={preview}
              onPress={() => !preview && clicExercise()}
            >
              {!item.exerciseName ? (
                <Text style={Gstyles.txt_13_Gray_400}>Choose an exercise</Text>
              ) : (
                <Text numberOfLines={1} style={[Gstyles.txt_13_bold_Green_100]}>
                  {item.exerciseName &&
                    (item.exerciseName.length < 35
                      ? item.exerciseName
                      : item.exerciseName.substring(0, 35) + '...')}
                </Text>
              )}
            </TouchableOpacity>
          </View>
          <View
            style={[
              Gstyles.flexDirectionRow,
              Gstyles.CenterContent,
              { height: verticalScale(space_28) },
            ]}
          >
            {item.groupEx && (
              <View style={styles.viewGroup}>
                <Text style={Gstyles.txt_12_Green_100}>{item.groupEx}</Text>
              </View>
            )}
            {!isPrimary && (
              <View style={{ marginHorizontal: verticalScale(space_8) }}>
                <PaginateTwoSvg />
              </View>
            )}
          </View>
        </View>
      </View>
    );
  },
);

const MesocycleCardItems: React.FC<MesocycleCardItemsProps> = memo(
  ({
    item,
    itemIndex,
    totalItems,
    isBeingDragged,
    deleteItemData,
    clicExercise,
    progressions,
    preview,
    onStartDrag,
    onEndDrag,
    onAutoScroll,
    onUpdatePosition,
    onUpdateHoverPosition,
    onReorder,
    onReorderHover,
    onVerticalAutoScroll,
    onStopVerticalAutoScroll,
  }) => {
    const translateY = useSharedValue(0);
    const isReordering = useSharedValue(false);
    const inPortalMode = useSharedValue(false);
    const lastAutoScrollTime = useSharedValue(0);
    const targetReorderIndex = useSharedValue(-1);

    const gesture = Gesture.Pan()
      .enabled(!preview)
      .minDistance(5)
      .activateAfterLongPress(300)
      .onUpdate(e => {
        if (!inPortalMode.value && Math.abs(e.translationX) > 40) {
          inPortalMode.value = true;
          isReordering.value = false;
          runOnJS(onStartDrag)(e.absoluteX, e.absoluteY);
        }

        if (inPortalMode.value) {
          const newX = e.absoluteX - (LIST_WIDTH_VALUE - PADDING_VALUE) / 2;
          const newY = e.absoluteY - ITEM_HEIGHT / 2;

          if (onUpdatePosition) {
            runOnJS(onUpdatePosition)(newX, newY);
          }

          if (onUpdateHoverPosition) {
            runOnJS(onUpdateHoverPosition)(e.absoluteX, e.absoluteY);
          }

          const now = Date.now();
          if (now - lastAutoScrollTime.value > 100) {
            lastAutoScrollTime.value = now;
            runOnJS(onAutoScroll)(e.absoluteX, true);
          }
          return;
        }

        // Reorder
        if (Math.abs(e.translationY) > 3) {
          isReordering.value = true;
          translateY.value = e.translationY;

          const newIndex = Math.round(itemIndex + e.translationY / ITEM_HEIGHT);
          const clampedIndex = Math.max(0, Math.min(totalItems - 1, newIndex));
          targetReorderIndex.value = clampedIndex;

          if (onReorderHover && clampedIndex !== itemIndex) {
            runOnJS(onReorderHover)(clampedIndex);
          }

          // Auto-scroll عمودی
          if (onVerticalAutoScroll) {
            runOnJS(onVerticalAutoScroll)(e.translationY);
          }
        }
      })
      .onEnd(e => {
        if (onReorderHover) {
          runOnJS(onReorderHover)(null);
        }

        if (onStopVerticalAutoScroll) {
          runOnJS(onStopVerticalAutoScroll)();
        }

        if (inPortalMode.value) {
          runOnJS(onAutoScroll)(0, false);
          runOnJS(onEndDrag)(e.absoluteX, e.absoluteY);

          isReordering.value = false;
          inPortalMode.value = false;
          translateY.value = withSpring(0);
          return;
        }

        if (
          isReordering.value &&
          targetReorderIndex.value !== -1 &&
          targetReorderIndex.value !== itemIndex
        ) {
          runOnJS(onReorder)(itemIndex, targetReorderIndex.value);
        }

        isReordering.value = false;
        inPortalMode.value = false;
        targetReorderIndex.value = -1;
        translateY.value = withSpring(0);
      });

    const itemStyle = useAnimatedStyle(() => ({
      transform: [
        { translateY: translateY.value },
        { scale: isReordering.value || isBeingDragged ? 1.08 : 1 },
      ],
      opacity: isBeingDragged ? 0.5 : isReordering.value ? 0.85 : 1,
    }));

    const bgStyle = useAnimatedStyle(() => ({
      backgroundColor: Colors.GRAY_900,
    }));

    return (
      <GestureDetector gesture={gesture}>
        <Animated.View style={[styles.mainConatiner, bgStyle, itemStyle]}>
          <View style={styles.main}>
            <ViewSelectList
              item={item}
              progressions={progressions}
              preview={preview}
              clicExercise={clicExercise}
            />
            <View style={styles.viewTrag}>
              {!preview && (
                <TouchableOpacity onPress={() => deleteItemData()}>
                  <TrashSvg danger={true} />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </Animated.View>
      </GestureDetector>
    );
  },
);

export default MesocycleCardItems;

const styles = StyleSheet.create({
  mainConatiner: {
    alignItems: 'center',
    borderColor: Colors.GRAY_600,
    borderWidth: 1,
    height: verticalScale(70),
    width: '100%',
    flexDirection: 'row',
    paddingTop: verticalScale(space_8),
    paddingHorizontal: scale(space_4),
  },
  main: {
    flexDirection: 'row',
    width: '95%',
    justifyContent: 'space-between',
  },
  viewTrag: {
    justifyContent: 'center',
  },
  ImageStle: {
    marginRight: scale(space_8),
    height: verticalScale(space_40),
    width: scale(space_40),
  },
  viewGroup: {
    borderWidth: 1,
    borderColor: Colors.GRAY_500,
    paddingVertical: verticalScale(2),
    paddingHorizontal: scale(space_4),
    borderRadius: 5,
  },
  viewItem: {
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
});
