import {Dimensions} from 'react-native';
export const {width, height} = Dimensions.get('window');

const screenSize = Math.sqrt(width * height) / 100;
//figma ui/ux design size
const guidelineBaseWidth = 390;
const guidelineBaseHeight = 750;
const scale = (size: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;

const fontFamily = {
  bold: 'SourceSansPro-Bold',
  regular: 'SourceSansPro-Regular',
  semibold: 'SourceSansPro-SemiBold',
};

export {scale, verticalScale, fontFamily};
