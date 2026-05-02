// MesocycleCard.tsx - نسخه نهایی
import React, { memo, useEffect, useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  ScrollView,
} from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
  useAnimatedReaction,
  withTiming,
} from 'react-native-reanimated';
import { scale, verticalScale } from '~/utils/styles';
import { Colors } from '~/style';
import { TrashSvg } from '~/assets/icons';
import { Dropdown } from 'react-native-element-dropdown';
import { MesocycleCardItems } from '~/components';
import { ContainerCardMain } from '~/components';
import {
  daysMasocycle,
  headerSize,
  space_12,
  space_16,
  space_4,
  space_8,
} from '~/constants';
import { Gstyles } from '~/style/Gstyles';

const ITEM_HEIGHT = verticalScale(70);

interface MesocycleCardProps {
  item: any;
  listIndex: number;
  totalLists: number;
  allLists: any[];
  scrollOffsetX: Animated.SharedValue<number>;
  draggingItemId?: string;
  hoverIndex: number | null;
  deletedItem: (item: any, isDay: boolean) => void;
  changeDay: (item: any, val: string) => void;
  addMasocycleGroup: (id: number) => void;
  clicExercise: (val: string, id: number, exerciseId: string | null) => void;
  progressions: any[];
  preview: boolean;
  onListDragStateChange: (isDragging: boolean) => void;
  onSwapWithList: (targetIndex: number) => void;
  onAutoScroll: (absoluteX: number, isDragging: boolean) => void;
  onStartItemDrag: (item: any, pageX: number, pageY: number) => void;
  onEndItemDrag: (absoluteX: number, absoluteY: number) => void;
  onUpdateFloatingPosition?: (x: number, y: number) => void;
  onUpdateHoverPosition?: (absoluteX: number, absoluteY: number) => void;
  onItemsChange?: (listId: string, newItems: any[]) => void;
}

const MesocycleCard: React.FC<MesocycleCardProps> = memo(
  ({
    item,
    listIndex,
    totalLists,
    allLists,
    scrollOffsetX,
    draggingItemId,
    hoverIndex,
    deletedItem,
    changeDay,
    addMasocycleGroup,
    clicExercise,
    progressions,
    preview,
    onListDragStateChange,
    onSwapWithList,
    onAutoScroll,
    onStartItemDrag,
    onEndItemDrag,
    onUpdateFloatingPosition,
    onUpdateHoverPosition,
    onItemsChange,
  }) => {
    const LIST_WIDTH_VALUE = scale(330);
    const LIST_GAP_VALUE = scale(16);

    const [data, setData] = useState(item?.items || []);
    const [reorderHoverIndex, setReorderHoverIndex] = useState<number | null>(
      null,
    );

    const verticalScrollRef = useRef<ScrollView>(null);
    const verticalAutoScrollInterval = useRef<NodeJS.Timeout | null>(null);
    const currentScrollY = useRef(0);

    const translateX = useSharedValue(0);
    const isListDragging = useSharedValue(false);
    const targetListIndex = useSharedValue(-1);
    const initialAbsoluteX = useSharedValue(0);
    const initialScrollOffset = useSharedValue(0);

    useEffect(() => {
      if (!item?.items) return;
      setData(
        item.items.map((d: any, index: number) => ({
          ...d,
          key: `item-${index}`,
        })),
      );
    }, [item?.items]);

    // Auto-scroll عمودی
    const handleVerticalAutoScroll = (translateY: number) => {
      if (verticalAutoScrollInterval.current) {
        clearInterval(verticalAutoScrollInterval.current);
        verticalAutoScrollInterval.current = null;
      }

      const THRESHOLD = verticalScale(80);
      const SCROLL_SPEED = 8;

      if (translateY < -THRESHOLD) {
        verticalAutoScrollInterval.current = setInterval(() => {
          currentScrollY.current = Math.max(
            0,
            currentScrollY.current - SCROLL_SPEED,
          );
          verticalScrollRef.current?.scrollTo({
            y: currentScrollY.current,
            animated: false,
          });
        }, 16);
      } else if (translateY > THRESHOLD) {
        verticalAutoScrollInterval.current = setInterval(() => {
          currentScrollY.current += SCROLL_SPEED;
          verticalScrollRef.current?.scrollTo({
            y: currentScrollY.current,
            animated: false,
          });
        }, 16);
      }
    };

    const stopVerticalAutoScroll = () => {
      if (verticalAutoScrollInterval.current) {
        clearInterval(verticalAutoScrollInterval.current);
        verticalAutoScrollInterval.current = null;
      }
    };

    useEffect(() => {
      return () => {
        stopVerticalAutoScroll();
      };
    }, []);

    const detectTargetListIndex = (currentTranslateX: number): number => {
      'worklet';

      const thisListCenterInScroll =
        LIST_GAP_VALUE +
        listIndex * (LIST_WIDTH_VALUE + LIST_GAP_VALUE) +
        LIST_WIDTH_VALUE / 2 +
        currentTranslateX;

      for (let i = 0; i < totalLists; i++) {
        if (i === listIndex) continue;

        const targetListCenter =
          LIST_GAP_VALUE +
          i * (LIST_WIDTH_VALUE + LIST_GAP_VALUE) +
          LIST_WIDTH_VALUE / 2;
        const distance = Math.abs(thisListCenterInScroll - targetListCenter);

        if (distance < LIST_WIDTH_VALUE * 0.7) {
          return i;
        }
      }

      return -1;
    };

    useAnimatedReaction(
      () => {
        if (!isListDragging.value) return -1;
        return detectTargetListIndex(translateX.value);
      },
      index => {
        targetListIndex.value = index;
      },
    );

    const longPress = Gesture.LongPress()
      .minDuration(200)
      .enabled(!preview)
      .onStart(e => {
        isListDragging.value = true;
        initialAbsoluteX.value = e.absoluteX;
        initialScrollOffset.value = scrollOffsetX.value;
        runOnJS(onListDragStateChange)(true);
      });

    const panGesture = Gesture.Pan()
      .manualActivation(true)
      .onTouchesDown((_, state) => {
        if (isListDragging.value) {
          state.activate();
        } else {
          state.fail();
        }
      })
      .onUpdate(e => {
        if (isListDragging.value) {
          const currentScrollDelta =
            scrollOffsetX.value - initialScrollOffset.value;
          const absoluteDeltaX = e.absoluteX - initialAbsoluteX.value;
          translateX.value = absoluteDeltaX + currentScrollDelta;
          runOnJS(onAutoScroll)(e.absoluteX, true);
        }
      })
      .onEnd(() => {
        isListDragging.value = false;
        runOnJS(onListDragStateChange)(false);
        runOnJS(onAutoScroll)(0, false);

        if (
          targetListIndex.value !== -1 &&
          targetListIndex.value !== listIndex
        ) {
          runOnJS(onSwapWithList)(targetListIndex.value);
        }

        translateX.value = withSpring(0);
        targetListIndex.value = -1;
      });

    const composedGesture = Gesture.Simultaneous(longPress, panGesture);

    const listAnimatedStyle = useAnimatedStyle(() => ({
      transform: [
        { translateX: translateX.value },
        { scale: withTiming(isListDragging.value ? 1.05 : 1) },
        {
          rotate: withTiming(
            isListDragging.value
              ? translateX.value > 0
                ? '2deg'
                : '-2deg'
              : '0deg',
          ),
        },
      ],
      zIndex: isListDragging.value ? 998 : 0,
    }));

    const headerAnimatedStyle = useAnimatedStyle(() => ({
      backgroundColor: withTiming(
        targetListIndex.value !== -1
          ? Colors.GRAY_600
          : isListDragging.value
          ? Colors.GRAY_700
          : Colors.GRAY_1100,
      ),
    }));

    const currentItems = data && Array.isArray(data) ? [...data] : [];

    if (
      hoverIndex !== null &&
      hoverIndex !== undefined &&
      currentItems.length > 0
    ) {
      currentItems.splice(hoverIndex, 0, { id: 'placeholder-between' });
    }

    if (
      reorderHoverIndex !== null &&
      reorderHoverIndex !== undefined &&
      currentItems.length > 0
    ) {
      currentItems.splice(reorderHoverIndex, 0, { id: 'placeholder-reorder' });
    }

    if (!item || !data) {
      return null;
    }

    return (
      <Animated.View style={[styles.listWrapper, listAnimatedStyle]}>
        <ContainerCardMain
          disable
          width={330}
          backgroundColor={Colors.GRAY_1100}
        >
          <GestureDetector gesture={composedGesture}>
            <Animated.View style={[styles.viewMainDay, headerAnimatedStyle]}>
              <View style={styles.dropdownContainer}>
                <Dropdown
                  onChange={itemDrop => {
                    changeDay(item, itemDrop.value);
                  }}
                  data={daysMasocycle}
                  value={daysMasocycle?.find(p => p.label === item.day)?.value}
                  labelField="label"
                  valueField="value"
                  searchPlaceholder="Search"
                  itemTextStyle={Gstyles.txt_13_Gray_200}
                  selectedTextStyle={Gstyles.txt_20_bold_Gray_100}
                  disable={preview}
                />
              </View>
              {!preview && (
                <TouchableOpacity onPress={() => deletedItem(item, true)}>
                  <TrashSvg danger={true} />
                </TouchableOpacity>
              )}
            </Animated.View>
          </GestureDetector>

          <View style={styles.listContainer}>
            <ScrollView
              ref={verticalScrollRef}
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={true}
              nestedScrollEnabled
              scrollEnabled={!isListDragging.value}
              bounces={true}
              onScroll={e => {
                currentScrollY.current = e.nativeEvent.contentOffset.y;
              }}
              scrollEventThrottle={16}
            >
              {currentItems.map((currentItem, displayIndex) => {
                const isPlaceholder =
                  currentItem.id === 'placeholder-between' ||
                  currentItem.id === 'placeholder-reorder';

                if (isPlaceholder) {
                  return (
                    <View
                      key={currentItem.id}
                      style={[
                        styles.placeholder,
                        currentItem.id === 'placeholder-reorder' &&
                          styles.placeholderReorder,
                      ]}
                    />
                  );
                }

                const originalIndex = data.findIndex(
                  (d: any) => d.id === currentItem.id,
                );

                return (
                  <MesocycleCardItems
                    key={currentItem.id}
                    item={currentItem}
                    itemIndex={originalIndex}
                    totalItems={data.length}
                    listId={item.id}
                    isBeingDragged={draggingItemId === currentItem.id}
                    deleteItemData={() => deletedItem(currentItem, false)}
                    clicExercise={() => {
                      clicExercise(
                        currentItem.groupEx,
                        currentItem.id,
                        currentItem.exerciseId,
                      );
                    }}
                    progressions={progressions}
                    preview={preview || data.length === 1}
                    onStartDrag={(x, y) => {
                      onStartItemDrag(currentItem, x, y);
                    }}
                    onEndDrag={onEndItemDrag}
                    onAutoScroll={onAutoScroll}
                    onUpdatePosition={onUpdateFloatingPosition}
                    onUpdateHoverPosition={onUpdateHoverPosition}
                    onReorder={(from, to) => {
                      setReorderHoverIndex(null);

                      const newItems = [...data];
                      const [movedItem] = newItems.splice(from, 1);
                      newItems.splice(to, 0, movedItem);

                      const updated = newItems.map((it, idx) => ({
                        ...it,
                        index: idx,
                        indexDay: item.id,
                        id: parseInt(`${item.id}${idx}`),
                      }));

                      setData(updated);

                      if (onItemsChange) {
                        onItemsChange(item.id.toString(), updated);
                      }
                    }}
                    onReorderHover={hoverIdx => {
                      setReorderHoverIndex(hoverIdx);
                    }}
                    onVerticalAutoScroll={handleVerticalAutoScroll}
                    onStopVerticalAutoScroll={stopVerticalAutoScroll}
                  />
                );
              })}
            </ScrollView>

            <TouchableOpacity
              style={[Gstyles.CenterContent, styles.addButton]}
              onPress={() =>
                addMasocycleGroup(
                  item.items && item.items.length > 0
                    ? Number(item.items[0].id)
                    : 0,
                )
              }
            >
              {!preview && (
                <Text style={[Gstyles.txt_16_bold_Green_100]}>
                  {'+ Add muscle group'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </ContainerCardMain>
      </Animated.View>
    );
  },
);

export default MesocycleCard;

const styles = StyleSheet.create({
  listWrapper: {
    flexDirection: 'row',
    paddingTop: verticalScale(headerSize - 20),
    paddingHorizontal: scale(space_4),
  },
  viewMainDay: {
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: Colors.GRAY_600,
    borderBottomWidth: 1,
    flexDirection: 'row',
    paddingVertical: verticalScale(space_8),
    paddingHorizontal: scale(space_16),
  },
  listContainer: {
    alignItems: 'center',
    height: verticalScale(510),
    justifyContent: 'flex-start',
  },
  dropdownContainer: {
    width: '45%',
    zIndex: 2,
  },
  addButton: {
    marginBottom: verticalScale(space_12),
    zIndex: 1,
  },
  placeholder: {
    height: ITEM_HEIGHT,
    marginBottom: verticalScale(space_8),
    marginHorizontal: scale(space_4),
    borderRadius: scale(8),
    borderWidth: 2,
    borderColor: Colors.GREEN_100,
    borderStyle: 'dashed',
    backgroundColor: Colors.GRAY_700,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: Colors.GREEN_100,
    fontWeight: 'bold',
    fontSize: 13,
  },
  placeholderReorder: {
    borderColor: Colors.GRAY_500,
    backgroundColor: Colors.GRAY_800,
  },
});
