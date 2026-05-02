// MesocycleList.tsx - نسخه نهایی
import React, { useState, useRef, useEffect, memo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Portal } from 'react-native-portalize';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { MesocycleCard } from '~/components';
import { PlusSvg } from '~/assets/icons';
import { Gstyles } from '~/style/Gstyles';
import { scale, verticalScale } from '~/utils/styles';
import { Colors } from '~/style';
import {
  space_12,
  space_16,
  space_8,
  space_64,
  headerSize,
  space_4,
} from '~/constants';
import { MesocycleDataListProps } from '~/types/mesocycle';
import { groupBy } from '~/functions';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const LIST_WIDTH = scale(330);
const ITEM_HEIGHT = verticalScale(70);
const LIST_GAP = scale(12);
const AUTO_SCROLL_THRESHOLD = 60;
const SCROLL_SPEED = 15;

const Footer = memo(({ addDay }: { addDay: () => void }) => {
  return (
    <View style={styles.addNewItem}>
      <TouchableOpacity onPress={addDay}>
        <PlusSvg />
      </TouchableOpacity>
      <Text style={[Gstyles.txt_16_bold_Green_100]}>Add more days</Text>
    </View>
  );
});

// FloatingExerciseItem کامل
function FloatingExerciseItem({
  item,
  x,
  y,
  progressions,
}: {
  item: any;
  x: Animated.SharedValue<number>;
  y: Animated.SharedValue<number>;
  progressions: any[];
}) {
  const isPrimary =
    item?.groupEx && progressions
      ? progressions.find((p: { group: string }) => p.group === item.groupEx)
          ?.primary
      : true;

  const animatedStyle = useAnimatedStyle(() => ({
    position: 'absolute',
    left: 0,
    top: 0,
    transform: [
      { translateX: x.value },
      { translateY: y.value },
      { scale: 1.1 },
    ],
    opacity: 0.9,
  }));

  return (
    <Animated.View
      style={[styles.floatingItem, animatedStyle]}
      pointerEvents="none"
    >
      <View style={styles.floatingMain}>
        <View style={styles.floatingLeft}>
          <Text style={styles.floatingIndexText}>{(item.index || 0) + 1}</Text>
          <Text style={styles.floatingExerciseName} numberOfLines={1}>
            {item.exerciseName || item.groupEx || 'Exercise'}
          </Text>
        </View>

        {item.groupEx && (
          <View style={styles.floatingGroup}>
            <Text style={styles.floatingGroupText}>{item.groupEx}</Text>
          </View>
        )}

        {!isPrimary && (
          <View style={{ marginLeft: scale(4) }}>
            <Text style={{ color: '#fff', fontSize: 12 }}>⚡</Text>
          </View>
        )}

        <View style={styles.floatingBadge}>
          <Text style={styles.badgeText}>✋</Text>
        </View>
      </View>
    </Animated.View>
  );
}

const MesocycleList: React.FC<MesocycleDataListProps> = memo(
  ({
    data,
    changeDay,
    addMasocycleGroup,
    clicExercise,
    progressions,
    preview,
    addDay,
    deletedItem,
    changeSortItem,
  }) => {
    const [dayItems, setDayItems] = useState<any[]>([]);

    useEffect(() => {
      const sortData = data.sort((a, b) => a.id - b.id);
      const groupDay = groupBy(sortData, 'indexDay');
      const arrDays = Object.keys(groupDay);

      let itemsArr: any[] = [];
      for (let index = 0; index < arrDays.length; index++) {
        const element = arrDays[index];
        let itemsData: any[] = [];

        groupDay[element]?.forEach((elementG: any, indexEx: number) => {
          itemsData.push({
            groupEx: elementG.groupEx,
            exerciseId: elementG.exerciseId,
            exerciseName: elementG.exerciseName,
            id: elementG.id,
            equipmentId: elementG.equipmentId,
            index: indexEx,
            indexDay: elementG.indexDay,
          });
        });

        const currentDay = sortData.find(
          (p: { indexDay: number }) => p.indexDay.toString() === arrDays[index],
        );

        itemsArr.push({
          id: Number(currentDay?.id.toString().slice(0, 1)),
          day: currentDay?.day,
          items: itemsData,
        });
      }

      const itemsArrSort = itemsArr.sort((a, b) => a.id - b.id);
      setDayItems(itemsArrSort);
    }, [data, addMasocycleGroup]);

    const scrollViewRef = useRef<ScrollView>(null);
    const [isDraggingList, setIsDraggingList] = useState(false);
    const [draggingItem, setDraggingItem] = useState<{
      item: any;
      fromListId: string;
    } | null>(null);
    const [hoverState, setHoverState] = useState<{
      listId: string;
      index: number;
    } | null>(null);

    const autoScrollInterval = useRef<NodeJS.Timeout | null>(null);
    const currentScrollX = useRef(0);
    const scrollOffsetX = useSharedValue(0);
    const floatingX = useSharedValue(0);
    const floatingY = useSharedValue(0);

    const handleAutoScroll = (absoluteX: number, isDragging: boolean) => {
      if (!isDragging) {
        if (autoScrollInterval.current) {
          clearInterval(autoScrollInterval.current);
          autoScrollInterval.current = null;
        }
        return;
      }

      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current);
        autoScrollInterval.current = null;
      }

      if (absoluteX < AUTO_SCROLL_THRESHOLD) {
        autoScrollInterval.current = setInterval(() => {
          currentScrollX.current = Math.max(
            0,
            currentScrollX.current - SCROLL_SPEED,
          );
          scrollOffsetX.value = currentScrollX.current;
          scrollViewRef.current?.scrollTo({
            x: currentScrollX.current,
            animated: false,
          });
        }, 16);
      } else if (absoluteX > SCREEN_WIDTH - AUTO_SCROLL_THRESHOLD) {
        autoScrollInterval.current = setInterval(() => {
          currentScrollX.current += SCROLL_SPEED;
          scrollOffsetX.value = currentScrollX.current;
          scrollViewRef.current?.scrollTo({
            x: currentScrollX.current,
            animated: false,
          });
        }, 16);
      }
    };

    useEffect(() => {
      return () => {
        if (autoScrollInterval.current) {
          clearInterval(autoScrollInterval.current);
        }
      };
    }, []);

    const moveItemBetweenListsAtIndex = (
      item: any,
      fromListId: string,
      toListId: string,
      atIndex: number,
    ) => {
      const newDayItems = dayItems.map(list => {
        if (list.id.toString() === fromListId) {
          return {
            ...list,
            items: list.items.filter((i: any) => i.id !== item.id),
          };
        }
        if (list.id.toString() === toListId) {
          const newItems = [...list.items];
          newItems.splice(atIndex, 0, item);
          return {
            ...list,
            items: newItems.map((it: any, idx: number) => ({
              ...it,
              index: idx,
              indexDay: list.id,
              id: parseInt(`${list.id}${idx}`),
            })),
          };
        }
        return list;
      });

      setDayItems(newDayItems);
      changeSortItem(newDayItems);
    };

    const swapLists = (index1: number, index2: number) => {
      const newDayItems = [...dayItems];
      [newDayItems[index1], newDayItems[index2]] = [
        newDayItems[index2],
        newDayItems[index1],
      ];

      const updated = newDayItems.map((item, idx) => ({
        ...item,
        id: idx + 1,
        items: item.items.map((ex: any) => ({
          ...ex,
          indexDay: idx + 1,
          id: parseInt(`${idx + 1}${ex.index}`),
        })),
      }));

      setDayItems(updated);
      changeSortItem(updated);
    };

    const startItemDrag = (
      item: any,
      fromListId: string,
      x: number,
      y: number,
    ) => {
      setDraggingItem({ item, fromListId });
      floatingX.value = x - LIST_WIDTH / 2;
      floatingY.value = y - ITEM_HEIGHT / 2;
    };

    const updateFloatingPosition = (x: number, y: number) => {
      floatingX.value = x;
      floatingY.value = y;
    };

    const updateHoverPosition = (absoluteX: number, absoluteY: number) => {
      if (!draggingItem) return;

      const pointerPositionInScroll = absoluteX + scrollOffsetX.value;

      for (let i = 0; i < dayItems.length; i++) {
        const listLeft = LIST_GAP + i * (LIST_WIDTH + LIST_GAP);
        const listRight = listLeft + LIST_WIDTH;

        if (
          pointerPositionInScroll >= listLeft &&
          pointerPositionInScroll <= listRight
        ) {
          if (dayItems[i].id.toString() !== draggingItem.fromListId) {
            const HEADER_HEIGHT = verticalScale(120);
            const ITEM_WITH_MARGIN = ITEM_HEIGHT + verticalScale(8);
            const floatingItemCenterY = floatingY.value + ITEM_HEIGHT / 2;
            const relativeY = floatingItemCenterY - HEADER_HEIGHT;

            const hoverIndex = Math.max(
              0,
              Math.floor(relativeY / ITEM_WITH_MARGIN),
            );
            const clampedIndex = Math.min(hoverIndex, dayItems[i].items.length);

            setHoverState({
              listId: dayItems[i].id.toString(),
              index: clampedIndex,
            });
            return;
          }
        }
      }

      setHoverState(null);
    };

    const endItemDrag = (absoluteX: number, absoluteY: number) => {
      if (!draggingItem) return;

      const pointerPositionInScroll = absoluteX + scrollOffsetX.value;
      let targetListId: string | null = null;
      let dropIndex = 0;

      for (let i = 0; i < dayItems.length; i++) {
        const listLeft = LIST_GAP + i * (LIST_WIDTH + LIST_GAP);
        const listRight = listLeft + LIST_WIDTH;

        if (
          pointerPositionInScroll >= listLeft &&
          pointerPositionInScroll <= listRight
        ) {
          if (dayItems[i].id.toString() !== draggingItem.fromListId) {
            targetListId = dayItems[i].id.toString();

            const HEADER_HEIGHT = verticalScale(120);
            const ITEM_WITH_MARGIN = ITEM_HEIGHT + verticalScale(8);
            const floatingItemCenterY = floatingY.value + ITEM_HEIGHT / 2;
            const relativeY = floatingItemCenterY - HEADER_HEIGHT;

            dropIndex = Math.max(0, Math.floor(relativeY / ITEM_WITH_MARGIN));
            dropIndex = Math.min(dropIndex, dayItems[i].items.length);
          }
          break;
        }
      }

      if (targetListId) {
        moveItemBetweenListsAtIndex(
          draggingItem.item,
          draggingItem.fromListId,
          targetListId,
          dropIndex,
        );
      }

      setHoverState(null);
      setDraggingItem(null);
    };

    const onItemsChange = (listId: string, newItems: any[]) => {
      const updated = dayItems.map(list =>
        list.id.toString() === listId ? { ...list, items: newItems } : list,
      );

      setDayItems(updated);
      changeSortItem(updated);
    };

    return (
      <View style={styles.container}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEnabled={!draggingItem && !isDraggingList}
          contentContainerStyle={styles.scrollViewContent}
          onScroll={e => {
            currentScrollX.current = e.nativeEvent.contentOffset.x;
            scrollOffsetX.value = e.nativeEvent.contentOffset.x;
          }}
          scrollEventThrottle={16}
        >
          {dayItems &&
            dayItems.map((dayItem, index) => (
              <MesocycleCard
                key={dayItem.id}
                item={dayItem}
                listIndex={index}
                totalLists={dayItems.length}
                allLists={dayItems}
                scrollOffsetX={scrollOffsetX}
                draggingItemId={draggingItem?.item.id}
                hoverIndex={
                  hoverState?.listId === dayItem.id.toString()
                    ? hoverState.index
                    : null
                }
                deletedItem={deletedItem}
                changeDay={changeDay}
                addMasocycleGroup={addMasocycleGroup}
                clicExercise={clicExercise}
                progressions={progressions}
                preview={preview}
                onListDragStateChange={setIsDraggingList}
                onSwapWithList={targetIndex => swapLists(index, targetIndex)}
                onAutoScroll={handleAutoScroll}
                onStartItemDrag={(item, x, y) =>
                  startItemDrag(item, dayItem.id.toString(), x, y)
                }
                onEndItemDrag={endItemDrag}
                onUpdateFloatingPosition={updateFloatingPosition}
                onUpdateHoverPosition={updateHoverPosition}
                onItemsChange={onItemsChange}
              />
            ))}

          <Footer addDay={addDay} />
        </ScrollView>

        {draggingItem && (
          <Portal>
            <FloatingExerciseItem
              item={draggingItem.item}
              x={floatingX}
              y={floatingY}
              progressions={progressions}
            />
          </Portal>
        )}
      </View>
    );
  },
);

export default MesocycleList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: verticalScale(space_8),
  },
  scrollViewContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: scale(space_12),
  },
  addNewItem: {
    width: scale(311),
    borderRadius: scale(10),
    borderColor: Colors.GRAY_100,
    borderStyle: 'dashed',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScale(550),
    marginHorizontal: scale(space_12),
    marginTop: verticalScale(headerSize - 20),
    paddingBottom: verticalScale(space_64),
    marginBottom: verticalScale(space_16),
  },
  floatingItem: {
    backgroundColor: Colors.GRAY_900,
    padding: scale(16),
    borderRadius: scale(8),
    borderWidth: 2,
    borderColor: Colors.Green_100,
    width: scale(300),
    height: ITEM_HEIGHT,
    shadowColor: Colors.Green_100,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 9999,
  },
  floatingMain: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  floatingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  floatingIndexText: {
    color: Colors.GRAY_400,
    fontSize: 13,
    marginRight: scale(8),
    fontWeight: 'bold',
  },
  floatingExerciseName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    flex: 1,
  },
  floatingGroup: {
    borderWidth: 1,
    borderColor: Colors.Green_100,
    paddingVertical: verticalScale(2),
    paddingHorizontal: scale(4),
    borderRadius: 5,
    marginRight: scale(8),
  },
  floatingGroupText: {
    color: Colors.Green_100,
    fontSize: 12,
  },
  floatingBadge: {
    backgroundColor: '#FFC107',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 14,
  },
});
