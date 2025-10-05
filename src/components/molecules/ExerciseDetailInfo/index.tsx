import React, {memo, useCallback, useMemo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import {Colors} from '~/style';
import {PencilSvg, SkipSetsSvg, TrashSvg} from '~/assets/icons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_20, space_4, space_8} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import ThreeDotMenu from '~/components/atoms/ThreeDotMenu';
import {ExerciseDetailInfoProps} from '~/types/setsAndReps';
import {RootState} from '~/store';
import {ExerciseSetInfo} from '~/components';

const ExerciseDetailInfo: React.FC<ExerciseDetailInfoProps> = memo(
  ({item, index, selected, showTreeDotMenu, onMenuAction, onPressIcons}) => {
    const {mu} = useSelector((state: RootState) => state?.user?.value);
    const userMesocycle = useSelector(
      (state: RootState) => state.userMesocycle?.value,
    );
    const handleOnMenuAction = useCallback(
      (text: string) => {
        onMenuAction && onMenuAction(text);
      },
      [onMenuAction],
    );
    const menuActions = useMemo(() => {
      return ['Edit', 'Delete', 'Straight', 'Myorep', 'Myorep match'];
    }, []);
    const menuIcons = useMemo(() => {
      return [
        <PencilSvg size={'md'} color={item?.endTime == null ? true : false} />,
        <TrashSvg danger={true} size={'md'} />,
        <AntDesign name="infocirlceo" color={Colors.GRAY_200} />,
        <AntDesign name="infocirlceo" color={Colors.GRAY_200} />,
        <AntDesign name="infocirlceo" color={Colors.GRAY_200} />,
        <SkipSetsSvg />,
      ];
    }, [item?.endTime]);
    const disableItems = useMemo(() => {
      let disableItemsValue = [];
      if (item?.endTime == null) {
        disableItemsValue.push(0);
      }
      if (index === 0) {
        disableItemsValue.push(4);
      }
      if (userMesocycle?.startWeek === userMesocycle?.weekReload) {
        disableItemsValue.push(3, 4);
      }
      if (item.skip) {
        disableItemsValue.push(1);
      }
      return disableItemsValue;
    }, [
      index,
      item?.endTime,
      item.skip,
      userMesocycle?.startWeek,
      userMesocycle?.weekReload,
    ]);
    let itemsMenuActions = useMemo(() => {
      let menuActionsValue = menuActions;
      menuActionsValue = menuActionsValue = [
        ...menuActionsValue,
        item.skip ? 'UnSkip' : 'Skip',
      ];
      return menuActionsValue;
    }, [item.skip, menuActions]);
    return (
      <View style={styles.main}>
        <View style={styles.txtContent}>
          <View style={Gstyles.flexDirectionRow} key={index}>
            <Text
              style={[
                Gstyles.txt_12_Gray_600,
                selected ? {color: Colors.GRAY_400} : {},
                {
                  paddingLeft: scale(space_12),
                  paddingRight: scale(space_8),
                },
              ]}>
              {index + 1}{' '}
            </Text>
            {item.skip ? (
              <View style={{top: verticalScale(2)}}>
                <SkipSetsSvg color={!selected ? Colors.GRAY_400 : '#191919'} />
              </View>
            ) : (
              <>
                {(item?.weight ||
                  item?.reps ||
                  item?.weightOffer ||
                  item?.repsOffer) && (
                  <ExerciseSetInfo item={item} selected={selected} />
                )}
              </>
            )}
          </View>
          {!item.skip && (
            <View style={{width: '100%'}}>
              {item?.notes && item?.endTime !== null && (
                <Text
                  style={[
                    Gstyles.txt_13_Gray_600,
                    styles.setComment,
                    selected ? {color: Colors.GRAY_100} : {},
                  ]}>
                  {item.notes}
                </Text>
              )}
              {item?.injuries && item?.endTime !== null && (
                <Text
                  style={[
                    Gstyles.txt_10_Gray_600,
                    styles.setInjury,
                    selected ? {color: Colors.RED_500} : {},
                  ]}>
                  {item.injuries}
                </Text>
              )}
            </View>
          )}
        </View>
        <View style={{width: '10%'}}>
          {showTreeDotMenu && (
            <ThreeDotMenu
              disableItems={disableItems}
              onPress={() => {}}
              menuActions={itemsMenuActions}
              onMenuAction={text => handleOnMenuAction(text)}
              height={10}
              icons={menuIcons}
              onPressIcons={onPressIcons}
            />
          )}
        </View>
      </View>
    );
  },

  (prevProps, nextProps) =>
    prevProps.item === nextProps.item &&
    prevProps.index === nextProps.index &&
    prevProps.showTreeDotMenu === nextProps.showTreeDotMenu &&
    prevProps.menuActions === nextProps.menuActions &&
    prevProps.onMenuAction === nextProps.onMenuAction &&
    prevProps.onPressIcons === nextProps.onPressIcons,
);
const styles = StyleSheet.create({
  main: {
    marginVertical: verticalScale(space_12),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  txtContent: {
    width: '90%',
  },
  menu: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  textDetails: {
    alignSelf: 'center',
  },
  MainText: {
    paddingLeft: scale(space_4),
  },
  setComment: {
    paddingLeft: scale(space_20),
  },
  setInjury: {
    paddingLeft: scale(space_20),
  },
  txtSetType: {
    ...Gstyles.txt_8_Gray_400,
    top: -6,
  },
});

export default React.memo(ExerciseDetailInfo);
