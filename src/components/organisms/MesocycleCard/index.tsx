import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  ScrollView,
} from 'react-native';
import React, {memo, useEffect, useState} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {TrashSvg} from '~/assets/icons';
import {Dropdown} from 'react-native-element-dropdown';
import {MesocycleCardItems, ContainerCardMain} from '~/components';
import {
  daysMasocycle,
  headerSize,
  space_12,
  space_16,
  space_4,
  space_8,
} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {DraxView} from 'react-native-drax';
import {
  DraggedItemProps,
  MesocycleCardProps,
  MesocycleListProps,
} from '~/types/mesocycle';

const MesocycleCard: React.FC<MesocycleCardProps> = memo(
  ({
    item,
    deletedItem,
    changeDay,
    addMasocycleGroup,
    clicExercise,
    progressions,
    preview,
    currentItems,
    ITEM_HEIGHT,
    autoScroll,
    draggedItem,
    onDragStart,
    onDragEnd,
  }: MesocycleCardProps) => {
    const [data, setData] = useState(item?.items);
    useEffect(() => {
      const items = item?.items;
      setData(
        items.map((d, index) => ({
          ...d,
          key: `item-${index}`,
        })),
      );
    }, [item?.items]);
    const renderItem = React.useCallback(
      (itemDarg: DraggedItemProps, index: number, list: MesocycleListProps) => {
        return (
          <DraxView
            key={itemDarg.id}
            style={[
              styles.dragItem,
              draggedItem?.type === 'item' &&
                draggedItem?.id === itemDarg.id &&
                styles.dragging,
            ]}
            draggable={!preview}
            longPressDelay={150}
            payload={{
              type: 'item',
              sourceListId: list.id,
              sourceIndex: index,
              item: itemDarg,
            }}
            onDragStart={() => {
              onDragStart(itemDarg, Number(list.id));
            }}
            onDragEnd={onDragEnd}
            onDrag={({dragAbsoluteX}) => {
              autoScroll(dragAbsoluteX);
            }}>
            <MesocycleCardItems
              deleteItemData={() => deletedItem(itemDarg, false)}
              item={itemDarg}
              clicExercise={() => {
                clicExercise(
                  itemDarg.groupEx,
                  itemDarg.id,
                  itemDarg.exerciseId,
                );
              }}
              progressions={progressions}
              preview={preview || data.length === 1}
            />
          </DraxView>
        );
      },
      [
        draggedItem?.type,
        draggedItem?.id,
        preview,
        onDragEnd,
        progressions,
        data.length,
        onDragStart,
        autoScroll,
        deletedItem,
        clicExercise,
      ],
    );

    return (
      <View key={item.id} style={styles.listWrapper}>
        <ContainerCardMain
          disable
          width={330}
          backgroundColor={Colors.GRAY_1100}>
          <View style={[styles.viewMainDay]}>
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
          </View>
          <DraxView
            id={item.id.toString()}
            style={styles.listContainer}
            receivingStyle={styles.receiving}
            receptive={true}>
            <ScrollView
              showsVerticalScrollIndicator={true}
              contentContainerStyle={styles.scrollViewContent}>
              {currentItems.map((currentItem, index) =>
                currentItem.id === 'placeholder' ? (
                  <View
                    key="placeholder"
                    style={[
                      styles.placeholder,
                      {
                        backgroundColor: Colors.GRAY_700,
                        height: ITEM_HEIGHT,
                      },
                    ]}
                  />
                ) : (
                  renderItem(currentItem, index, item)
                ),
              )}
            </ScrollView>
            <TouchableOpacity
              style={[Gstyles.CenterContent, styles.addButton]}
              onPress={() =>
                addMasocycleGroup(
                  item.items.length > 0 ? Number(item.items[0].id) : 0,
                )
              }>
              {!preview && (
                <Text style={[Gstyles.txt_16_bold_Green_100]}>
                  {'+ Add muscle group'}
                </Text>
              )}
            </TouchableOpacity>
          </DraxView>
        </ContainerCardMain>
      </View>
    );
  },
  (props, nextProps) => {
    return (
      props.item === nextProps.item &&
      props.deletedItem === nextProps.deletedItem &&
      props.changeDay === nextProps.changeDay &&
      props.addMasocycleGroup === nextProps.addMasocycleGroup &&
      props.clicExercise === nextProps.clicExercise &&
      props.progressions === nextProps.progressions &&
      props.preview === nextProps.preview &&
      props.currentItems === nextProps.currentItems &&
      props.ITEM_HEIGHT === nextProps.ITEM_HEIGHT &&
      props.handleDrop === nextProps.handleDrop &&
      props.autoScroll === nextProps.autoScroll &&
      props.draggedItem === nextProps.draggedItem &&
      props.onDragStart === nextProps.onDragStart &&
      props.onDragEnd === nextProps.onDragEnd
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
  viewMain: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  viewMainDay: {
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: Colors.GRAY_600,
    borderBottomWidth: 1,
    flexDirection: 'row',
    // width: '92%',
    paddingVertical: verticalScale(space_8),
    paddingHorizontal: scale(space_16),
  },
  listContainer: {
    alignItems: 'center',
    height: verticalScale(510),
    justifyContent: 'flex-start',
  },
  receiving: {
    borderColor: Colors.GRAY_700,
    borderWidth: 2,
    backgroundColor: Colors.GRAY_900,
  },
  placeholder: {
    backgroundColor: Colors.GRAY_700,
    elevation: 0,
  },

  scrollViewContent: {
    flexGrow: 1, // Ensure the content can grow
  },
  dragItem: {
    width: '100%',
    marginBottom: verticalScale(space_8),
  },
  dropdownContainer: {
    width: '45%',
    zIndex: 2,
  },
  addButton: {
    marginBottom: verticalScale(space_12),
    zIndex: 1,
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
