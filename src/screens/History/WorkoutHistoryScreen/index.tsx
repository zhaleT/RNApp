import React, {memo} from 'react';
import {Text, StyleSheet, View} from 'react-native';
import {
  heightSize,
  historyEmp,
  space_16,
  space_32,
  space_40,
  space_56,
} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import FastImage from 'react-native-fast-image';
import {
  HeaderComponent,
  ListMesocycleCard,
  BlurViewHeader,
  ImageBackground,
  SkeletonMesocycle,
} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {userMesocycleModel} from '~/store/userMesocycle/userMesocycleSlice';
import {useWorkoutHistory} from '~/hooks/useWorkoutHistory';

const MesocycleScreen: React.FC<{}> = memo(({}) => {
  const {loading, showDetails, search, isBlur, setBlur, data} =
    useWorkoutHistory();
  return (
    <ImageBackground>
      <View style={styles.main}>
        <HeaderComponent
          isBack={true}
          namePage={'Training Log'}
          sideBar={true}
          useSearchBar={true}
          search={(txt: string) => {
            search(txt);
          }}
        />
        {loading ? (
          <View style={styles.centerActivityIndicator}>
            <SkeletonMesocycle />
          </View>
        ) : (
          <>
            {!data || data?.length === 0 ? (
              <View
                style={[
                  styles.center,
                  {
                    marginTop: verticalScale(space_40 + heightSize),
                  },
                ]}>
                <FastImage
                  style={styles.imageStyle}
                  resizeMode={FastImage.resizeMode.contain}
                  source={historyEmp}
                />
                <Text style={[Gstyles.header_20_Green_100, styles.titleEmp]}>
                  No mesocycle created
                </Text>
                <Text
                  style={[Gstyles.txt_16_Gray_300, styles.subTitleEmp]}
                  numberOfLines={3}>
                  {`All of your mesocycles will show up here... \n When you finally do one.`}
                </Text>
              </View>
            ) : (
              <ListMesocycleCard
                data={data}
                clickItem={(item: userMesocycleModel) => {
                  showDetails(item);
                }}
                setBlur={(val: boolean) => setBlur(val)}
              />
            )}
          </>
        )}

        {isBlur && <BlurViewHeader />}
      </View>
    </ImageBackground>
  );
});
export default MesocycleScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: '100%',
  },
  imageStyle: {
    height: scale(301),
    width: scale(301),
    alignItems: 'center',
    borderRadius: 40,
  },
  titleEmp: {
    paddingTop: verticalScale(space_56),
    textAlign: 'center',
  },
  subTitleEmp: {
    paddingHorizontal: scale(space_40),
    textAlign: 'center',
    paddingTop: verticalScale(space_16),
  },
  center: {
    alignItems: 'center',
    flex: 1,
    zIndex: 1,
  },
  containerPlus: {
    elevation: 1,
    zIndex: 10,
  },
  viewPlus: {
    width: '100%',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    position: 'absolute',
    bottom: verticalScale(space_32),
    right: scale(space_32),
    zIndex: 99,
  },
  centerActivityIndicator: {
    flex: 1,
  },
});
