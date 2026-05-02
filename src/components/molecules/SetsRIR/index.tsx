import React, { memo, useMemo, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import { Colors } from '~/style';
import { Gstyles } from '~/style/Gstyles';
import { space_12, space_4 } from '~/constants';
import { scale } from '~/utils/styles';
import { calculationRIR } from '~/functions';
import { ExerciseSetsRIRProps } from '~/types/previewWorkout';

// Custom Hooks
const useRIR = (weekReload: number, startWeek: number) => {
  return useMemo(() => {
    return calculationRIR(weekReload, startWeek);
  }, [weekReload, startWeek]);
};

// Components
const SetsDisplay = memo(({ sets }: { sets?: number }) => {
  return (
    <View style={styles.center}>
      <Text style={[Gstyles.txt_10_Gray_300, styles.marginRight]}>sets:</Text>
      <Text style={Gstyles.txt_13_bold_Red}>{sets}</Text>
    </View>
  );
});
const AddComment = memo(({ addComment }: { addComment: () => void }) => {
  return (
    <TouchableOpacity style={styles.center} onPress={addComment}>
      <View style={styles.viewAddComment}>
        <Text style={Gstyles.txt_10_Blue_100}>Add Comment</Text>
      </View>
    </TouchableOpacity>
  );
});
const RIRDisplay = memo(
  ({
    rirValue,
    showModalRIR,
    onPress,
  }: {
    rirValue: string | null;
    showModalRIR?: boolean;
    onPress?: () => void;
  }) => {
    return (
      <View style={styles.center}>
        <Text style={[Gstyles.txt_10_Gray_300, styles.marginRight]}>reps:</Text>
        <TouchableOpacity
          style={[
            showModalRIR && styles.viewRIR,
            Gstyles.flexDirectionRow,
            styles.viewRIRMain,
          ]}
          onPress={onPress}
        >
          <Text style={Gstyles.txt_13_bold_Red}>{rirValue}</Text>
          <Text
            style={[
              showModalRIR ? Gstyles.txt_13_bold_Red : Gstyles.txt_10_Gray_400,
            ]}
          >
            RIR
          </Text>
        </TouchableOpacity>
      </View>
    );
  },
);

// Main Component
const SetsRIR: React.FC<ExerciseSetsRIRProps> = ({
  showModalRIR,
  sets,
  addComment,
}) => {
  const userMesocycle = useSelector((state: any) => state.userMesocycle.value);

  const rirValue = useRIR(userMesocycle?.weekReload, userMesocycle?.startWeek);

  const handleRIRPress = useCallback(() => {
    if (showModalRIR) {
      showModalRIR((prev: boolean) => {
        !prev as boolean;
      });
    }
  }, [showModalRIR]);

  return (
    <View style={styles.cardDetailStyle}>
      <SetsDisplay sets={sets} />
      <RIRDisplay
        rirValue={rirValue}
        showModalRIR={!!showModalRIR}
        onPress={handleRIRPress}
      />
      {showModalRIR && addComment ? (
        <AddComment addComment={addComment} />
      ) : (
        <View style={styles.center} />
      )}
    </View>
  );
};

// Props comparison function
const arePropsEqual = (
  prevProps: ExerciseSetsRIRProps,
  nextProps: ExerciseSetsRIRProps,
) => {
  return (
    prevProps.group === nextProps.group &&
    prevProps.showModalRIR === nextProps.showModalRIR &&
    prevProps.sets === nextProps.sets &&
    prevProps.addComment === nextProps.addComment
  );
};

// Component display names
SetsDisplay.displayName = 'SetsDisplay';
RIRDisplay.displayName = 'RIRDisplay';
SetsRIR.displayName = 'SetsRIR';

export default memo(SetsRIR, arePropsEqual);
const styles = StyleSheet.create({
  viewRIRMain: {
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  viewRIR: {
    borderBottomColor: Colors.RED_500,
    borderBottomWidth: 1,
    flexDirection: 'row',
  },
  secondNumber: {
    marginLeft: scale(space_12),
  },
  cardDetailStyle: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  center: {
    alignItems: 'center',
    flexDirection: 'row',
    width: '30%',
  },
  marginRight: {
    marginRight: scale(space_4),
  },
  viewAddComment: {
    borderBottomColor: Colors.GREEN_300,
    borderBottomWidth: 1,
    flexDirection: 'row',
  },
});
