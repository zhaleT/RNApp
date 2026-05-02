// ListExercise.tsx - اصلاح کامل
import { StyleSheet, View } from 'react-native';
import React, { memo, useState, useRef } from 'react';
import { Gstyles } from '~/style/Gstyles';
import { Exercise, ScrollViewBlur } from '~/components';
import { heightSize } from '~/constants';
import { ItemStartWorkout, ListExerciseProps } from '~/types/startWorkout';
import { Portal } from 'react-native-portalize';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { Colors } from '~/style';
import { verticalScale, scale } from '~/utils/styles';

const ITEM_HEIGHT = verticalScale(78);

function FloatingExerciseItem({
  item,
  y,
}: {
  item: ItemStartWorkout;
  y: Animated.SharedValue<number>;
}) {
  const animatedStyle = useAnimatedStyle(() => ({
    position: 'absolute',
    left: 20,
    right: 20,
    top: 0,
    transform: [{ translateY: y.value }, { scale: 1.02 }],
    opacity: 0.95,
    zIndex: 9999,
  }));

  return (
    <Animated.View
      style={[styles.floatingItem, animatedStyle]}
      pointerEvents="none"
    >
      <View style={styles.floatingContent}>
        <View style={styles.floatingLeft}>
          <Animated.Text style={styles.floatingIndexText}>
            {(item.index || 0) + 1}
          </Animated.Text>
          <Animated.Text style={styles.floatingExerciseName} numberOfLines={1}>
            {item.name || 'Exercise'}
          </Animated.Text>
        </View>
        {item.group && (
          <View style={styles.floatingGroup}>
            <Animated.Text style={styles.floatingGroupText}>
              {item.group}
            </Animated.Text>
          </View>
        )}
      </View>
    </Animated.View>
  );
}

const ListExercise: React.FC<ListExerciseProps> = memo(
  ({
    data,
    activeExercise,
    move,
    setBlur,
    showMenu,
    rootSetAndRepsScreen,
    missingFeedback,
    dropZoneIndex,
    draggingIndex,
    exerciseIdMove,
    handleDragDrop,
    handleDragStart,
    setExerciseIdMove,
    setDropZoneIndex,
  }) => {
    const [draggingItem, setDraggingItem] = useState<ItemStartWorkout | null>(
      null,
    );
    const scrollViewRef = useRef<any>(null);
    const scrollOffset = useRef(0);
    const itemPositions = useRef<{ [key: string]: number }>({});
    const containerOffsetY = useRef(0);

    const floatingY = useSharedValue(0);

    const pendingDropRef = useRef<{
      dragIndex: number;
      dropIndex: number;
    } | null>(null);
    const dropTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const dragStartedRef = useRef(false);

    const startDrag = (
      item: ItemStartWorkout,
      absoluteY: number,
      itemY: number,
    ) => {
      // جلوگیری از دوباره اجرا شدن
      if (dragStartedRef.current) return;
      dragStartedRef.current = true;

      setDraggingItem(item);
      floatingY.value = absoluteY - containerOffsetY.current;

      handleDragStart(item.index);
    };

    const updateFloatingPosition = (translationY: number, initialY: number) => {
      // این دیگر استفاده نمی‌شود
    };

    const calculateDropIndex = (absoluteY: number): number => {
      if (!draggingItem || draggingIndex === null) return -1;

      // ✅ محاسبه موقعیت در محتوا
      const contentY =
        absoluteY + scrollOffset.current - containerOffsetY.current;

      console.log('📍 Calculate drop:', {
        absoluteY,
        scrollOffset: scrollOffset.current,
        containerOffset: containerOffsetY.current,
        contentY,
      });

      let closestIndex = draggingIndex;
      let minDistance = Infinity;

      data.forEach((item, index) => {
        if (index === draggingIndex) return; // skip خودش

        const itemPos = itemPositions.current[item.id];
        if (itemPos !== undefined) {
          // موقعیت مرکز آیتم
          const itemCenter = itemPos + ITEM_HEIGHT / 2;
          const distance = Math.abs(contentY - itemCenter);

          if (distance < minDistance) {
            minDistance = distance;
            closestIndex = index;
          }
        }
      });

      // اگر بالای آیتم هست، همون index
      // اگر پایین آیتم هست، index + 1
      const targetItemPos = itemPositions.current[data[closestIndex]?.id];
      if (targetItemPos !== undefined) {
        const itemCenter = targetItemPos + ITEM_HEIGHT / 2;
        if (contentY > itemCenter && closestIndex < data.length) {
          closestIndex = closestIndex + 1;
        }
      }

      console.log('📍 Result:', { closestIndex, minDistance });
      return closestIndex;
    };

    const updateHoverPosition = (absoluteY: number) => {
      // ✅ آپدیت موقعیت floating item
      floatingY.value = absoluteY - containerOffsetY.current;

      // محاسبه drop index
      const newIndex = calculateDropIndex(absoluteY);
      if (newIndex !== -1 && newIndex !== dropZoneIndex) {
        console.log('🎯 Update dropZone:', newIndex);
        setDropZoneIndex(newIndex);
      }
    };

    const endDrag = (absoluteY: number) => {
      if (!draggingItem || draggingIndex === null) {
        return;
      }
      dragStartedRef.current = false;

      const finalIndex = calculateDropIndex(absoluteY);
      console.log('🏁 End drag:', { draggingIndex, finalIndex });

      setDraggingItem(null);
      setDropZoneIndex(null);

      if (finalIndex !== -1 && draggingIndex !== finalIndex) {
        const adjustedIndex =
          finalIndex > draggingIndex ? finalIndex - 1 : finalIndex;

        pendingDropRef.current = {
          dragIndex: draggingIndex,
          dropIndex: adjustedIndex,
        };

        console.log('⏳ Drop scheduled:', draggingIndex, '→', adjustedIndex);

        dropTimeoutRef.current = setTimeout(() => {
          if (pendingDropRef.current) {
            console.log('✅ Executing drop');
            handleDragDrop(
              pendingDropRef.current.dragIndex,
              pendingDropRef.current.dropIndex,
            );
            pendingDropRef.current = null;
          }
          dropTimeoutRef.current = null;
        }, 500);
      }
    };

    const onPress = (item: ItemStartWorkout) => {
      return rootSetAndRepsScreen(item);
    };

    React.useEffect(() => {
      return () => {
        if (dropTimeoutRef.current) {
          clearTimeout(dropTimeoutRef.current);
        }
      };
    }, []);

    // ساخت آرایه نمایشی با placeholder
    const displayItems: (
      | ItemStartWorkout
      | { id: string; isPlaceholder: true }
    )[] = [];

    data.forEach((item, index) => {
      if (
        dropZoneIndex !== null &&
        dropZoneIndex === index &&
        draggingIndex !== null &&
        draggingIndex !== index
      ) {
        displayItems.push({
          id: `placeholder-${index}`,
          isPlaceholder: true,
        } as any);
      }

      displayItems.push(item);
    });

    if (
      dropZoneIndex !== null &&
      dropZoneIndex === data.length &&
      draggingIndex !== null
    ) {
      displayItems.push({
        id: 'placeholder-end',
        isPlaceholder: true,
      } as any);
    }

    return (
      <>
        <ScrollViewBlur
          ref={scrollViewRef}
          setBlur={setBlur}
          paddinBottom={heightSize + 80}
          onScroll={e => {
            scrollOffset.current = e.nativeEvent.contentOffset.y;
          }}
          onLayout={e => {
            // ✅ ذخیره offset container
            containerOffsetY.current = e.nativeEvent.layout.y;
          }}
          scrollEventThrottle={16}
        >
          <View style={[Gstyles.CenterContent]}>
            {displayItems.map(exercise => {
              if ('isPlaceholder' in exercise && exercise.isPlaceholder) {
                return (
                  <View key={exercise.id} style={styles.placeholder}>
                    <View style={styles.placeholderInner} />
                  </View>
                );
              }

              const typedExercise = exercise as ItemStartWorkout;
              const isBeingDragged = draggingItem?.id === typedExercise.id;

              return (
                <View
                  key={typedExercise.id}
                  onLayout={e => {
                    itemPositions.current[typedExercise.id] =
                      e.nativeEvent.layout.y;
                  }}
                >
                  <Exercise
                    exercise={typedExercise}
                    isActive={activeExercise?.id === typedExercise.id}
                    onPress={() => onPress(typedExercise)}
                    move={(txt: string) => {
                      move(txt, typedExercise);
                    }}
                    showSet={true}
                    showGroup={false}
                    showIconDetail={false}
                    showMenu={showMenu}
                    isMissingFeedback={missingFeedback.some(
                      p => p.exerciseId === typedExercise.exerciseId,
                    )}
                    setExerciseIdMove={setExerciseIdMove}
                    exerciseIdMove={exerciseIdMove}
                    isBeingDragged={isBeingDragged}
                    onStartDrag={(absoluteY, itemY) => {
                      startDrag(typedExercise, absoluteY, itemY);
                    }}
                    onUpdatePosition={updateFloatingPosition}
                    onUpdateHoverPosition={updateHoverPosition}
                    onEndDrag={endDrag}
                  />
                </View>
              );
            })}
          </View>
        </ScrollViewBlur>

        {draggingItem && (
          <Portal>
            <FloatingExerciseItem
              key={draggingItem.id}
              item={draggingItem}
              y={floatingY}
            />
          </Portal>
        )}
      </>
    );
  },
);

ListExercise.displayName = 'ListExercise';
export default memo(ListExercise);

const styles = StyleSheet.create({
  placeholder: {
    width: '90%',
    marginVertical: verticalScale(4),
    height: verticalScale(70),
    borderRadius: scale(8),
    borderWidth: 2,
    borderColor: Colors.GRAY_100,
    borderStyle: 'dashed',
    backgroundColor: Colors.GRAY_600,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderInner: {
    width: '96%',
    height: '88%',
    borderRadius: scale(6),
    backgroundColor: 'rgba(34, 197, 94, 0.04)',
  },
  floatingItem: {
    backgroundColor: Colors.GRAY_900,
    padding: scale(16),
    borderRadius: scale(8),
    borderWidth: 2,
    borderColor: Colors.GREEN_100,
    shadowColor: Colors.GREEN_100,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 15,
  },
  floatingContent: {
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
    color: Colors.GREEN_100,
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: scale(8),
  },
  floatingExerciseName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    flex: 1,
  },
  floatingGroup: {
    borderWidth: 1,
    borderColor: Colors.GREEN_100,
    paddingVertical: verticalScale(4),
    paddingHorizontal: scale(8),
    borderRadius: 5,
    marginLeft: scale(8),
  },
  floatingGroupText: {
    color: Colors.GREEN_100,
    fontSize: 12,
    fontWeight: '600',
  },
});
