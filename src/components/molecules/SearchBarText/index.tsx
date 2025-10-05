import React, {memo, useCallback, useRef, useState} from 'react';
import {
  TouchableOpacity,
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import {Colors} from '~/style';
import {RemoveSvg, SearchSvg} from '~/assets/icons';
import {Gstyles} from '~/style/Gstyles';
import {space_12, space_8} from '~/constants';
import {scale, verticalScale} from '~/utils/styles';
import {useDebounce} from '~/functions';

interface SearchBarProps {
  setFilteredData?: (text: string) => void;
  placeholder?: string;
  row?: boolean;
  fill?: boolean;
  txt?: string;
  SortMenu?: React.ReactNode;
  fillrow?: boolean;
  height?: string;
}
interface SearchInputProps extends Omit<TextInputProps, 'style'> {
  inputRef: React.RefObject<TextInput>;
  clear: boolean;
  customStyles: any;
}
const ClearButton = memo(({onPress}: {onPress: () => void}) => (
  <TouchableOpacity onPress={onPress}>
    <RemoveSvg />
  </TouchableOpacity>
));

const SearchInput = memo(
  ({
    inputRef,
    placeholder,
    onChangeText,
    clear,
    customStyles,
    ...props
  }: SearchInputProps) => {
    const textStyle = [
      {color: clear ? Colors.GRAY_400 : Colors.GRAY_100},
      Gstyles.txt_16_Gray_100,
      customStyles.inputText,
    ];

    return (
      <TextInput
        ref={inputRef}
        placeholder={placeholder}
        placeholderTextColor={Colors.GRAY_400}
        onChangeText={onChangeText}
        returnKeyType="done"
        style={textStyle}
        selectionColor="hsl(158, 100%, 40%)"
        {...props}
      />
    );
  },
);

const SearchBar: React.FC<SearchBarProps> = ({
  setFilteredData,
  placeholder = 'Search',
  row,
  fill,
  SortMenu,
  fillrow,
  height,
}) => {
  const [clear, setClear] = useState(true);
  const inputRef = useRef<TextInput>(null);

  const handleClear = useCallback(() => {
    setClear(true);
    inputRef.current?.clear();
    setFilteredData && setFilteredData('');
  }, [setFilteredData]);

  const debouncedSearch = useDebounce((text: string) => {
    if (text !== '') {
      setClear(false);
    }
    setFilteredData && setFilteredData(text);
  }, 500);

  const handleSearch = useCallback(
    (text: string) => {
      debouncedSearch(text);
    },
    [debouncedSearch],
  );

  return (
    <View
      style={[
        styles.container,
        height ? {height: height} : {},
        row
          ? {width: '85%'}
          : fill
          ? {width: '100%'}
          : fillrow
          ? {width: '90%'}
          : {},
      ]}>
      <View
        style={[
          placeholder ? {} : styles.Scontainer,
          row || fillrow ? {} : styles.single,
        ]}>
        <View style={[Gstyles.shadowL1T3, styles.subContainer]}>
          <View style={styles.inputContainer}>
            <View style={styles.inputSearch}>
              <SearchSvg />
              <View style={styles.viewSearch}>
                <SearchInput
                  inputRef={inputRef}
                  placeholder={placeholder}
                  onChangeText={handleSearch}
                  clear={clear}
                  customStyles={styles}
                />
              </View>
              {!clear && <ClearButton onPress={handleClear} />}
              {SortMenu}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const arePropsEqual = (
  prevProps: SearchBarProps,
  nextProps: SearchBarProps,
) => {
  return (
    prevProps.placeholder === nextProps.placeholder &&
    prevProps.row === nextProps.row &&
    prevProps.fill === nextProps.fill &&
    prevProps.txt === nextProps.txt &&
    prevProps.fillrow === nextProps.fillrow &&
    prevProps.height === nextProps.height &&
    prevProps.setFilteredData === nextProps.setFilteredData
  );
};

ClearButton.displayName = 'ClearButton';
SearchInput.displayName = 'SearchInput';
SearchBar.displayName = 'SearchBar';

export default memo(SearchBar, arePropsEqual);
const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
  },
  Scontainer: {
    marginHorizontal: scale(space_8),
    marginVertical: verticalScale(space_8),
  },
  single: {
    marginHorizontal: scale(space_12),
    paddingHorizontal: scale(space_8),
  },
  subContainer: {
    backgroundColor: Colors.GRAY_900,
    borderRadius: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputSearch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: scale(space_8),
    paddingRight: scale(space_8),
  },
  inputText: {
    textAlign: 'left',
    height: '100%',
  },
  viewSearch: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});
