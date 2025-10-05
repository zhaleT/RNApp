import React, {memo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {space_32, space_4, space_8} from '~/constants';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {ProgressBarProps} from '~/types/weeklyCh';
import {scale, verticalScale} from '~/utils/styles';

const Steper = memo(
  ({
    title,
    filled,
    borderRadius,
  }: {
    title: string;
    filled?: boolean;
    borderRadius?: number;
  }) => {
    const text = title || '';
    return (
      <View
        style={[
          styles.step,
          filled
            ? {
                backgroundColor: Colors.GREEN_100,
                borderColor: Colors.GREEN_100,
              }
            : {
                backgroundColor: 'transparent',
                borderColor: Colors.GRAY_300,
              },
          {
            borderRadius: borderRadius || 100,
          },
        ]}>
        <Text
          numberOfLines={1}
          style={[
            Gstyles.txt_13_Gray_100,
            styles.steperText,
            {color: filled ? Colors.WHITE : Colors.GRAY_300},
          ]}>
          {text}
        </Text>
      </View>
    );
  },
  (props, nextProps) => {
    return (
      props.filled === nextProps.filled &&
      props.title === nextProps.title &&
      props.borderRadius === nextProps.borderRadius
    );
  },
);

const SteperLine = memo(
  ({filled, width}: {filled?: boolean; width?: number}) => {
    return (
      <View
        style={[
          styles.steperLine,
          {
            backgroundColor: filled ? Colors.GREEN_100 : Colors.GRAY_300,
            width: width && scale(Number(width)),
          },
        ]}
      />
    );
  },
  (props, nextProps) => {
    return props.filled === nextProps.filled;
  },
);
const ProgressBar: React.FC<ProgressBarProps> = memo(
  ({step, stepArray, borderRadius, width}: ProgressBarProps) => {
    return (
      <View style={styles.stepContainer}>
        {stepArray?.map((item: any, index: number) => (
          <>
            <Steper
              filled={step === index + 1}
              title={item}
              key={Math.random() + ''}
              borderRadius={borderRadius}
            />
            {stepArray.length !== index + 1 && (
              <SteperLine filled={step === index + 1} width={width} />
            )}
          </>
        ))}
      </View>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.step === nextProps.step &&
      prevProps.stepArray === nextProps.stepArray &&
      prevProps.borderRadius === nextProps.borderRadius &&
      prevProps.width === nextProps.width
    );
  },
);
export default ProgressBar;
const styles = StyleSheet.create({
  stepContainer: {
    width: '100%',
    marginTop: verticalScale(space_32),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  step: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  steperLine: {
    height: verticalScale(1),
    flex: 1,
  },
  steperText: {
    paddingHorizontal: scale(space_8),
    paddingVertical: verticalScale(space_4),
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
