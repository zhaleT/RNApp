import {
  InteractionManager,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {memo, useCallback, useState} from 'react';
import {ThreeDotMenu} from '~/components';
import {Colors} from '~/style';
import {scale, verticalScale} from '~/utils/styles';
import {FormProvider} from 'react-hook-form';
import {space_12, space_16, space_4, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {TargetSvg} from '~/assets/icons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useSetsAndRepsInputs} from './hook';
import {LogButtonProps, SetsAndRepsInputsProps} from '~/types/setsAndReps';
import SetInput from './SetInput';
import RepsInput from './RepsInput';
import NotesInput from './NotesInput';
import InjuriesInput from './InjuriesInput';
// LogButton.tsx

const LogButton = memo(({activeLogSet, updateItemEx}: LogButtonProps) => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = useCallback(() => {
    if (isPressed || !activeLogSet) {
      return;
    }
    updateItemEx();
    setIsPressed(false);
    // setTimeout(() => setIsPressed(false), 500);
  }, [isPressed, activeLogSet, updateItemEx]);

  return (
    <TouchableOpacity
      style={[
        styles.viewLog,
        {
          backgroundColor: activeLogSet ? Colors.GREEN_100 : Colors.GRAY_800,
          opacity: isPressed ? 0.7 : 1,
        },
      ]}
      disabled={!activeLogSet || isPressed}
      onPress={handlePress}>
      <Text
        style={[
          styles.txtLog,
          {color: activeLogSet ? Colors.WHITE : Colors.GRAY_100},
        ]}>
        Log
      </Text>
    </TouchableOpacity>
  );
});
const SetsAndRepsInputs: React.FC<SetsAndRepsInputsProps> = memo(
  ({
    index,
    item,
    menuActions,
    onMenuAction,
    updateItem,
    menuIcons,
    disableItems,
    disiableItem,
    onPressIcons,
    week,
    bodyweight,
    setHistory,
  }) => {
    const {
      updateItemEx,
      updateReps,
      register,
      formState,
      methods,
      userSetting,
      Event,
      updateEvent,
      convertWeight,
      onMenuActionClick,
      activeLogSet,
    } = useSetsAndRepsInputs({
      disiableItem: disiableItem,
      item: item,
      bodyweight: bodyweight,
      updateItem: updateItem,
      onMenuAction: onMenuAction,
      setHistory: setHistory,
    });

    ////6
    return (
      <FormProvider {...methods}>
        <View>
          <View style={styles.spaceV}>
            <View style={[Gstyles.flexDirectionRow, styles.content]}>
              <Text style={[Gstyles.txt_13_Gray_600, styles.mainText]}>
                {' ' + index}
              </Text>
              {bodyweight === 9 && (
                <Text style={Gstyles.txt_16_Gray_200}>+</Text>
              )}
              <View style={styles.container}>
                <SetInput
                  bodyweight={bodyweight}
                  disiableItem={disiableItem}
                  userSetting={userSetting}
                  register={register}
                  formState={formState}
                  indexInput={Event.indexInput}
                  setIndexInput={val => {
                    InteractionManager.runAfterInteractions(() => {
                      updateEvent({
                        indexInput: val,
                      });
                    });
                  }}
                  item={item}
                  updateReps={updateReps}
                  convertWeight={convertWeight}
                />
                <RepsInput
                  register={register}
                  disiableItem={disiableItem}
                  indexInput={Event.indexInput}
                  setIndexInput={val => {
                    InteractionManager.runAfterInteractions(() => {
                      updateEvent({
                        indexInput: val,
                      });
                    });
                  }}
                  repsOffer={Event.repsOffer}
                  setOffer={val => {
                    updateEvent({
                      reps: val,
                    });
                  }}
                  item={item}
                />
                {Event.repsOffer != null &&
                  Event.repsOffer !== '' &&
                  week &&
                  week > 1 && (
                    <View style={styles.viewIconOffer}>
                      {Event.reps &&
                      Number(Event.repsOffer) > Number(Event.reps) ? (
                        <AntDesign name="arrowdown" color={Colors.RED_500} />
                      ) : Event.reps &&
                        Number(Event.repsOffer) < Number(Event.reps) ? (
                        <AntDesign name="arrowup" color={Colors.GREEN_500} />
                      ) : Event.reps &&
                        Number(Event.repsOffer) === Number(Event.reps) ? (
                        <TargetSvg color={Colors.GRAY_300} />
                      ) : null}
                    </View>
                  )}
              </View>
            </View>
            <View style={styles.viewTreeDotMenu}>
              <LogButton
                activeLogSet={activeLogSet}
                updateItemEx={updateItemEx}
              />
              <ThreeDotMenu
                disableItems={disableItems}
                menuActions={menuActions}
                onMenuAction={onMenuActionClick}
                selected={item.isSelected}
                height={10}
                icons={menuIcons}
                onPressIcons={onPressIcons}
              />
            </View>
          </View>
          <NotesInput
            register={register}
            formState={formState}
            indexInput={Event.indexInput}
            setIndexInput={val => {
              InteractionManager.runAfterInteractions(() => {
                updateEvent({
                  indexInput: val,
                });
              });
            }}
          />
          <InjuriesInput
            register={register}
            formState={formState}
            indexInput={Event.indexInput}
            setIndexInput={val => {
              InteractionManager.runAfterInteractions(() => {
                updateEvent({
                  indexInput: val,
                });
              });
            }}
          />
        </View>
      </FormProvider>
    );
  },
  (prevProps, nextProps) =>
    prevProps.index === nextProps.index &&
    prevProps.item === nextProps.item &&
    prevProps.menuActions === nextProps.menuActions &&
    prevProps.menuIcons === nextProps.menuIcons &&
    prevProps.disableItems === nextProps.disableItems &&
    prevProps.disiableItem === nextProps.disiableItem &&
    prevProps.week === nextProps.week &&
    prevProps.bodyweight === nextProps.bodyweight,
);
export default SetsAndRepsInputs;
const styles = StyleSheet.create({
  mainText: {
    paddingLeft: scale(space_12),
    paddingRight: scale(space_8),
  },
  spaceV: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: verticalScale(space_8),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewTreeDotMenu: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  viewIconOffer: {
    left: scale(space_8),
    zIndex: 99,
    width: verticalScale(space_16),
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  txtLog: {
    ...Gstyles.txt_14_Gray_100,
    paddingHorizontal: scale(space_16),
    paddingVertical: verticalScale(space_4),
  },
  viewLog: {
    borderRadius: 3,
    left: verticalScale(space_8),
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
