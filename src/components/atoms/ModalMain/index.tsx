import { StyleSheet, View } from 'react-native';
import React, { memo } from 'react';
import Modal from 'react-native-modal';
import { BlurView } from '@react-native-community/blur';
import { ContainerModalMain } from '~/components';
import { scale, verticalScale } from '~/utils/styles';

interface Prosps {
  children: any;
  children2?: any;
  show: boolean;
  backgroundColor?: string;
  backgroundClick?: () => void;
  marginBottom?: number | null;
}
const ModalMain: React.FC<Prosps> = memo(
  ({
    children,
    children2,
    show,
    backgroundColor,
    backgroundClick,
    marginBottom,
  }) => {
    return (
      <View style={styles.main}>
        <Modal
          isVisible={show}
          backdropOpacity={0.1}
          animationIn={'bounceIn'}
          animationOut={'bounceOut'}
          animationInTiming={150}
          useNativeDriver={true}
          animationOutTiming={75}
          onBackdropPress={() => backgroundClick && backgroundClick()}
          style={[
            styles.content,
            {
              marginBottom: marginBottom
                ? verticalScale(marginBottom)
                : verticalScale(100),
            },
          ]}
        >
          <ContainerModalMain backgroundColor={backgroundColor}>
            {children}
          </ContainerModalMain>
          {children2}
        </Modal>
        <BlurView style={styles.blurView} blurType={'light'} />
      </View>
    );
  },
  (prevProps, nextProps) =>
    prevProps.show === nextProps.show &&
    prevProps.backgroundColor === nextProps.backgroundColor &&
    prevProps.marginBottom === nextProps.marginBottom &&
    prevProps.backgroundClick === nextProps.backgroundClick &&
    prevProps.children === nextProps.children &&
    prevProps.children2 === nextProps.children2,
);
export default ModalMain;

const styles = StyleSheet.create({
  main: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    zIndex: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    zIndex: 999,
    flex: 1,
  },
  content: {
    width: '96%',
    right: scale(12),
    marginTop: verticalScale(90),
  },
});
