import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {
  CustomButton,
  OnboardingDeitTime,
  ScrollViewBlur,
  HeaderComponent,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {space_16, space_20, space_4, space_40} from '~/constants';
import {WorkoutItemProps} from '~/types/onBoarding';
import {useOnBoardingStep7} from '~/hooks/useOnBoarding';

const ViewItems = memo(
  ({
    items,
    changeItem,
    error,
    deleteItem,
    setShowBtnContinue,
  }: WorkoutItemProps) => {
    return (
      <>
        {items
          .filter(p => !p.isDelete)
          .map(item => {
            return (
              <OnboardingDeitTime
                key={Math.random() + ''}
                submite={changeItem}
                item={item}
                error={error}
                isSleep={false}
                deleteItem={deleteItem}
                isWorkout={false}
                showContinue={val => {
                  setShowBtnContinue(val);
                }}
              />
            );
          })}
      </>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.items === nextProps.items &&
      prevProps.error === nextProps.error &&
      prevProps.setShowBtnContinue === nextProps.setShowBtnContinue &&
      prevProps.changeItem === nextProps.changeItem &&
      prevProps.deleteItem === nextProps.deleteItem
    );
  },
);
const Step7: React.FC<{}> = memo(() => {
  const {
    items,
    changeItem,
    error,
    deleteItem,
    setShowBtnContinue,
    setBlur,
    showBtnContinue,
    lastItemActive,
    onClick,
    setItems,
    isBlur,
  } = useOnBoardingStep7();
  return (
    <ImageBackground>
      <HeaderComponent
        isBack={true}
        namePage={'Onboarding questions'}
        sideBar={false}
      />
      <ScrollViewBlur setBlur={setBlur} paddinBottom={180}>
        <View style={styles.viewHeader}>
          <Text style={Gstyles.header_20_Green_100}>
            {'When can’t you eat meals?'}
          </Text>
          <Text style={[Gstyles.txt_10_Gray_100, styles.txtDesc]}>
            Being active daily helps burn more fat. Try to stay active unless
            very tired, aiming for at least 7k steps. You might feel slow and
            want to rest, but keeping active during your diet helps you lose
            more fat!
          </Text>
        </View>
        <ViewItems
          items={items}
          changeItem={changeItem}
          error={error}
          deleteItem={deleteItem}
          setShowBtnContinue={setShowBtnContinue}
        />
        {lastItemActive && (
          <TouchableOpacity
            onPress={() => {
              setItems([
                ...items,
                {
                  id: items.length > 0 ? items[items.length - 1]?.id + 1 : 0,
                  timeStart: '',
                  timeEnd: '',
                  selectDays: [],
                  isDelete: false,
                },
              ]);
            }}
            style={styles.container}>
            <Text style={[Gstyles.txt_13_Green_100, styles.txt]}>
              Add busy time
            </Text>
          </TouchableOpacity>
        )}
      </ScrollViewBlur>
      {showBtnContinue ? (
        <View style={styles.viewBtn}>
          <CustomButton
            styleContainer={[styles.center]}
            type={
              !lastItemActive || error.error
                ? 'medium-disabled'
                : 'medium-primary'
            }
            disabled={!lastItemActive || error.error}
            text={'continue'}
            onPress={onClick}
          />
        </View>
      ) : null}
      {isBlur && <BlurViewHeader />}
    </ImageBackground>
  );
});
export default Step7;

const styles = StyleSheet.create({
  main: {width: '100%', flex: 1},
  txt: {
    textDecorationLine: 'underline',
  },
  viewBtn: {
    position: 'absolute',
    bottom: verticalScale(space_40),
    right: scale(space_20),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    alignItems: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  txtDesc: {
    marginTop: verticalScale(space_4),
    marginBottom: verticalScale(space_16),
    textAlign: 'justify',
  },
  viewHeader: {
    alignItems: 'flex-start',
    paddingHorizontal: scale(space_20),
  },
});
