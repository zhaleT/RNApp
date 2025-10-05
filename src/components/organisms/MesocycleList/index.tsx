import {DraxProvider, DraxScrollView, DraxView} from 'react-native-drax';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {memo} from 'react';
import {MesocycleCard} from '~/components';
import {scale, verticalScale} from '~/utils/styles';
import {
  headerSize,
  space_12,
  space_16,
  space_4,
  space_64,
  space_8,
} from '~/constants';
import useMesocycleList from './hook';
import {MesocycleDataListProps, MesocycleItemProps} from '~/types/mesocycle';
import {Colors} from '~/style';
import {PlusSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';

const ITEM_HEIGHT = 70;
const Footer = memo(({addDay}: {addDay: () => void}) => {
  return (
    <View style={[styles.addNewItem]}>
      <TouchableOpacity onPress={addDay}>
        <PlusSvg />
      </TouchableOpacity>
      <Text style={[Gstyles.txt_16_bold_Green_100]}>Add more days</Text>
    </View>
  );
});
const RenderList = memo(
  ({
    listData,
    index,
    isDragging,
    draggedItem,
    dropTargetIndex,
    changeDay,
    addMasocycleGroup,
    clicExercise,
    progressions,
    preview,
    handleDrop,
    autoScroll,
    onDragItemStart,
    onDragEnd,
    onReceiveDragOver,
    onReceiveDragDrop,
    deletedItem,
    onDragCardStart,
    onReceiveDragCardDrop,
  }: MesocycleItemProps) => {
    const currentItems = [...listData.items];
    if (
      isDragging &&
      draggedItem &&
      dropTargetIndex !== null &&
      listData.id === draggedItem.targetListId
    ) {
      currentItems.splice(dropTargetIndex, 0, {id: 'placeholder'});
    }

    return (
      <DraxView
        key={listData.id}
        longPressDelay={200}
        draggable={!isDragging && !preview}
        payload={{
          type: 'list',
          listId: listData.id,
          item: listData,
        }}
        style={[styles.cardContainer]}
        onDragStart={() => {
          onDragCardStart(listData, Number(listData.id), index);
        }}
        onDragEnd={onDragEnd}
        receptive={true}
        receivingStyle={
          !isDragging && {
            width: scale(310),
            backgroundColor: Colors.GRAY_600,
            height: verticalScale(550),
            top: verticalScale(headerSize - 20),
            paddingHorizontal: scale(space_4),
            borderRadius: scale(10),
          }
        }
        onReceiveDragOver={event => {
          if (event.dragged.payload.type === 'item') {
            onReceiveDragOver(event, listData);
          }
        }}
        onReceiveDragDrop={event => {
          if (event.dragged.payload.type === 'item') {
            onReceiveDragDrop(event, listData);
          }
          if (event.dragged.payload.type === 'list') {
            onReceiveDragCardDrop(event, listData);
          }
        }}>
        <MesocycleCard
          item={listData}
          deletedItem={deletedItem}
          changeDay={changeDay}
          addMasocycleGroup={addMasocycleGroup}
          clicExercise={clicExercise}
          progressions={progressions}
          preview={preview}
          currentItems={currentItems}
          ITEM_HEIGHT={ITEM_HEIGHT}
          handleDrop={handleDrop}
          autoScroll={autoScroll}
          draggedItem={draggedItem}
          onDragStart={(item, listId) => {
            onDragItemStart(item, listId, index);
          }}
          onDragEnd={onDragEnd}
        />
      </DraxView>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.addMasocycleGroup === nextProps.addMasocycleGroup &&
      prevProps.autoScroll === nextProps.autoScroll &&
      prevProps.changeDay === nextProps.changeDay &&
      prevProps.clicExercise === nextProps.clicExercise &&
      prevProps.deletedItem === nextProps.deletedItem &&
      prevProps.draggedItem === nextProps.draggedItem &&
      prevProps.handleDrop === nextProps.handleDrop &&
      prevProps.index === nextProps.index &&
      prevProps.isDragging === nextProps.isDragging &&
      prevProps.listData === nextProps.listData &&
      prevProps.onDragEnd === nextProps.onDragEnd &&
      prevProps.onReceiveDragDrop === nextProps.onReceiveDragDrop &&
      prevProps.onReceiveDragOver === nextProps.onReceiveDragOver &&
      prevProps.preview === nextProps.preview &&
      prevProps.progressions === nextProps.progressions &&
      prevProps.dropTargetIndex === nextProps.dropTargetIndex &&
      prevProps.onDragItemStart === nextProps.onDragItemStart
    );
  },
);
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
  }: MesocycleDataListProps) => {
    const {
      dayItems,
      scrollViewRef,
      setContentWidth,
      setScrollViewWidth,
      setScrollOffset,
      onDragItemStart,
      onDragEnd,
      onReceiveDragOver,
      onReceiveDragDrop,
      isDragging,
      draggedItem,
      dropTargetIndex,
      handleDrop,
      autoScroll,
      onDragCardStart,
      onReceiveDragCardDrop,
    } = useMesocycleList({
      data,
      addMasocycleGroup,
      changeSortItem,
    });
    return (
      <DraxProvider>
        <View style={styles.container}>
          {dayItems && (
            <DraxScrollView
              ref={scrollViewRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.scrollViewContent}
              onContentSizeChange={width => setContentWidth(width)}
              onLayout={event =>
                setScrollViewWidth(event.nativeEvent.layout.width)
              }
              onScroll={event => {
                setScrollOffset(event.nativeEvent.contentOffset.x);
              }}
              scrollEventThrottle={32}>
              {dayItems.map((item, index) => {
                return (
                  <>
                    <RenderList
                      key={item.id}
                      listData={item}
                      index={index}
                      isDragging={isDragging}
                      draggedItem={draggedItem}
                      dropTargetIndex={dropTargetIndex}
                      changeDay={changeDay}
                      addMasocycleGroup={addMasocycleGroup}
                      clicExercise={clicExercise}
                      progressions={progressions}
                      preview={preview}
                      handleDrop={handleDrop}
                      autoScroll={autoScroll}
                      onDragItemStart={onDragItemStart}
                      onDragEnd={onDragEnd}
                      onReceiveDragOver={onReceiveDragOver}
                      onReceiveDragDrop={onReceiveDragDrop}
                      deletedItem={deletedItem}
                      onDragCardStart={onDragCardStart}
                      onReceiveDragCardDrop={onReceiveDragCardDrop}
                    />
                  </>
                );
              })}
              <Footer addDay={addDay} />
            </DraxScrollView>
          )}
        </View>
      </DraxProvider>
    );
  },
  (props, nextProps) => {
    return (
      props.data === nextProps.data &&
      props.deletedItem === nextProps.deletedItem &&
      props.changeDay === nextProps.changeDay &&
      props.addMasocycleGroup === nextProps.addMasocycleGroup &&
      props.changeSortItem === nextProps.changeSortItem &&
      props.clicExercise === nextProps.clicExercise &&
      props.loading === nextProps.loading &&
      props.progressions === nextProps.progressions &&
      props.preview === nextProps.preview &&
      props.addDay === nextProps.addDay
    );
  },
);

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
  cardContainer: {
    zIndex: 1,
  },
  draggingList: {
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
    overflow: 'hidden',
  },
});

export default MesocycleList;
