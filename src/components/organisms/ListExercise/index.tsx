import {StyleSheet, View} from 'react-native';
import React, {memo, useCallback, useRef} from 'react';
import {Gstyles} from '~/style/Gstyles';
import {Exercise, ScrollViewBlur} from '~/components';
import {heightSize, space_60} from '~/constants';
import {ItemStartWorkout, ListExerciseProps} from '~/types/startWorkout';
import {DraxProvider, DraxView} from 'react-native-drax';
import {Colors} from '~/style';
import {verticalScale} from '~/utils/styles';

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
    const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

    const onPress = useCallback(
      async (item: ItemStartWorkout) => {
        return rootSetAndRepsScreen(item);
      },
      [rootSetAndRepsScreen],
    );

    const handleDragOver = useCallback(
      (event: any) => {
        if (debounceTimeout.current) {
          clearTimeout(debounceTimeout.current);
        }
        const indexItem = Math.max(
          0,
          Math.min(
            Math.floor((event.receiver.receiveOffset.y - 100) / 70),
            data.length,
          ),
        );
        debounceTimeout.current = setTimeout(() => {
          setDropZoneIndex(indexItem);
        }, 100);
      },
      [data.length, setDropZoneIndex],
    );

    const handleDragDropWrapper = useCallback(
      (draggedIndex: number) => {
        if (dropZoneIndex !== null) {
          setDropZoneIndex(null);
          handleDragDrop(draggedIndex, dropZoneIndex);
        }
      },
      [dropZoneIndex, handleDragDrop, setDropZoneIndex],
    );

    return (
      <DraxProvider>
        <ScrollViewBlur setBlur={setBlur} paddinBottom={heightSize + 80}>
          <DraxView
            draggable={false}
            longPressDelay={50}
            dragReleasedStyle={styles.dragging}
            onReceiveDragOver={event => {
              handleDragOver(event);
            }}
            onReceiveDragDrop={event => {
              const draggedIndex = event.dragged.payload.index;
              handleDragDropWrapper(draggedIndex);
            }}
            onDragEnd={event => {
              const draggedIndex = event.dragged.payload.index;
              if (draggingIndex === draggedIndex) {
                setDropZoneIndex(null);
              }
            }}
            receptive={true}
            hitSlop={{top: 15, bottom: 15, left: 15, right: 15}}>
            <View style={[Gstyles.CenterContent]}>
              {data.map((exercise, index) => {
                const isDropZone = dropZoneIndex === index;
                const isDragging = draggingIndex === index;

                return (
                  <React.Fragment key={`${exercise.id}-${index}`}>
                    {isDropZone &&
                      draggingIndex !== null &&
                      draggingIndex !== index && (
                        <View style={styles.placeholderContainer}>
                          <View style={styles.placeholderContent} />
                        </View>
                      )}
                    <DraxView
                      draggable={exerciseIdMove === exercise.id}
                      longPressDelay={50}
                      dragReleasedStyle={styles.dragging}
                      dragPayload={{type: 'exercise', index}}
                      onDragStart={() => handleDragStart(index)}
                      onDragEnd={event => {
                        const draggedIndex = event.dragged.payload.index;
                        if (draggingIndex === draggedIndex) {
                          setDropZoneIndex(null);
                        }
                      }}
                      receptive={true}
                      hitSlop={{top: 15, bottom: 15, left: 15, right: 15}}
                      style={isDragging ? styles.dragging : undefined}>
                      <Exercise
                        exercise={exercise}
                        isActive={activeExercise?.id === exercise.id}
                        onPress={() => onPress(exercise)}
                        move={(txt: string) => move(txt, exercise)}
                        showSet={true}
                        showGroup={false}
                        showIconDetail={false}
                        showMenu={showMenu}
                        isMissingFeedback={missingFeedback.some(
                          p => p.exerciseId === exercise.exerciseId,
                        )}
                        setExerciseIdMove={setExerciseIdMove}
                        exerciseIdMove={exerciseIdMove}
                      />
                    </DraxView>
                  </React.Fragment>
                );
              })}

              {/* Drop zone انتهایی جداگانه */}
              {draggingIndex !== null && dropZoneIndex === data.length && (
                <View style={styles.placeholderContainer}>
                  <View style={styles.placeholderContent} />
                </View>
              )}
            </View>
          </DraxView>
        </ScrollViewBlur>
      </DraxProvider>
    );
  },
  (prevProps, nextProps) =>
    prevProps.activeExercise === nextProps.activeExercise &&
    prevProps.data === nextProps.data &&
    prevProps.showMenu === nextProps.showMenu &&
    prevProps.setBlur === nextProps.setBlur &&
    prevProps.move === nextProps.move &&
    prevProps.rootSetAndRepsScreen === nextProps.rootSetAndRepsScreen &&
    prevProps.missingFeedback === nextProps.missingFeedback &&
    prevProps.exerciseIdMove === nextProps.exerciseIdMove &&
    prevProps.draggingIndex === nextProps.draggingIndex &&
    prevProps.dropZoneIndex === nextProps.dropZoneIndex &&
    prevProps.handleDragDrop === nextProps.handleDragDrop &&
    prevProps.handleDragStart === nextProps.handleDragStart &&
    prevProps.setExerciseIdMove === nextProps.setExerciseIdMove &&
    prevProps.setDropZoneIndex === nextProps.setDropZoneIndex,
);

ListExercise.displayName = 'ListExercise';
export default ListExercise;

const styles = StyleSheet.create({
  placeholderContainer: {
    width: '90%',
    marginVertical: 5,
    ...Gstyles.shadowL2T1,
  },
  placeholderContent: {
    height: verticalScale(space_60),
    ...Gstyles.shadowL1T1,
  },
  dragging: {
    opacity: 0.5,
    transform: [{scale: 1.05}],
    shadowColor: Colors.GRAY_900,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
  },
});
