import React from 'react';
import { StyleSheet, View } from 'react-native';
import { scale, verticalScale } from '~/utils/styles';
import {
  ProgressBar,
  S1Weekly,
  S2Weekly,
  S3Weekly,
  S4Weekly,
  CameraScreen,
  HeaderComponent,
  ImageBackground,
} from '~/components';
import { space_16, space_20, space_80 } from '~/constants';
import { Gstyles } from '~/style/Gstyles';
import { useWeeklyCh } from '~/hooks/useWeeklyCh';
import { goBack } from '~/navigation/Methods';

const WeeklyChScreen: React.FC<{ route: any }> = React.memo(({ route }) => {
  const {
    Event,
    stepArray,
    stepArrayF,
    updateEvent,
    submitChekin,
    hasPermission,
    cameraPosition,
    setCameraPosition,
    auto,
    sex,
    setAuto,
  } = useWeeklyCh(route.params.onlyBodyWeight);
  return (
    <ImageBackground>
      {Event.showCamera && hasPermission ? (
        <CameraScreen
          _for={
            (Event.step === 3 && sex === '1') ||
            (Event.step === 2 && sex !== '1')
              ? 'front'
              : (Event.step === 4 && sex === '1') ||
                (Event.step === 3 && sex !== '1')
              ? 'side'
              : 'back'
          }
          images={[Event.backImage, Event.frontImage, Event.sideImage]}
          backCamera={() => {
            if (
              (Event.step === 3 && sex === '1') ||
              (Event.step === 2 && sex !== '1')
            ) {
              updateEvent({
                showCamera: false,
                step: Event.step - 1,
              });
            } else {
              updateEvent({
                step: Event.step - 1,
              });
            }
          }}
          onConfirm={(imageUri: string) => {
            updateEvent(
              (Event.step === 3 && sex === '1') ||
                (Event.step === 2 && sex !== '1')
                ? {
                    backImage: imageUri,
                    showCamera: false,
                  }
                : (Event.step === 4 && sex === '1') ||
                  (Event.step === 3 && sex !== '1')
                ? {
                    frontImage: imageUri,
                    showCamera: false,
                  }
                : {
                    sideImage: imageUri,
                    showCamera: false,
                  },
            );
          }}
          setAuto={setAuto}
          auto={auto}
          cameraPosition={cameraPosition}
          setCameraPosition={setCameraPosition}
        />
      ) : (
        <>
          <View style={styles.header}>
            <HeaderComponent
              isBack={true}
              namePage={'Weekly Check-in'}
              sideBar={true}
            />
          </View>
          <View style={styles.main}>
            <View style={styles.container}>
              <View
                style={[
                  styles.viewProgressBar,
                  {
                    paddingHorizontal:
                      sex === '1' ? scale(space_16) : scale(space_20),
                  },
                ]}
              >
                <ProgressBar
                  step={Event.step}
                  stepArray={sex === '1' ? stepArrayF : stepArray}
                  borderRadius={15}
                />
              </View>
              <View style={styles.CenterContent}>
                {Event.step === 0 && (
                  <S1Weekly
                    onPress={() =>
                      updateEvent({
                        step: 1,
                      })
                    }
                  />
                )}
                {Event.step === 1 && (
                  <S2Weekly
                    weight={Event.weight}
                    onPress={(wgh: string) => {
                      updateEvent({
                        step: 2,
                        weight: wgh,
                      });
                    }}
                    onBack={() => goBack()}
                    onlyBodyWeight={route.params.onlyBodyWeight}
                  />
                )}
                {Event.step === 2 && sex === '1' && (
                  <S3Weekly
                    mens={Event.mens}
                    onPressMens={(value: number) => {
                      updateEvent({
                        mens: value,
                      });
                      sex === '1';
                    }}
                    onPress={() => {
                      updateEvent({
                        step: 3,
                      });
                    }}
                    onBack={() =>
                      updateEvent({
                        step: Event.step - 1,
                      })
                    }
                  />
                )}
                {((Event.step === 3 && sex === '1') ||
                  (Event.step === 2 && sex !== '1')) && (
                  <S4Weekly
                    isSideImage={false}
                    imageUrl={Event.backImage}
                    submitChekin={() => {
                      updateEvent({
                        step: Event.step + 1,
                      });
                    }}
                    setShowCamera={() => {
                      updateEvent({
                        showCamera: true,
                      });
                    }}
                  />
                )}
                {((Event.step === 4 && sex === '1') ||
                  (Event.step === 3 && sex !== '1')) && (
                  <S4Weekly
                    isSideImage={false}
                    imageUrl={Event.frontImage}
                    submitChekin={() => {
                      updateEvent({
                        step: Event.step + 1,
                      });
                    }}
                    setShowCamera={() => {
                      updateEvent({
                        showCamera: true,
                      });
                    }}
                  />
                )}
                {((Event.step === 5 && sex === '1') ||
                  (Event.step === 4 && sex !== '1')) && (
                  <S4Weekly
                    isSideImage={true}
                    imageUrl={Event.sideImage}
                    submitChekin={submitChekin}
                    setShowCamera={() => {
                      updateEvent({
                        showCamera: true,
                      });
                    }}
                  />
                )}
              </View>
            </View>
          </View>
        </>
      )}
    </ImageBackground>
  );
});
export default WeeklyChScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    zIndex: 5,
    width: '100%',
    position: 'absolute',
    top: 0,
  },
  main: {
    marginTop: verticalScale(space_80),
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewProgressBar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  CenterContent: {
    ...Gstyles.CenterContent,
    flex: 1,
  },
});
