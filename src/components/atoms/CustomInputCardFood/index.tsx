import React, {useEffect, useState} from 'react';
import {
  TextInput,
  Platform,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  Text,
} from 'react-native';
import {useController} from 'react-hook-form';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {RemoveSvg} from '~/assets/icons';
import {space_12, space_16, space_28, space_4} from '~/constants';
import {Gstyles} from '~/style/Gstyles';

export default React.forwardRef(
  (
    {
      name,
      color,
      placeholder2,
      keyboardType,
      backgroundColor = Colors.GRAY_900,
      textArea = false,
      maxtextArea = false,
      inputStyle = styles.input,
      rightText,
      disabled,
      rightComponent,
      rightComponentIcon,
      height = 28,
      rightRemoveIcon,
      autoFocus,
      FontFamily,
      width = '100%',
      opacity,
      getHeight = () => {},
      onSubmitEditing,
      rightComponentIsFocused = true,
    }: {
      color?: string;
      name: any;
      placeholder2?: string;
      keyboardType?:
        | 'default'
        | 'email-address'
        | 'numeric'
        | 'phone-pad'
        | 'number-pad'
        | 'decimal-pad'
        | 'visible-password'
        | 'ascii-capable'
        | 'numbers-and-punctuation'
        | 'url'
        | 'name-phone-pad'
        | 'twitter'
        | 'web-search'
        | undefined;
      backgroundColor?: string;
      textArea?: boolean;
      maxtextArea?: boolean;
      inputStyle?: TextStyle;
      rightText?: string;
      disabled?: boolean;
      rightComponent?: any;
      rightComponentIcon?: boolean;
      height?: number;
      rightRemoveIcon?: boolean;
      autoFocus?: boolean;
      FontFamily?: any;
      width?: any;
      opacity?: boolean;
      getHeight?: (heightMax: number) => void;
      onSubmitEditing?: any;
      rightComponentIsFocused?: boolean;
    },
    ref: any,
  ) => {
    const {field, fieldState} = useController({name});
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [heightMax, setHeightMax] = useState(45);
    const ref1 = React.useRef();
    const borderColor = Colors.GRAY_100;

    const handleFocus = () => {
      setIsFocused(true);
    };

    const handleBlur = (val: any) => {
      setIsFocused(false);
    };
    useEffect(() => {
      getHeight(heightMax);
    }, [heightMax]);
    useEffect(() => {
      if (autoFocus) ref1.current.focus();
    }, [autoFocus]);
    return (
      <View style={{width: scale(width), paddingHorizontal: scale(space_4)}}>
        <View
          style={[
            maxtextArea
              ? {height: verticalScale(heightMax)}
              : textArea
              ? {height: verticalScale(height * 2)}
              : {height: verticalScale(height || 45)},
            {
              flexDirection: 'row',
              paddingHorizontal: scale(2),
              borderWidth:
                rightComponentIsFocused && (isFocused || fieldState?.error)
                  ? 1
                  : 0,
              alignItems: 'center',
              backgroundColor: backgroundColor,
              justifyContent: 'center',
              borderRadius: 2,
              borderColor:
                fieldState?.error && (isFocused || field?.value?.length > 0)
                  ? Colors.RED_500
                  : isFocused
                  ? Colors.GREEN_400
                  : borderColor,
            },
          ]}>
          <TextInput
            autoFocus={autoFocus}
            value={field.value}
            onFocus={handleFocus}
            ref={ref1}
            onEndEditing={onSubmitEditing}
            onSubmitEditing={onSubmitEditing}
            blurOnSubmit={false}
            onBlur={handleBlur}
            editable={!disabled}
            autoCapitalize="none"
            placeholder={isFocused ? '' : placeholder2}
            keyboardType={keyboardType}
            onChangeText={text => {
              field.onChange(text);
            }}
            returnKeyType="done"
            onContentSizeChange={e => {
              setHeightMax(e.nativeEvent.contentSize.height + space_28);
            }}
            multiline={textArea || maxtextArea ? true : false}
            textAlignVertical={textArea ? 'top' : 'center'}
            placeholderTextColor={opacity ? Colors.GRAY_500 : Colors.GRAY_300}
            style={[
              maxtextArea
                ? {height: verticalScale(heightMax)}
                : textArea
                ? {height: verticalScale(height * 2)}
                : {height: verticalScale(height || 45)},

              {
                paddingLeft: scale(space_4),
                paddingTop: textArea ? verticalScale(space_12) : 0,
                paddingBottom: textArea ? verticalScale(space_12) : 0,
                fontSize: scale(12),
                fontFamily: FontFamily || fontFamily.regular,
                textAlignVertical: textArea ? 'top' : 'center',
                color: color || Colors.GRAY_100,
              },
              Platform.OS === 'ios' && {
                minHeight: verticalScale(
                  maxtextArea
                    ? heightMax
                    : textArea
                    ? height * 2
                    : height || 45,
                ),
              },
              inputStyle,
            ]}
          />

          {rightText && (
            <Text style={[Gstyles.txt_10_Gray_300, styles.txtRight]}>
              {rightText}
            </Text>
          )}
          {rightComponentIcon && rightComponent}
          {field?.value?.length > 0 && rightRemoveIcon && (
            <TouchableOpacity
              style={{paddingRight: scale(space_16)}}
              onPress={() => field.onChange('')}>
              <RemoveSvg size="18" color={fieldState.error ? true : false} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  txtRight: {
    paddingRight: scale(space_4),
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.regular,
    height: verticalScale(space_28),
  },
});
