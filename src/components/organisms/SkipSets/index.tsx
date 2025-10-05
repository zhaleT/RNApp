// SkipSets.tsx

import React, {useCallback} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {CustomButton, ModalMain} from '~/components';
import {space_16, space_20, space_24, space_4, space_8} from '~/constants';
import {Colors} from '~/style';
import {WarningSvg} from '~/assets/icons';

// Types
interface SkipSetsProps {
  show: boolean;
  close: () => void;
  skipSet: () => void;
}

// Custom Hooks
const useSkipActions = (close: () => void, skipSet: () => void) => {
  const onClose = useCallback(() => {
    close();
  }, [close]);

  const onSkip = useCallback(() => {
    skipSet();
  }, [skipSet]);

  return {onClose, onSkip};
};

// Components
const WarningMessage: React.FC = React.memo(() => (
  <View style={styles.viewWarrning}>
    <WarningSvg size="15" />
    <Text style={[Gstyles.txt_13_Gray_100, styles.text]}>
      this will not affect already completed sets
    </Text>
  </View>
));

const Description: React.FC = React.memo(() => (
  <Text style={[Gstyles.txt_13_Gray_100, styles.description]}>
    This will mark all unfinished sets as skipped.
  </Text>
));

const ActionButtons = React.memo(
  ({onClose, onSkip}: {onClose: () => void; onSkip: () => void}) => {
    return (
      <View style={styles.viewBtn}>
        <CustomButton type="small-tertiary" text="cancel" onPress={onClose} />
        <CustomButton type="small-error" text="Skip sets" onPress={onSkip} />
      </View>
    );
  },
);

// Main Component
const SkipSets: React.FC<SkipSetsProps> = React.memo(
  ({show, close, skipSet}) => {
    const {onClose, onSkip} = useSkipActions(close, skipSet);

    return (
      <ModalMain show={show} backgroundClick={close}>
        <View style={styles.mainContainer}>
          <Text style={[Gstyles.header_20_Green_100]}>
            Skip remaining sets?
          </Text>
          <WarningMessage />
          <Description />
          <ActionButtons onClose={onClose} onSkip={onSkip} />
        </View>
      </ModalMain>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.show === nextProps.show &&
      prevProps.close === nextProps.close &&
      prevProps.skipSet === nextProps.skipSet
    );
  },
);

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    color: Colors.WHITE,
    marginLeft: verticalScale(space_4),
  },
  viewWarrning: {
    backgroundColor: Colors.YELLOW_200,
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_4),
    flexDirection: 'row',
    marginTop: verticalScale(space_20),
  },
  mainContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: scale(space_20),
    paddingVertical: verticalScale(space_20),
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: verticalScale(space_24),
    width: '100%',
    alignItems: 'center',
  },
  description: {
    marginTop: verticalScale(space_16),
  },
});

export default SkipSets;
