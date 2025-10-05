import {weeklyChekinModel} from '~/store/weeklyChekin/weeklyChekinSlice';
import React, {useCallback, useState} from 'react';
import {Animated} from 'react-native';
import {verticalScale} from '~/utils/styles';
import {months} from '~/constants';
import {useSelector} from 'react-redux';
import {fromatDateMonth} from '~/functions';
import {getDatadb} from '~/services/sqllite/db';
import {table} from '~/services/supabase/tableName';
import {RootState} from '~/store';
import {
  DataItemProps,
  HeightItemsProps,
  ItemImageProps,
} from '~/types/progressPic';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';

export const useProgressPic = () => {
  const forceRender = new Animated.Value(0);
  const [showList, setShowList] = useState(false);
  const [dataItems, setDataItems] = useState<DataItemProps[]>([]);
  const [isScroll, setIsScroll] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [itemHeader, setItemHeader] = useState<DataItemProps | null>(null);
  const [itemHeights, setItemHeights] = useState<HeightItemsProps[]>([]);
  const [selectImage, setSelectImage] = useState<ItemImageProps[]>([]);
  const [userMesocycleAll, setUserMesocycleAll] = useState<
    userMesocycleModel[]
  >([]);

  const [weeklyChekindData, setWeeklyChekindData] = useState<
    weeklyChekinModel[]
  >([]);
  const [filter, setFilter] = useState<{
    dateStart: string;
    dateEnd: string;
    goal: number[];
  }>({
    dateStart: '',
    dateEnd: '',
    goal: [],
  });
  const userSetting = useSelector((state: RootState) => state?.user?.value);
  const onboardingDietdData = useSelector(
    (state: RootState) => state?.onboardingDiet?.value,
  );
  const userMesocycle = useSelector(
    (state: RootState) => state?.userMesocycle.value,
  );

  const formatDate = useCallback((date: string) => {
    return date.split('-')[0] + '-' + date.split('-')[1];
  }, []);
  const isFirstRender = React.useRef(false);
  React.useEffect(() => {
    const handleData = async () => {
      const weeklyCheckins = await getDatadb(`${table.weekly_checkin}`, null);
      const userMesocycles = await getDatadb(`${table.userMesocycle}`, null);

      if (Array.isArray(weeklyCheckins)) {
        setWeeklyChekindData(
          weeklyCheckins.sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
          ),
        );
      }
      if (Array.isArray(userMesocycles)) {
        setUserMesocycleAll(userMesocycles);
      }
      isFirstRender.current = true;
    };
    if (!isFirstRender.current) {
      handleData();
    }
  }, []);
  React.useEffect(() => {
    if (
      !weeklyChekindData ||
      weeklyChekindData.length === 0 ||
      userMesocycleAll.length === 0
    ) {
      return;
    }

    const dateS =
      filter.dateStart !== '' ? fromatDateMonth(filter.dateStart) : '';
    const dateE = filter.dateEnd !== '' ? fromatDateMonth(filter.dateEnd) : '';

    // Filter and sort data first
    const filteredData = weeklyChekindData
      .filter(
        p =>
          (dateS === '' || formatDate(p.created_at) >= dateS) &&
          (dateE === '' || formatDate(p.created_at) <= dateE) &&
          (filter.goal.length === 0 || filter.goal.includes(p.goal)),
      )
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );

    // Map userMesocycleId to name for quick reference
    const userMesocycleMap = new Map(
      userMesocycleAll.map(um => [um.id, um.name]),
    );

    // Group by nameUserMesocycle first
    const groupedByUserMesocycle = filteredData.reduce((acc, item) => {
      const userMesocycleId = item.userMesocycleId || '';
      // ? userMesocycleMap.get(item.userMesocycleId) || ''
      // : '';
      if (!acc[userMesocycleId]) {
        acc[userMesocycleId] = [];
      }

      acc[userMesocycleId].push(item);
      return acc;
    }, {} as Record<string, typeof filteredData>);

    let myloop: DataItemProps[] = [];
    let indexHeader = 0;

    // Iterate over each userMesocycle group
    Object.entries(groupedByUserMesocycle).forEach(
      ([userMesocycleId, items]) => {
        const createdDate = items.find(
          p => p.userMesocycleId === userMesocycleId,
        )?.created_at;
        const date = createdDate
          ? `${months[parseInt(createdDate?.split('-')[1], 10) - 1]}, ${
              createdDate?.split('-')[0]
            }`
          : '';
        indexHeader += 1;
        // Add SubHeader for userMesocycle group
        myloop.push({
          isSubHeader: true,
          headerDate: date, // You can set if needed, or leave blank
          nameUserMesocycle: userMesocycleMap.get(userMesocycleId) || 'Deleted',
          goal: 'N/A', // You can refine this if you have goal info per group
          indexHeader,
        });

        // Group inside by week
        const groupedByWeek = items.reduce((acc, item) => {
          const week = item.week || 0;
          if (!acc[week]) {
            acc[week] = [];
          }
          acc[week].push(item);
          return acc;
        }, {} as Record<number, typeof items>);

        // Iterate weeks
        Object.entries(groupedByWeek).forEach(([weekStr, weekItems]) => {
          const week = Number(weekStr);
          const avgWeight = Math.round(
            weekItems.reduce((acc, item) => acc + (item.weight || 0), 0) /
              weekItems.length,
          );

          // Add week header
          myloop.push({
            weekHeader: true,
            week,
            avgWeight,
            indexHeader,
          });

          // Add individual items for the week
          weekItems.forEach(item => {
            myloop.push({
              date: `${new Date(item.date).toString().split(' ')[0]}, ${
                item.date.split('-')[2].split('T')[0]
              }`,
              weight: item.weight,
              element: item,
              indexHeader,
              mens: item.mens,
            });
          });
        });
      },
    );

    // Add index to each item
    myloop = myloop.map((item, index) => ({index, ...item}));

    // Calculate heightItems same as before
    const itemsHeader = myloop.filter(p => p.isSubHeader === true);
    const heightItems: HeightItemsProps[] = [];
    itemsHeader.forEach((item, idx) => {
      heightItems.push({
        index: item.index || 0,
        minHeigth: idx === 0 ? 0 : heightItems[idx - 1].maxHeigth,
        maxHeigth:
          myloop.filter(
            p =>
              item.indexHeader &&
              p.indexHeader &&
              p.indexHeader <= item.indexHeader &&
              p.isSubHeader === true,
          ).length *
            verticalScale(40) +
          myloop.filter(
            p =>
              item.indexHeader &&
              p.indexHeader &&
              p.indexHeader <= item.indexHeader &&
              p.weekHeader === true,
          ).length *
            verticalScale(40) +
          myloop.filter(
            p =>
              p.isSubHeader !== true &&
              p.weekHeader !== true &&
              item.indexHeader &&
              p.indexHeader &&
              p.indexHeader <= item.indexHeader,
          ).length *
            (showList ? verticalScale(40) : verticalScale(100)),
      });
    });

    setItemHeights(heightItems);
    setDataItems(myloop);
  }, [
    onboardingDietdData,
    showList,
    weeklyChekindData,
    filter,
    formatDate,
    userMesocycleAll,
  ]);

  // React.useEffect(() => {
  //   if (
  //     !weeklyChekindData ||
  //     weeklyChekindData?.length === 0 ||
  //     userMesocycleAll.length === 0
  //   ) {
  //     return;
  //   }
  //   const dateS =
  //     filter.dateStart !== '' ? fromatDateMonth(filter.dateStart) : '';
  //   const dateE = filter.dateEnd !== '' ? fromatDateMonth(filter.dateEnd) : '';
  //   const data = weeklyChekindData
  //     ?.filter(
  //       p =>
  //         (dateS === '' ||
  //           (dateS !== '' && formatDate(p.created_at) >= dateS)) &&
  //         (dateE === '' ||
  //           (dateE !== '' && formatDate(p.created_at) <= dateE)) &&
  //         (filter.goal.length === 0 ||
  //           (filter.goal.length > 0 && filter.goal.includes(p.goal))),
  //     )
  //     .sort((a, b) => {
  //       let dateA = new Date(a.created_at),
  //         dateB = new Date(b.created_at);
  //       return dateB.getTime() - dateA.getTime();
  //     });
  //   var myloop: DataItemProps[] = [];
  //   var heightItems: HeightItemsProps[] = [];
  //   let indexHeader = 0;
  //   const userMesocycleFiltered = userMesocycleAll.filter(p =>
  //     data
  //       .map(p => {
  //         return p.userMesocycleId;
  //       })
  //       .includes(p.id),
  //   );

  //   for (let index = 0; index < data.length; index++) {
  //     const element = data[index];

  //     const nameUserMesocycle = element.userMesocycleId
  //       ? userMesocycleFiltered.find(p => p.id === element.userMesocycleId)
  //           ?.name
  //       : '';

  //     if (element.onboardingId != null && element.onboardingId !== '') {
  //       const onboarding = 0;
  //       const dataGroupOnboarding = data.filter(
  //         p => p.onboardingId === element.onboardingId,
  //       );
  //       const maxWeek = Math.max(...dataGroupOnboarding.map(o => o.week || 0));
  //       for (let index1 = 0; index1 < maxWeek; index1++) {
  //         const dataWeek = dataGroupOnboarding.filter(
  //           p => p.week === index1 + 1,
  //         );
  //         if (dataWeek.length > 0) {
  //           for (let index2 = 0; index2 < dataWeek.length; index2++) {
  //             const elementWeek = dataWeek[index2];
  //             const avgWeight = Math.round(
  //               dataWeek.reduce((acc, item) => acc + (item.weight || 0), 0) /
  //                 dataWeek.length,
  //             );
  //             const isSubHeader =
  //               index2 === 0 ||
  //               elementWeek.userMesocycleId !==
  //                 dataWeek[index2 - 1].userMesocycleId ||
  //               elementWeek.date.split('-')[1] !==
  //                 dataWeek[index2 - 1].date.split('-')[1] ||
  //               elementWeek.date.split('-')[0] !==
  //                 dataWeek[index2 - 1].date.split('-')[0];
  //             const weekHeader =
  //               index2 === 0 ||
  //               elementWeek.week !== dataWeek[index2 - 1].week ||
  //               elementWeek.date.split('-')[1] !==
  //                 dataWeek[index2 - 1].date.split('-')[1] ||
  //               elementWeek.date.split('-')[0] !==
  //                 dataWeek[index2 - 1].date.split('-')[0];

  //             if (isSubHeader) {
  //               indexHeader = indexHeader + 1;
  //               myloop = [
  //                 ...myloop,
  //                 {
  //                   isSubHeader: isSubHeader,
  //                   headerDate: `${
  //                     months[parseInt(elementWeek.date.split('-')[1], 10) - 1]
  //                   }, ${elementWeek.date.split('-')[0]}`,
  //                   nameUserMesocycle:
  //                     isSubHeader && nameUserMesocycle ? nameUserMesocycle : '',
  //                   goal:
  //                     onboarding === 0
  //                       ? 'Fat Loss'
  //                       : onboarding === 1
  //                       ? 'Maintain'
  //                       : onboarding === 2
  //                       ? 'Muscle Gain'
  //                       : 'N/A',
  //                   isSetsIcon: index === 0,
  //                   indexHeader: indexHeader,
  //                 },
  //               ];
  //             }
  //             if (weekHeader) {
  //               myloop = [
  //                 ...myloop,
  //                 {
  //                   weekHeader: weekHeader,
  //                   week: elementWeek.week,
  //                   avgWeight: avgWeight,
  //                   indexHeader: indexHeader,
  //                 },
  //               ];
  //             }
  //             myloop = [
  //               ...myloop,
  //               {
  //                 date: `${
  //                   new Date(elementWeek.date).toString().split(' ')[0]
  //                 }, ${elementWeek.date.split('-')[2].split('T')[0]}`,
  //                 weight: elementWeek.weight,
  //                 element: elementWeek,
  //                 indexHeader: indexHeader,
  //               },
  //             ];
  //           }
  //           index = index + dataWeek.length - 1;
  //         }
  //       }
  //     } else {
  //       const isSubHeader =
  //         index == 0 ||
  //         element.userMesocycleId !== data[index - 1].userMesocycleId ||
  //         element.date.split('-')[1] !== data[index - 1].date.split('-')[1] ||
  //         element.date.split('-')[0] !== data[index - 1].date.split('-')[0];
  //       const weekHeader =
  //         element.week !== data[index - 1].week ||
  //         (data[index - 1].onboardingId != null &&
  //           data[index - 1].onboardingId !== '') ||
  //         element.date.split('-')[1] !== data[index - 1].date.split('-')[1] ||
  //         element.date.split('-')[0] !== data[index - 1].date.split('-')[0];
  //       if (isSubHeader) {
  //         indexHeader = indexHeader + 1;
  //         myloop = [
  //           ...myloop,
  //           {
  //             isSubHeader: isSubHeader,
  //             headerDate: `${
  //               months[parseInt(element.date.split('-')[1], 10) - 1]
  //             }, ${element.date.split('-')[0]}`,
  //             nameUserMesocycle: nameUserMesocycle,
  //             goal: 'N/A',
  //             isSetsIcon: index === 0,
  //             indexHeader: indexHeader,
  //           },
  //         ];
  //       }
  //       if (weekHeader) {
  //         myloop = [
  //           ...myloop,
  //           {
  //             weekHeader: weekHeader,
  //             week: element.week || 0,
  //             avgWeight: Math.round(
  //               data
  //                 .filter(
  //                   p =>
  //                     p.week === element.week &&
  //                     p.groupWeek === element.groupWeek,
  //                 )
  //                 .reduce((acc, item) => acc + (Number(item.weight) || 0), 0) /
  //                 data.filter(
  //                   p =>
  //                     p.week == element.week &&
  //                     p.groupWeek == element.groupWeek,
  //                 ).length,
  //             ),
  //             indexHeader: indexHeader,
  //           },
  //         ];
  //       }
  //       myloop = [
  //         ...myloop,
  //         {
  //           date: `${new Date(element.date).toString().split(' ')[0]}, ${
  //             element.date.split('-')[2].split('T')[0]
  //           }`,
  //           weight: element.weight,
  //           element: element,
  //           indexHeader: indexHeader,
  //           mens: element.mens,
  //         },
  //       ];
  //     }
  //   }
  //   myloop = myloop.map((item, index) => ({index, ...item}));
  //   const itemsHeader = myloop.filter(p => p.isSubHeader === true);
  //   itemsHeader?.forEach((item, index) => {
  //     heightItems.push({
  //       index: item.index || 0,
  //       minHeigth: index === 0 ? 0 : heightItems[index - 1].maxHeigth,
  //       maxHeigth:
  //         myloop.filter(
  //           p =>
  //             item.indexHeader &&
  //             p.indexHeader &&
  //             p.indexHeader <= item.indexHeader &&
  //             p.isSubHeader === true,
  //         ).length *
  //           verticalScale(40) +
  //         myloop.filter(
  //           p =>
  //             item.indexHeader &&
  //             p.indexHeader &&
  //             p.indexHeader <= item.indexHeader &&
  //             p.weekHeader === true,
  //         ).length *
  //           verticalScale(40) +
  //         myloop.filter(
  //           p =>
  //             p.isSubHeader !== true &&
  //             p.weekHeader !== true &&
  //             item.indexHeader &&
  //             p.indexHeader &&
  //             p.indexHeader <= item.indexHeader,
  //         ).length *
  //           (showList ? verticalScale(40) : verticalScale(100)),
  //     });
  //   });
  //   setItemHeights(heightItems);
  //   setDataItems(myloop);
  // }, [
  //   onboardingDietdData,
  //   showList,
  //   weeklyChekindData,
  //   filter,
  //   formatDate,
  //   userMesocycleAll,
  // ]);

  const handleScroll = useCallback(
    (event: any) => {
      if (event.nativeEvent.contentOffset.y <= 0) {
        setIsScroll(false);
      } else {
        setIsScroll(true);
        const indexItem = itemHeights.find(
          p =>
            p.minHeigth < event.nativeEvent.contentOffset.y &&
            p.maxHeigth > event.nativeEvent.contentOffset.y,
        )?.index;
        if (indexItem !== undefined && indexItem !== itemHeader?.index) {
          setItemHeader(dataItems.find(p => p.index === indexItem) ?? null);
        }
      }
    },
    [dataItems, itemHeader?.index, itemHeights],
  );
  const selectItemImage = useCallback(
    (item: weeklyChekinModel, type: string) => {
      if (
        selectImage.findIndex(p => p.id === item.id) === -1 &&
        selectImage.length < 2
      ) {
        setSelectImage([
          ...selectImage,
          {
            ...item,
            whichPic: type,
          },
        ]);
      } else {
        setSelectImage(
          selectImage.filter(p => p.id !== item.id || p.whichPic !== type),
        );
      }
    },
    [selectImage],
  );
  return {
    forceRender,
    showList,
    setShowList,
    dataItems,
    isScroll,
    handleScroll,
    showFilter,
    setShowFilter,
    itemHeader,
    weeklyChekindData,
    filter,
    setFilter,
    userSetting,
    selectItemImage,
    selectImage,
  };
};
