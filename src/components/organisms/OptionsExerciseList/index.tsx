import React, {memo} from 'react';
import {DeleteExercise, MoveExercise, ReplaceExercise} from '~/components';
import {useOptionsExercise} from '~/hooks/useStartWrokout';
import {OptionsModalProps} from '~/types/startWorkout';

const OptionsExerciseList: React.FC<OptionsModalProps> = memo(
  ({type, show, close, item, data, moveClick}) => {
    const {replaceClick, removeClick} = useOptionsExercise(
      item,
      type,
      data,
      close,
    );
    return (
      <>
        {type === 'replace' ? (
          <ReplaceExercise
            show={show}
            onPress={(exercise, groupId, repeatAll) =>
              replaceClick(exercise, groupId, repeatAll)
            }
            close={close}
            item={item}
          />
        ) : type === 'remove' ? (
          <DeleteExercise
            show={show}
            delete={(repeat: boolean) => removeClick(repeat)}
            close={close}
            item={item}
          />
        ) : (
          <MoveExercise
            show={show}
            onPress={(repeatAll: boolean) => moveClick(repeatAll)}
            close={close}
            txtBtn={type}
          />
        )}
      </>
    );
  },
  (prevProps, nextProps) =>
    prevProps.close === nextProps.close &&
    prevProps.item === nextProps.item &&
    prevProps.show === nextProps.show,
);
OptionsExerciseList.displayName = 'OptionsExerciseList';
export default OptionsExerciseList;
