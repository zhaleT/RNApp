import React, {memo, useState} from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import {scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {
  space_12,
  space_16,
  space_20,
  space_32,
  space_4,
  space_60,
  space_8,
} from '~/constants';
import {
  HeaderComponent,
  ImageBackground,
  ProgressPicCompareImage,
} from '~/components';

const h = Dimensions.get('screen').height;
var RNFS = require('react-native-fs');

const ProgressPicCompareScreen: React.FC<{route: any}> = memo(
  ({route}: {route: any}) => {
    const {comps} = route?.params;
    const [showType, setShowType] = useState(comps[0].whichPic);
    const getImage = React.useCallback(
      (index: number, type?: string) => {
        const image = type
          ? type === 'front'
            ? comps[index].front_pic
            : type === 'back'
            ? comps[index].back_pic
            : comps[index].side_pic
          : showType === 'front'
          ? comps[index].front_pic
          : showType === 'back'
          ? comps[index].back_pic
          : comps[index].side_pic;

        return (
          (Platform.OS === 'ios' ? '' : 'file:') +
          `${RNFS.DocumentDirectoryPath}/sculp/${image}`
        );
      },
      [comps, showType],
    );

    return (
      <ImageBackground>
        <HeaderComponent
          isBack={true}
          namePage={'Progress Pics'}
          sideBar={true}
        />
        <View style={{paddingTop: verticalScale(110)}}>
          <View>
            <View style={styles.subCon}>
              <ProgressPicCompareImage
                comps={comps}
                showType={showType}
                index={0}
              />
              <ProgressPicCompareImage
                comps={comps}
                showType={showType}
                index={1}
              />
            </View>
            <View style={styles.imageBtn}>
              <TouchableOpacity
                onPress={() =>
                  showType === 'side'
                    ? setShowType('front')
                    : setShowType('side')
                }
                style={styles.viewImage}>
                <Image
                  style={{
                    height: verticalScale(h * 0.2),
                    width: '70%',
                    borderRadius: 8,
                  }}
                  source={{
                    uri: getImage(0, showType === 'side' ? 'front' : 'side'),
                  }}
                />
                <Image
                  style={styles.imgS}
                  source={{
                    uri: getImage(1, showType === 'side' ? 'front' : 'side'),
                  }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.viewImage}
                onPress={() =>
                  showType === 'back'
                    ? setShowType('front')
                    : setShowType('back')
                }>
                <Image
                  style={{
                    height: verticalScale(h * 0.2),
                    width: '70%',
                    borderRadius: 8,
                  }}
                  source={{
                    uri: getImage(0, showType === 'back' ? 'front' : 'back'),
                  }}
                />
                <Image
                  style={styles.imgS}
                  source={{
                    uri: getImage(1, showType === 'back' ? 'front' : 'back'),
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    );
  },
);
export default ProgressPicCompareScreen;
const styles = StyleSheet.create({
  subCon: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginTop: verticalScale(space_16),
  },
  imageS: {
    height: '100%',
    width: '100%',
    borderRadius: 10,
  },
  imageBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-evenly',
    marginTop: verticalScale(space_32),
  },
  unitText: {
    paddingTop: verticalScale(space_12),
  },
  imageBox1: {
    height: verticalScale(300),
    width: scale(170),
    borderRadius: 10,
    alignItems: 'center',
  },
  centerS: {
    alignItems: 'center',
  },
  imgS: {
    height: verticalScale(h * 0.2),
    width: '70%',
    borderRadius: 8,
    left: -scale(space_60),
    top: verticalScale(space_20),
  },
  svgMens: {
    backgroundColor: Colors.YELLOW_400,
    borderRadius: 100,
    marginBottom: verticalScale(space_8),
    marginLeft: scale(2),
    height: verticalScale(2),
    paddingHorizontal: scale(space_4),
    paddingVertical: verticalScale(space_4),
  },
  mensCon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewImage: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    marginTop: verticalScale(space_8),
    width: '40%',
    height: '100%',
  },
});
