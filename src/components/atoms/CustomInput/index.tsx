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
import Ionicons from 'react-native-vector-icons/Ionicons';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {ErrorWrnSvg, RemoveSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_4, space_8} from '~/constants';

export default React.forwardRef(
  (
    {
      name,
      disableColor,
      placeholder,
      placeholder2,
      keyboardType,
      placeholderColor,
      backgroundColor,
      label,
      textArea = false,
      maxtextArea = false,
      inputStyle = styles.input,
      icon,
      rightText,
      disabled,
      rightComponent,
      rightComponentIcon,
      height = 45,
      rightRemoveIcon,
      fontSize = scale(14),
      autoFocus,
      inputType,
      onSubmitEditing = () => {},
      leftIcon,
      rightIcon,
      children,
      opacity,
      getHeight = () => {},
      onChangeTxt = () => {},
      textContentType,
      autoComplete,
    }: {
      disableColor?: string;
      name: any;
      placeholder?: string;
      placeholder2?: string;
      placeholderColor?: string;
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
      label?: string;
      textArea?: boolean;
      maxtextArea?: boolean;
      inputStyle?: TextStyle;
      icon?: any;
      rightText?: string;
      disabled?: boolean;
      rightComponent?: any;
      rightComponentIcon?: boolean;
      height?: number;
      rightRemoveIcon?: boolean;
      fontSize?: number;
      autoFocus?: boolean;
      inputType?: string | undefined;
      onSubmitEditing?: () => void;
      leftIcon?: boolean;
      rightIcon?: boolean;
      children?: React.ReactNode;
      opacity?: boolean;
      getHeight?: (heightMax: number) => void;
      onChangeTxt?: (text: string) => void;
      textContentType?: string;
      autoComplete?: string;
    },
    ref: any,
  ) => {
    const {field, fieldState} = useController({name});
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [secureText, setSecureText] = useState<boolean>(true);
    const [heightMax, setHeightMax] = useState(45);
    const handleSecurePassword = () => {
      setSecureText(prevState => !prevState);
    };

    const borderColor = Colors.GRAY_100;

    const handleFocus = () => {
      setIsFocused(true);
    };

    const handleBlur = (val: any) => {
      setIsFocused(false);
      if (onSubmitEditing) {
        onSubmitEditing();
      }
      field.onBlur?.(val);
    };
    useEffect(() => {
      getHeight(heightMax);
    }, [heightMax]);
    return (
      <View style={{flex: 1}}>
        <View style={{zIndex: 59}}>
          {(isFocused || field?.value?.length > 0) &&
            (placeholder || label) && (
              <View
                style={{
                  zIndex: 60,
                  position: 'absolute',
                  left: scale(space_8),
                  top: verticalScale(-space_12),
                }}>
                <View
                  style={{
                    position: 'absolute',
                    bottom: '25%',
                    zIndex: 59,
                    backgroundColor: placeholderColor || Colors.WHITE,
                    height: verticalScale(2),
                    width: '100%',
                  }}
                />
                <Text
                  style={{
                    marginLeft: scale(2),
                    marginRight: scale(space_4),
                    zIndex: 60,
                    fontSize: scale(12),
                    fontFamily: fontFamily.regular,
                    color: fieldState.error
                      ? Colors.RED_500
                      : disableColor && disableColor != ''
                      ? disableColor
                      : Colors.GRAY_300,
                    backgroundColor: placeholderColor || Colors.WHITE,
                    paddingHorizontal: scale(10),
                  }}>
                  {label ? label : placeholder}
                </Text>
              </View>
            )}
        </View>
        <View
          style={[
            maxtextArea
              ? {height: verticalScale(heightMax)}
              : textArea
              ? {height: verticalScale(height * 2)}
              : {height: verticalScale(height || 45)},
            {
              flexDirection: 'row',
              zIndex: 1,
              paddingHorizontal: scale(2),
              borderWidth: 1,
              borderRadius: 10,
              alignItems: 'center',
              backgroundColor: backgroundColor,
              justifyContent: 'center',
              borderColor:
                fieldState?.error && (isFocused || field?.value?.length > 0)
                  ? Colors.RED_500
                  : opacity
                  ? Colors.GRAY_500
                  : borderColor,
            },
          ]}>
          {leftIcon && (
            <View
              style={{
                paddingLeft: scale(15),
                paddingRight: scale(isFocused ? 0 : 3),
              }}>
              {children}
            </View>
          )}
          <TextInput
            onSubmitEditing={onSubmitEditing}
            autoFocus={autoFocus}
            ref={ref}
            value={field.value}
            onFocus={handleFocus}
            onBlur={handleBlur}
            editable={!disabled}
            autoCapitalize="none"
            placeholder={isFocused ? '' : placeholder2}
            keyboardType={keyboardType}
            // onChangeText={field.onChange}
            onContentSizeChange={e => {
              setHeightMax(e.nativeEvent.contentSize.height + 30);
            }}
            multiline={textArea || maxtextArea ? true : false}
            textAlignVertical={textArea ? 'top' : 'center'}
            secureTextEntry={inputType === 'password' ? secureText : false}
            textContentType={textContentType || 'none'}
            autoComplete={autoComplete || 'off'}
            placeholderTextColor={opacity ? Colors.GRAY_500 : Colors.GRAY_300}
            returnKeyType="done"
            onChangeText={text => {
              field.onChange(text);
              onChangeTxt && onChangeTxt(text);
            }}
            style={[
              maxtextArea
                ? {height: verticalScale(heightMax)}
                : textArea
                ? {height: verticalScale(height * 2)}
                : {height: verticalScale(height || 45)},
              inputStyle,
              {
                paddingLeft: leftIcon ? scale(8) : scale(15),
                paddingTop: textArea ? verticalScale(15) : 0,
                paddingBottom: textArea ? verticalScale(15) : 0,
                fontSize: scale(16),
                textAlignVertical: textArea ? 'top' : 'center',
                color:
                  disableColor && disableColor != ''
                    ? disableColor
                    : Colors.GRAY_100,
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
            ]}
          />
          {rightIcon && (
            <View
              style={{
                paddingLeft: scale(15),
                paddingRight: isFocused ? 0 : scale(10),
                paddingBottom: verticalScale(7),
              }}>
              {children}
            </View>
          )}
          {inputType === 'password' && (
            <TouchableOpacity
              onPress={handleSecurePassword}
              activeOpacity={0.7}
              style={{paddingRight: scale(10)}}>
              <Ionicons
                name={secureText ? 'eye-off-outline' : 'eye-outline'}
                color={
                  fieldState?.error && (isFocused || field?.value?.length > 0)
                    ? Colors.RED_500
                    : Colors.GRAY_300
                }
                size={16}
              />
            </TouchableOpacity>
          )}
          {icon && !isFocused && (
            <Ionicons
              name={icon}
              color={disabled ? Colors.GRAY_100 : Colors.GRAY_1000}
              size={16}
            />
          )}
          {(isFocused || field?.value?.length > 0) && rightText && (
            <Text
              style={{
                paddingRight: scale(15),
                fontSize: fontSize,
                fontFamily: fontFamily.regular,
                color: disabled ? Colors.GRAY_100 : Colors.GRAY_100,
              }}>
              {rightText}
            </Text>
          )}
          {rightComponentIcon && rightComponent}
          {field?.value?.length > 0 && rightRemoveIcon && (
            <TouchableOpacity
              style={{paddingRight: scale(15)}}
              onPress={() => field.onChange('')}>
              <RemoveSvg size="18" color={fieldState.error ? true : false} />
            </TouchableOpacity>
          )}
        </View>
        <View
          style={{
            position: 'absolute',
            bottom:
              name === 'confirmpassword'
                ? -verticalScale(58)
                : -verticalScale(12.5),
          }}>
          {fieldState?.error &&
            (isFocused ||
              field?.value?.length > 0 ||
              name === 'confirmpassword') && (
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <ErrorWrnSvg />
                <Text
                  style={[
                    Gstyles.txt_11_Gray_300,
                    {
                      paddingLeft: scale(2),
                      color:
                        name === 'confirmpassword'
                          ? Colors.GRAY_300
                          : Colors.RED_500,
                    },
                  ]}>
                  {fieldState.error?.message}
                </Text>
              </View>
            )}
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  input: {
    flex: 1,
    fontFamily: fontFamily.regular,
    height: '100%',
  },
});
