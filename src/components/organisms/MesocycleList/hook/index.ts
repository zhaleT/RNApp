import {useState, useRef, useCallback, useEffect} from 'react';
import {Dimensions} from 'react-native';
import {groupBy} from '~/functions';
import {
  CreateMesocycleItemProps,
  DraggedItemProps,
  MesocycleListProps,
} from '~/types/mesocycle';
const WINDOW_WIDTH = Dimensions.get('window').width;
const SCROLL_SPEED = 15;
const SCROLL_THRESHOLD = 100;
const ITEM_HEIGHT = 70;

const useMesocycleList = ({
  data,
  addMasocycleGroup,
  changeSortItem,
}: {
  data: CreateMesocycleItemProps[];
  addMasocycleGroup: (id: number) => void;
  changeSortItem: (datas: MesocycleListProps[]) => void;
}) => {
  const scrollViewRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedItem, setDraggedItem] = useState<DraggedItemProps | null>(null);
  const [draggedCard, setDraggedCard] = useState(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [scrollViewWidth, setScrollViewWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [dayItems, setDayItems] = useState<MesocycleListProps[]>();
  useEffect(() => {
    const sortData = data.sort((a, b) => a.id - b.id);
    const groupDay = groupBy(sortData, 'indexDay');
    const arrDays = Object.keys(groupDay);

    let itemsArr: any[] = [];
    for (let index = 0; index < arrDays.length; index++) {
      const element = arrDays[index];
      let itemsData: CreateMesocycleItemProps[] = [];
      groupDay[element]?.forEach(
        (elementG: CreateMesocycleItemProps, indexEx: number) => {
          itemsData.push({
            groupEx: elementG.groupEx,
            exerciseId: elementG.exerciseId,
            exerciseName: elementG.exerciseName,
            id: elementG.id,
            equipmentId: elementG.equipmentId,
            index: indexEx,
            indexDay: elementG.indexDay,
          });
        },
      );
      const currentDay = sortData.find(
        (p: {indexDay: number}) => p.indexDay.toString() === arrDays[index],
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
  const autoScroll = useCallback(
    dragX => {
      if (!isDragging || !scrollViewRef.current) {
        return;
      }

      const scrollLeft = dragX < SCROLL_THRESHOLD;
      const scrollRight = dragX > WINDOW_WIDTH - SCROLL_THRESHOLD;

      if (!scrollLeft && !scrollRight) {
        return;
      }

      const newOffset = scrollLeft
        ? Math.max(0, scrollOffset - SCROLL_SPEED)
        : Math.min(contentWidth - scrollViewWidth, scrollOffset + SCROLL_SPEED);

      scrollViewRef.current.scrollTo({
        x: newOffset,
        animated: false,
      });

      requestAnimationFrame(() => autoScroll(dragX));
    },
    [isDragging, scrollOffset, contentWidth, scrollViewWidth],
  );
  const handleDrop = useCallback(
    (sourceListId, targetListId) => {
      const sourceListIndex = dayItems.findIndex(p => p.id == sourceListId);
      const targetListIndex = dayItems.findIndex(p => p.id == targetListId);

      let newLists: MesocycleListProps[] = dayItems;
      dayItems[sourceListIndex].items.splice(draggedItem.index, 1);

      dayItems[targetListIndex].items.splice(dropTargetIndex, 0, draggedItem);

      newLists[targetListIndex].items = dayItems[targetListIndex].items.map(
        (item, index) => {
          return {...item, index};
        },
      );
      if (sourceListIndex != targetListIndex) {
        newLists[sourceListIndex].items = dayItems[sourceListIndex].items.map(
          (item, index) => {
            return {...item, index};
          },
        );
      }

      setIsDragging(false);
      setDraggedItem(null);
      setDropTargetIndex(null);
      changeSortItem(newLists);
      return Object.values(newLists); // Return the updated lists
    },
    [dayItems, draggedItem, dropTargetIndex, changeSortItem],
  );
  const handleDropCard = useCallback(
    (sourceListId: number, targetListId: number) => {
      const cards = dayItems.filter(p => p.id !== 'placeholder');
      const sourceIndex = cards.findIndex(item => item.id === sourceListId);
      const targetIndex = cards.findIndex(item => item.id === targetListId);

      if (sourceIndex !== -1 && targetIndex !== -1) {
        [cards[sourceIndex], cards[targetIndex]] = [
          cards[targetIndex],
          cards[sourceIndex],
        ];

        const newDayItems = cards.map((item, index) => {
          return {...item, id: index + 1};
        });
        changeSortItem(newDayItems);
      }
    },
    [changeSortItem, dayItems],
  );
  const calculateDropIndex = useCallback(
    (dropPosition: number, itemsLength: number) => {
      return Math.max(
        0,
        Math.min(Math.floor(dropPosition / ITEM_HEIGHT), itemsLength),
      );
    },
    [],
  );

  const onDragItemStart = useCallback(
    (item: DraggedItemProps, listId: number, index: number) => {
      setIsDragging(true);
      setDraggedItem({
        ...item,
        sourceListId: listId,
        sourceIndex: index,
        type: 'item',
      });
    },
    [],
  );
  const onDragCardStart = useCallback(
    (listData: MesocycleListProps, listId: number, index: number) => {
      // setIsDragging(true);
      setDraggedCard({
        listData,
        listId,
        index,
      });
    },
    [],
  );
  const onDragEnd = useCallback(() => {
    setIsDragging(false);
    setDraggedItem(null);
    setDraggedCard(null);
    setDropTargetIndex(null);
    // Remove any remaining placeholders
    const updatedItems = dayItems.filter(item => item.id !== 'placeholder');
    setDayItems(updatedItems);
  }, [dayItems]);

  const onReceiveDragOver = useCallback(
    (event: any, listData: MesocycleListProps) => {
      if (!draggedItem || !isDragging) {
        return;
      }

      const newIndex = calculateDropIndex(
        event.receiver.receiveOffset.y - 200,
        listData.items.length,
      );
      setDropTargetIndex(newIndex);
      setDraggedItem(item => {
        const newLists = {...item};
        newLists.targetListId = listData.id;
        return newLists;
      });
    },
    [calculateDropIndex, draggedItem, isDragging],
  );
  const onReceiveDragDrop = useCallback(
    (event: any, listData: MesocycleListProps) => {
      const {dragged} = event;
      if (dragged?.payload) {
        const {sourceListId} = dragged.payload;
        handleDrop(sourceListId, listData.id);
      }
    },
    [handleDrop],
  );
  const onReceiveDragCardDrop = useCallback(
    (event: any, listData: MesocycleListProps) => {
      const {dragged} = event;
      if (!dragged?.payload || !draggedCard) return;

      const sourceListId = dragged.payload.listId;
      const targetListId = listData.id;

      // Remove placeholder
      const updatedItems = dayItems.filter(item => item.id !== 'placeholder');
      setDayItems(updatedItems);

      // Handle the actual card swap
      if (sourceListId !== targetListId) {
        const cards = [...updatedItems];
        const sourceIndex = cards.findIndex(item => item.id === sourceListId);
        const targetIndex = cards.findIndex(item => item.id === targetListId);

        if (sourceIndex !== -1 && targetIndex !== -1) {
          // Swap the cards
          [cards[sourceIndex], cards[targetIndex]] = [
            cards[targetIndex],
            cards[sourceIndex],
          ];

          // Update IDs and related data
          const newDayItems = cards.map((item, index) => ({
            ...item,
            id: index + 1,
            items: item.items.map(exercise => ({
              ...exercise,
              indexDay: index + 1,
              id: parseInt(`${index + 1}${exercise.index}`),
            })),
          }));

          setDraggedCard(null);
          setIsDragging(false);
          changeSortItem(newDayItems);
        }
      }
    },
    [dayItems, draggedCard, changeSortItem],
  );

  return {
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
  };
};

export default useMesocycleList;
