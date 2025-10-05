import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {
  CustomButton,
  OnboardingDeitTime,
  ScrollViewBlur,
  ModalContainer,
  ModalContainerBlur,
  HeaderComponent,
  BlurViewHeader,
  ImageBackground,
} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {space_16, space_20, space_4, space_40} from '~/constants';
import {useOnBoardingStep5} from '~/hooks/useOnBoarding';
import {OnboardingDeitTimeItemProps} from '~/types/onBoarding';

const ViewItems = memo(
  ({
    items,
    submite,
    error,
    deleteItem,
    setShowBtnContinue,
  }: {
    items: OnboardingDeitTimeItemProps[];
    submite: (val: OnboardingDeitTimeItemProps) => void;
    error: {
      id: number | null;
      error: boolean;
    };
    deleteItem: (id: number) => void;
    setShowBtnContinue: (val: boolean) => void;
  }) => {
    return (
      <>
        {items
          .filter((p: {isDelete: boolean}) => !p.isDelete)
          .map(item => {
            return (
              <OnboardingDeitTime
                key={Math.random() + ''}
                submite={(timeStart, timeEnd, days, id) => {
                  submite({
                    timeStart,
                    timeEnd,
                    days,
                    id,
                  });
                }}
                error={error}
                item={item}
                isSleep={true}
                deleteItem={deleteItem}
                isWorkout={false}
                showContinue={(val: boolean) => setShowBtnContinue(val)}
              />
            );
          })}
      </>
    );
  },
);
const Step5: React.FC<{}> = memo(() => {
  const {
    items,
    submite,
    showModal,
    error,
    deleteItem,
    setShowBtnContinue,
    setBlur,
    showModalDesc,
    setShowModalDesc,
    onClick,
    lastItemActive,
    setShowModal,
    setItems,
    showBtnContinue,
    isBlur,
  } = useOnBoardingStep5();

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
            {'When do you sleep?'}
          </Text>
          <Text style={[Gstyles.txt_10_bold_Gray_100, styles.txtDescH]}>
            The Role of Sleep in Your Diet
          </Text>
          <Text style={[Gstyles.txt_10_Gray_100, styles.txtDesc]}>
            consistent sleep of 7-9 hours each night greatly contributes to fat
            loss and muscle gain. The more regular you can be, the better. Your
            diet plan may subtly adjust to your sleep pattern, particularly for
            major changes. But no worries, you can always tweak your sleep
            schedule as needed.
          </Text>
        </View>
        <ViewItems
          items={items}
          submite={submite}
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
              Add sleep time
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
      {showModal && (
        <ModalContainer
          isVisible={showModal}
          onPressOk={() => setShowModal(false)}
          header={'Create your diet'}
          notExistClose={true}
          subTitle={
            "Let's make a schedule for your first week.\n\nA regular schedule plays a big part in reaching your goals. If you plan in advance, you won't always have to react quickly to problems, but you'll have time to adjust as needed.\n\nWe'll ask easy questions - like your sleep and wake times, how active you are during the day, when you workout and how hard, how many meals you like to eat, and if there are times you don't want meals set.\n\nDon't worry if your schedule changes while you're following your diet. You can check the plan before starting and change it as you need. "
          }
          okTxt={'ok'}
          danger={false}
          justify={true}
        />
      )}
      {showModalDesc && (
        <ModalContainerBlur
          show={showModalDesc}
          close={() => setShowModalDesc(false)}
          title={'Sleep time'}
          txt={
            "Sleep is really important if you're trying to lose fat or gain muscle. Try to sleep for a steady 7 to 9 hours every night.\n\nYour food habits might shift a little according to your sleep routine, but usually only if there are big changes. You can adjust your sleeping hours later as needed. But remember, being consistent every day and week makes a big difference."
          }
        />
      )}
      {!showModal && !showModalDesc && isBlur && <BlurViewHeader />}
    </ImageBackground>
  );
});
export default Step5;
const styles = StyleSheet.create({
  viewDate: {
    width: scale(345),
    height: verticalScale(170),
    backgroundColor: Colors.GRAY_1000,
    marginHorizontal: scale(space_20),
    marginVertical: verticalScale(space_20),
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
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
  viewHeader: {
    alignItems: 'flex-start',
    paddingHorizontal: scale(space_20),
  },
  txtDesc: {
    textAlign: 'justify',
    marginBottom: verticalScale(space_16),
  },
  txtDescH: {
    textAlign: 'justify',
    marginTop: verticalScale(space_4),
  },
});
