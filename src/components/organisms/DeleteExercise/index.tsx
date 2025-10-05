import React, {memo, useMemo, useCallback, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {ModalMain, CustomButton} from '~/components';
import {space_12, space_20, space_32, space_8} from '~/constants';
import {Colors} from '~/style';
import {CheckBoxNoSvg, CheckBoxSvg} from '~/assets/icons';
import {ItemStartWorkout} from '~/types/startWorkout';

export interface DeleteExerciseProps {
  show: boolean;
  close: () => void;
  delete: (repeat: boolean) => void;
  item: ItemStartWorkout;
}

export interface WarningMessageProps {
  name: string;
}

export interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
}

export interface ButtonGroupProps {
  onClose: () => void;
  onDelete: () => void;
}

// Memoized Components
const WarningMessage = memo(({name}: WarningMessageProps) => (
  <View style={styles.viewText}>
    <Text style={[Gstyles.headerGray_200]}>Delete Exercise</Text>
    <View style={styles.viewDelete}>
      <Text style={Gstyles.txt_13_Gray_100}>
        Deleting an exercise from your workout will delete all of its sets, even
        if you have already completed them.
      </Text>
    </View>
    <Text style={[Gstyles.txt_16_Gray_100, styles.text]}>
      Are you sure you want to delete
      <Text style={styles.boldText}> {name} </Text>
      from your workout?
    </Text>
  </View>
));

const Checkbox = memo(({checked, onToggle}: CheckboxProps) => (
  <TouchableOpacity onPress={onToggle} style={styles.viewCheck}>
    {checked ? <CheckBoxSvg size="20" /> : <CheckBoxNoSvg size="20" />}
    <Text style={[Gstyles.txt_13_Gray_100, styles.modalText]}>
      Repeat until the end of this mesocycle
    </Text>
  </TouchableOpacity>
));

const ButtonGroup = memo(({onClose, onDelete}: ButtonGroupProps) => (
  <View style={styles.viewBtn}>
    <CustomButton type="small-tertiary" text="Cancel" onPress={onClose} />
    <CustomButton type="small-error" text="Delete" onPress={onDelete} />
  </View>
));

// Props Comparison Function
const arePropsEqual = (
  prevProps: DeleteExerciseProps,
  nextProps: DeleteExerciseProps,
): boolean => {
  return (
    prevProps.show === nextProps.show &&
    prevProps.item === nextProps.item &&
    prevProps.delete === nextProps.delete &&
    prevProps.close === nextProps.close
  );
};

// Main Component
const DeleteExercise = memo(
  ({show, close, delete: handleDelete, item}: DeleteExerciseProps) => {
    const [check, setCheck] = useState(false);

    const toggleCheck = useCallback(() => {
      setCheck(prev => !prev);
    }, []);

    const handleDeleteConfirm = useCallback(() => {
      handleDelete(check);
    }, [check, handleDelete]);

    const content = useMemo(
      () => (
        <View style={styles.contentContainer}>
          <WarningMessage name={item.name} />
          <Checkbox checked={check} onToggle={toggleCheck} />
          <ButtonGroup onClose={close} onDelete={handleDeleteConfirm} />
        </View>
      ),
      [item.name, check, toggleCheck, close, handleDeleteConfirm],
    );

    return (
      <ModalMain show={show} backgroundClick={close}>
        <View style={styles.mainContainer}>{content}</View>
      </ModalMain>
    );
  },
  arePropsEqual,
);

DeleteExercise.displayName = 'DeleteExercise';

// Styles
const styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
  },
  text: {
    textAlign: 'justify',
    paddingTop: verticalScale(space_12),
    paddingHorizontal: scale(space_12),
  },
  boldText: {
    fontWeight: 'bold',
  },
  viewText: {
    marginTop: verticalScale(space_8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  viewDelete: {
    backgroundColor: Colors.RED_800,
    paddingHorizontal: scale(space_12),
    paddingVertical: verticalScale(space_12),
    textAlign: 'justify',
    paddingTop: verticalScale(space_12),
    marginTop: verticalScale(space_12),
  },
  viewCheck: {
    flexDirection: 'row',
    marginTop: verticalScale(space_20),
    width: '100%',
    paddingHorizontal: scale(space_32),
  },
  modalText: {
    textAlign: 'left',
    paddingBottom: verticalScale(space_32),
    paddingHorizontal: scale(space_12),
  },
});

export default DeleteExercise;
