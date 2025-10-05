import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  TextInput,
  Platform,
  StyleSheet,
  TextStyle,
  View,
  Text,
  TextInputProps,
  Keyboard,
} from 'react-native';
import {useController} from 'react-hook-form';
import {fontFamily, scale, verticalScale} from '~/utils/styles';
import {Colors} from '~/style';
import {Gstyles} from '~/style/Gstyles';
import {space_4, space_8, space_12, space_16, space_28} from '~/constants';

interface CustomInputSetProps extends Partial<TextInputProps> {
  color?: string;
  name: string;
  keyboardType?: TextInputProps['keyboardType'];
  textArea?: boolean;
  maxtextArea?: boolean;
  inputStyle?: TextStyle;
  rightText?: string;
  disabled?: boolean;
  rightComponent?: React.ReactNode;
  rightComponentIcon?: boolean;
  height?: number;
  autoFocus?: boolean;
  FontFamily?: string;
  width?: string | number;
  onSubmitEditing?: () => void;
  onChangeTxt?: (text: string) => void;
  placeholder?: string;
  setIndexInput?: (index: number) => void;
  offer?: string;
  onBlur?: () => void;
}
const indexMap: Record<string, number> = {
  weight: 0,
  reps: 1,
  notes: 2,
  injuries: 3,
};
const CustomInputSetBase = React.forwardRef<TextInput, CustomInputSetProps>(
  ({
    name,
    color,
    keyboardType,
    textArea = false,
    maxtextArea = false,
    inputStyle = styles.input,
    rightText,
    disabled,
    rightComponent,
    rightComponentIcon,
    height = 28,
    autoFocus,
    FontFamily,
    width = '100%',
    onSubmitEditing,
    onChangeTxt = () => {},
    placeholder,
    setIndexInput = () => {},
    onBlur = () => {},
  }) => {
    const {field, fieldState} = useController({name});
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef<TextInput>(null);
    const initialFocusRef = useRef(false);
    const hasSelectedRef = useRef(false);
    const focusTimeoutRef = useRef<NodeJS.Timeout>();

    // Cleanup on unmount
    useEffect(() => {
      return () => {
        if (focusTimeoutRef.current) {
          clearTimeout(focusTimeoutRef.current);
        }
        initialFocusRef.current = false;
        hasSelectedRef.current = false;
      };
    }, []);

    // Memoized styles
    const containerStyle = useMemo(
      () => ({
        width,
        paddingHorizontal: scale(space_4),
      }),
      [width],
    );

    const inputContainerStyle = useMemo(
      () => [
        maxtextArea
          ? {height: verticalScale(height || 45)}
          : textArea
          ? {height: verticalScale(height * 2)}
          : {height: verticalScale(height || 45)},
        {
          flexDirection: 'row',
          paddingLeft: scale(space_4),
          borderWidth: isFocused || fieldState?.error ? 1 : 0,
          alignItems: 'center',
          backgroundColor: Colors.GRAY_900,
          justifyContent: 'center',
          borderRadius: 2,
          borderColor:
            fieldState?.error && (isFocused || field?.value?.length > 0)
              ? Colors.RED_500
              : isFocused
              ? Colors.GREEN_400
              : Colors.GRAY_900,
        },
      ],
      [
        maxtextArea,
        textArea,
        height,
        isFocused,
        fieldState?.error,
        field?.value?.length,
      ],
    );

    const inputWrapperStyle = useMemo(
      () => [
        Gstyles.flexDirectionRow,
        {
          alignItems: 'center',
          paddingHorizontal: scale(space_4),
        },
        rightComponentIcon && field.value === ''
          ? {paddingRight: scale(space_8)}
          : {},
      ],
      [rightComponentIcon, field.value],
    );

    const textInputStyle = useMemo(
      () => [
        {
          paddingLeft: scale(space_8),
          height: verticalScale(height || 45),
          fontSize: scale(13),
          fontFamily: FontFamily || fontFamily.bold,
          textAlignVertical: textArea ? 'top' : 'center',
          color: color || Colors.GRAY_100,
        },
        Platform.OS === 'android' && {
          paddingTop: 0,
          paddingBottom: 0,
        },
        inputStyle,
      ],
      [height, FontFamily, textArea, color, inputStyle],
    );

    // Handlers
    const handleFocus = useCallback(() => {
      if (!hasSelectedRef.current && !autoFocus) {
        setIsFocused(true);
        if (name) {
          const index = indexMap[name];
          if (index !== undefined) {
            setIndexInput(index);
          }
        }
      }
    }, [name, setIndexInput, autoFocus]);

    const handleBlur = useCallback(() => {
      setIsFocused(false);
      hasSelectedRef.current = false;
      initialFocusRef.current = false;
      onBlur();
    }, [onBlur]);

    const handleChangeText = useCallback(
      (text: string) => {
        field.onChange(text);
        onChangeTxt(text);
        hasSelectedRef.current = true;
      },
      [field, onChangeTxt],
    );

    useLayoutEffect(() => {
      if (
        autoFocus &&
        !initialFocusRef.current &&
        !hasSelectedRef.current &&
        !disabled
      ) {
        requestAnimationFrame(() => {
          focusTimeoutRef.current = setTimeout(() => {
            if (inputRef.current) {
              inputRef.current.focus();
              initialFocusRef.current = true;

              if (
                field.value?.length > 1 &&
                (name === 'weight' || name === 'reps')
              ) {
                inputRef.current.setSelection(0, field.value.length);
                hasSelectedRef.current = true;
              }
            }
          }, 100);
        });
      }
    }, [autoFocus, disabled, field.value, name]);

    const onSubmitEditing1 = useCallback(() => {
      if (onSubmitEditing) {
        requestAnimationFrame(() => {
          // Keyboard.dismiss();
          // inputRef.current?.blur();
          setIsFocused(false);
          hasSelectedRef.current = false;
          onSubmitEditing();
        });
      }
    }, [onSubmitEditing]);

    return (
      <View style={containerStyle}>
        <View style={{zIndex: 59}} />
        <View style={inputContainerStyle}>
          <View style={inputWrapperStyle}>
            <TextInput
              ref={inputRef}
              placeholder={placeholder}
              placeholderTextColor={Colors.GRAY_400}
              value={field.value}
              onFocus={handleFocus}
              onSubmitEditing={onSubmitEditing1}
              blurOnSubmit={false}
              onBlur={handleBlur}
              editable={!disabled}
              autoCapitalize="none"
              keyboardType={keyboardType}
              returnKeyType="done"
              onChangeText={handleChangeText}
              maxLength={250}
              multiline={textArea || maxtextArea}
              textAlignVertical={textArea ? 'top' : 'center'}
              style={textInputStyle}
            />
            {rightText && (
              <Text style={[Gstyles.txt_10_Gray_300]}>{rightText}</Text>
            )}
          </View>
          {rightComponentIcon && rightComponent}
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  input: {
    flex: 1,
    fontFamily: fontFamily.regular,
    height: verticalScale(space_28),
  },
  viewIconOffer: {
    top: -verticalScale(space_12),
    right: scale(space_4),
    backgroundColor: Colors.GRAY_900,
    zIndex: 99,
    width: verticalScale(space_16),
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});

const CustomInputSet = React.memo(
  CustomInputSetBase,
  (prevProps, nextProps) =>
    prevProps.color === nextProps.color &&
    prevProps.keyboardType === nextProps.keyboardType &&
    prevProps.textArea === nextProps.textArea &&
    prevProps.maxtextArea === nextProps.maxtextArea &&
    prevProps.inputStyle === nextProps.inputStyle &&
    prevProps.rightText === nextProps.rightText &&
    prevProps.disabled === nextProps.disabled &&
    prevProps.rightComponent === nextProps.rightComponent &&
    prevProps.rightComponentIcon === nextProps.rightComponentIcon &&
    prevProps.height === nextProps.height &&
    prevProps.autoFocus === nextProps.autoFocus &&
    prevProps.FontFamily === nextProps.FontFamily &&
    prevProps.width === nextProps.width &&
    prevProps.onSubmitEditing === nextProps.onSubmitEditing &&
    prevProps.onChangeTxt === nextProps.onChangeTxt &&
    prevProps.placeholder === nextProps.placeholder &&
    prevProps.setIndexInput === nextProps.setIndexInput,
);

export default CustomInputSet;
