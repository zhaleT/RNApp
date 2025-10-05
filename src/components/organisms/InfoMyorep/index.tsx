import {StyleSheet, Text, View} from 'react-native';
import React, {memo, useMemo} from 'react';
import {CustomButton, ModalMain} from '~/components';
import {space_20, space_4, space_8} from '~/constants';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';

// Types
interface Props {
  show: boolean;
  close: () => void;
}

interface SetType {
  title: string;
  description: string;
}

// Props Comparison Functions
const arePropsEqual = {
  setTypeItem: (prevProps: {type: SetType}, nextProps: {type: SetType}) => {
    return (
      prevProps.type.title === nextProps.type.title &&
      prevProps.type.description === nextProps.type.description
    );
  },
  modal: (prevProps: Props, nextProps: Props) => {
    return prevProps.show === nextProps.show;
  },
};

// Memoized Components
const SetTypeItem = memo(
  ({type}: {type: SetType}) => (
    <Text style={[Gstyles.txt_13_bold_Gray_100, styles.txtHeader]}>
      {`${type.title}: `}
      <Text style={[Gstyles.txt_13_Gray_100, styles.txt]}>
        {type.description}
      </Text>
    </Text>
  ),
  arePropsEqual.setTypeItem,
);

// Provider Component
const SET_TYPES = [
  {
    title: '1. Regular',
    description:
      'perform sets normally by hitting rep target or week over week RIR target',
  },
  {
    title: '2. Myoreps',
    description:
      'If you pause for 5–15 seconds during a set, then do more reps to reach your target reps or RIR, log the total reps for that set.',
  },
  {
    title: '3. Myorep match',
    description:
      'If you pause for 5–15 seconds during a set, then keep going until you match the rep count of your previous set, log your total reps for that set.',
  },
] as const;

// Main Component
const InfoMyorep = memo(({show, close}: Props) => {
  const modalContent = useMemo(
    () => (
      <View style={styles.content}>
        <Text
          style={[
            Gstyles.txt_16_bold_Green_100,
            styles.txtHeader,
            {marginBottom: verticalScale(space_20)},
          ]}>
          Set types
        </Text>
        <Text style={[Gstyles.txt_13_Gray_100, styles.txt]}>
          keep track of how you performed your sets by specifying a type:
        </Text>
        <View>
          {SET_TYPES.map((type, index) => (
            <SetTypeItem key={index} type={type} />
          ))}
        </View>
        <View style={styles.btn}>
          <CustomButton type="small-primary" text="Got it!" onPress={close} />
        </View>
      </View>
    ),
    [close],
  );

  return (
    <ModalMain show={show} backgroundClick={close}>
      {modalContent}
    </ModalMain>
  );
}, arePropsEqual.modal);

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_8),
    marginTop: verticalScale(space_8),
  },
  txtHeader: {
    paddingLeft: scale(space_4),
    marginVertical: verticalScale(space_8),
  },
  txt: {
    marginLeft: scale(space_4),
  },
  btn: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: verticalScale(space_20),
  },
});

// Wrapped Component with Provider
const WrappedInfoMyorep: React.FC<Props> = props => <InfoMyorep {...props} />;

export default WrappedInfoMyorep;
