import {Colors} from '~/style';
import {StyleSheet} from 'react-native';
import {verticalScale, fontFamily, scale} from '~/utils/styles';
import {
  space_16,
  space_20,
  space_24,
  space_44,
  space_48,
  space_8,
  space_80,
} from '~/constants';

export const Gstyles = StyleSheet.create({
  background_general: {
    height: '100%',
    // height: Dimensions.get('screen').height,
  },
  imageLogin: {
    width: '100%',
    height: verticalScale(300),
  },
  arrowBtn: {
    position: 'absolute',
    top: 25,
    left: 25,
    width: 42,
    height: 42,
    backgroundColor: Colors.WHITE,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  bottomSheetTop: {
    width: '100%',
    backgroundColor: 'red',
  },

  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: verticalScale(space_80),
    alignItems: 'center',
  },
  borderStyle: {
    paddingVertical: verticalScale(space_16),
    justifyContent: 'center',
    alignItems: 'center',
  },
  bShSvg: {
    alignItems: 'center',
    paddingBottom: verticalScale(space_16),
    width: '100%',
  },
  CenterContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadowL1T1: {
    shadowColor: Colors.BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.12,
    shadowRadius: 1,
    elevation: 1,
    borderRadius: 10,
    backgroundColor: Colors.GRAY_1100,
  },
  shadowL2T1: {
    shadowColor: Colors.BLACK,
    shadowOffset: {
      width: 0,
      height: 1.5,
    },
    shadowOpacity: 0.24,
    shadowRadius: 1,
    elevation: 2,
    borderRadius: 10,
    backgroundColor: Colors.GRAY_1100,
  },
  shadowL2T1Red: {
    shadowColor: Colors.RED_100,
    shadowOffset: {
      width: 0,
      height: 1.5,
    },
    shadowOpacity: 0.24,
    shadowRadius: 1,
    elevation: 2,
    borderRadius: 10,
    backgroundColor: Colors.RED_1000,
  },
  borderRadius: {
    borderRadius: 10,
  },
  shadowL1T2: {
    shadowColor: Colors.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 1,
    borderRadius: 10,
    backgroundColor: Colors.GRAY_1100,
  },
  shadowL2T2: {
    shadowColor: Colors.BLACK,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
    borderRadius: 10,
    backgroundColor: Colors.GRAY_1100,
  },
  shadowL1T3: {
    shadowColor: Colors.BLACK,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 2,
    backgroundColor: Colors.WHITE,
  },
  txt_13_bold_Green_100: {
    fontSize: scale(13),
    fontFamily: fontFamily.semibold,
    color: Colors.GREEN_100,
  },
  txt_12_Green_100: {
    fontSize: scale(12),
    fontFamily: fontFamily.regular,
    color: Colors.GREEN_100,
  },
  txt_13_bold_Gray_200: {
    fontFamily: fontFamily.semibold,
    color: Colors.GRAY_200,
    fontSize: scale(13),
  },
  txt_13_Gray_200: {
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_200,
    fontSize: scale(13),
  },
  txt_13_Gray_300: {
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_300,
    fontSize: scale(13),
  },
  txt_13_Gray_400: {
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_400,
    fontSize: scale(13),
  },
  txt_13_Red: {
    fontFamily: fontFamily.regular,
    fontSize: scale(13),
    color: Colors.RED_500,
  },
  txt_13_bold_Red: {
    fontFamily: fontFamily.bold,
    fontSize: scale(13),
    color: Colors.RED_500,
  },
  txt_10_Red: {
    fontFamily: fontFamily.bold,
    fontSize: scale(10),
    color: Colors.RED_500,
  },
  txt_10_bold_Gray_100: {
    fontSize: scale(10),
    fontFamily: fontFamily.semibold,
    color: Colors.GRAY_100,
  },
  txt_10_Green_300: {
    fontSize: scale(10),
    fontFamily: fontFamily.semibold,
    color: Colors.GREEN_300,
  },
  txt_10_Gray_100: {
    fontSize: scale(10),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_100,
  },
  txt_10_Gray_200: {
    color: Colors.GRAY_200,
    fontSize: scale(10),
    fontFamily: fontFamily.regular,
  },
  txt_10_Gray_300: {
    color: Colors.GRAY_300,
    fontSize: scale(10),
    fontFamily: fontFamily.regular,
  },
  txt_10_Gray_400: {
    fontSize: scale(10),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_400,
  },
  txt_10_Gray_600: {
    color: Colors.GRAY_600,
    fontSize: scale(10),
    fontFamily: fontFamily.regular,
  },
  txt_10_Gray_1000: {
    color: Colors.GRAY_1000,
    fontSize: scale(10),
    fontFamily: fontFamily.regular,
  },
  txt_16_Green_300: {
    fontSize: scale(16),
    fontFamily: fontFamily.regular,
    color: Colors.GREEN_300,
  },
  txt_16_Gray_100: {
    fontSize: scale(16),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_100,
  },
  txt_16_Gray_200: {
    fontSize: scale(16),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_200,
  },
  txt_16_Gray_300: {
    fontSize: scale(16),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_300,
  },
  txt_16_Gray_400: {
    fontSize: scale(16),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_400,
  },
  txt_16_Blue_600: {
    color: Colors.BLUE_600,
    fontSize: scale(16),
    fontFamily: fontFamily.regular,
  },
  txt_13_Gray_500: {
    fontSize: scale(13),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_500,
  },
  txt_13_Gray_600: {
    fontSize: scale(13),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_600,
  },
  txt_13_bold_Gray_600: {
    fontSize: scale(13),
    fontFamily: fontFamily.bold,
    color: Colors.GRAY_600,
  },
  txt_18_Gray_100: {
    fontSize: scale(18),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_100,
  },
  txt_20_bold_Gray_100: {
    fontSize: scale(20),
    fontFamily: fontFamily.semibold,
    color: Colors.GRAY_100,
  },
  txt_20_bold_Green_100: {
    fontSize: scale(20),
    fontFamily: fontFamily.semibold,
    color: Colors.GREEN_100,
  },
  txt_20_Green_100: {
    fontSize: scale(20),
    fontFamily: fontFamily.regular,
    color: Colors.GREEN_100,
  },
  txt_20_Green_600: {
    fontSize: scale(20),
    fontFamily: fontFamily.regular,
    color: Colors.GREEN_600,
  },
  txt_20_Gray_100: {
    fontSize: scale(20),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_100,
  },
  txt_20_Gray_300: {
    fontSize: scale(20),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_300,
  },
  txt_20_Gray_500: {
    fontSize: scale(20),
    fontFamily: fontFamily.bold,
    color: Colors.GRAY_500,
  },
  mainCard: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_8),
  },
  contentCard: {
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  txt_13_Green_100: {
    color: Colors.GREEN_100,
    fontFamily: fontFamily.regular,
    fontSize: scale(13),
  },
  header_20_Green_100: {
    fontSize: scale(20),
    fontFamily: fontFamily.semibold,
    color: Colors.GREEN_100,
  },
  txt_16_Green_100: {
    fontFamily: fontFamily.regular,
    color: Colors.GREEN_100,
    fontSize: scale(16),
  },
  txt_16_bold_Green_100: {
    fontFamily: fontFamily.semibold,
    color: Colors.GREEN_100,
    fontSize: scale(16),
  },
  txt_16_bold_Gray_100: {
    fontFamily: fontFamily.semibold,
    color: Colors.GRAY_100,
    fontSize: scale(16),
  },
  txt_8_Purple_200: {
    fontFamily: fontFamily.regular,
    fontSize: scale(8),
    color: Colors.PURPLE_200,
  },
  txt_10_Blue_100: {
    fontFamily: fontFamily.regular,
    fontSize: scale(10),
    color: Colors.BLUE_100,
  },
  txt_12_Blue_100: {
    fontFamily: fontFamily.regular,
    fontSize: scale(12),
    color: Colors.BLUE_100,
  },
  mainContent: {
    flex: 1,
    marginTop: verticalScale(95),
  },
  txt_8_Red: {
    fontFamily: fontFamily.regular,
    fontSize: scale(8),
    color: Colors.RED_500,
  },
  txt_13_bold_Gray_100: {
    fontFamily: fontFamily.semibold,
    color: Colors.GRAY_100,
    fontSize: scale(13),
  },
  txt_8_Gray_400: {
    fontSize: scale(8),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_400,
  },
  flex: {
    flex: 1,
  },
  flexDirectionRow: {
    flexDirection: 'row',
  },
  headerGray_100: {
    fontSize: scale(20),
    fontFamily: fontFamily.bold,
    color: Colors.GRAY_100,
  },
  headerGray_200: {
    fontSize: scale(20),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_200,
    fontWeight: '700',
  },
  txt_11_Red: {
    fontFamily: fontFamily.regular,
    fontSize: scale(11),
    color: Colors.RED_500,
  },
  txt_11_bold_Red: {
    fontFamily: fontFamily.bold,
    fontSize: scale(11),
    color: Colors.RED_500,
  },
  txt_14_Green_100: {
    fontFamily: fontFamily.regular,
    color: Colors.GREEN_100,
    fontSize: scale(14),
  },
  txt_14_Gray_100: {
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_100,
    fontSize: scale(14),
  },
  txt_14_Gray_200: {
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_200,
    fontSize: scale(14),
  },
  txt_14_Gray_300: {
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_300,
    fontSize: scale(14),
  },
  txt_14_Gray_400: {
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_400,
    fontSize: scale(14),
  },
  txt_13_Gray_100: {
    color: Colors.GRAY_100,
    fontFamily: fontFamily.regular,
    fontSize: scale(13),
  },
  txt_11_Gray_100: {
    fontSize: scale(11),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_100,
  },
  txt_11_Gray_300: {
    fontSize: scale(11),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_300,
  },
  txt_11_Gray_400: {
    fontSize: scale(11),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_400,
  },
  txt_11_Bold_Gray_400: {
    fontSize: scale(11),
    fontFamily: fontFamily.semibold,
    color: Colors.GRAY_400,
  },
  txt_11_Bold_Gray_100: {
    fontSize: scale(11),
    fontFamily: fontFamily.semibold,
    color: Colors.GRAY_100,
  },
  txt_11_400_Gray_100: {
    fontSize: scale(11),
    fontFamily: fontFamily.bold,
    color: Colors.GRAY_100,
    fontWeight: '400',
  },
  txt_12_400_Gray_100: {
    fontSize: scale(12),
    fontFamily: fontFamily.bold,
    color: Colors.GRAY_100,
    fontWeight: '400',
  },
  txt_12_Gray_600: {
    fontSize: scale(12),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_600,
  },
  txt_13_400_Gray_400: {
    fontFamily: fontFamily.regular,
    fontSize: scale(13),
    color: Colors.GRAY_400,
    fontWeight: '400',
  },
  txt_13_400_Gray_100: {
    fontSize: scale(13),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_300,
    fontWeight: '400',
  },
  txt_14_400_Gray_400: {
    fontSize: scale(14),
    fontFamily: fontFamily.regular,
    color: Colors.GRAY_400,
    fontWeight: '400',
  },
  txt_16_Red_500: {
    fontFamily: fontFamily.semibold,
    fontSize: scale(16),
    color: Colors.RED_500,
  },
  viewCenter: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  dropdownContent: {
    maxHeight: '95%',
  },
  dropdown: {
    height: verticalScale(space_48),
    borderColor: Colors.GRAY_300,
    borderWidth: 0.8,
    borderRadius: 10,
    paddingHorizontal: scale(space_8),
    backgroundColor: Colors.WHITE,
    zIndex: 5,
  },
});
