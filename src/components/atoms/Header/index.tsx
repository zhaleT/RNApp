import React, {useState, useMemo, memo, useCallback} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Platform,
  ScrollView,
} from 'react-native';
import {useSelector} from 'react-redux';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import {HamburgerSvg} from '~/assets/icons';
import {goBack, navigate, toggleDrawer} from '~/navigation/Methods';
import {Colors} from '~/style';
import {TimerView, SearchBarText, Toast} from '~/components';
import {Gstyles} from '~/style/Gstyles';
import {scale, verticalScale} from '~/utils/styles';
import {space_8, space_12, space_20, space_4} from '~/constants';
import {RootState} from '~/store';

// Constants
const HEADER_CONSTANTS = {
  LAYOUT: {
    MAX_SCROLL_WIDTH: 250,
    SEARCH_CONTAINER_WIDTH: '80%',
  },
  TIMING: {
    CLICK_DELAY: 1000,
  },
  STYLE: {
    ICON_SIZE: 18,
    ANDROID_HEIGHT: 85,
    IOS_HEIGHT: 95,
  },
} as const;

// Types
interface HeaderProps {
  route?: {
    name?: string;
    params?: {
      name?: string;
    };
  };
  isBack: boolean;
  namePage?: string;
  useSearchBar?: boolean;
  timerView?: number;
  onPressBack?: () => void;
  sideBar?: boolean;
  search?: (text: string) => void;
  child?: React.ReactNode;
  component?: React.ReactNode;
}

// Sub-Components
const BackButton = memo(
  ({
    isBack,
    onClick,
    disabled,
  }: {
    isBack: boolean;
    onClick: () => void;
    disabled: boolean;
  }) => {
    if (!isBack) {
      return <View />;
    }

    return (
      <TouchableOpacity
        style={styles.leftStyle}
        onPress={onClick}
        disabled={disabled}>
        <SimpleLineIcons name="arrow-left" style={styles.arrowLeft} />
      </TouchableOpacity>
    );
  },
);

const MenuButton = memo(({sideBar}: {sideBar?: boolean}) => {
  if (sideBar === false) {
    return <View style={styles.MenuSvg} />;
  }

  return (
    <TouchableOpacity onPress={toggleDrawer} style={styles.MenuSvg}>
      <HamburgerSvg />
    </TouchableOpacity>
  );
});

const PageTitle = memo(
  ({
    route,
    namePage,
    component,
  }: {
    route?: HeaderProps['route'];
    namePage?: string;
    component?: React.ReactNode;
  }) => (
    <View style={Gstyles.flexDirectionRow}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}>
        <Text style={[styles.titleStyle, Gstyles.txt_18_Gray_100]}>
          {route?.params?.name || namePage}
        </Text>
      </ScrollView>
      {component}
    </View>
  ),
);

const SearchBarContainer = memo(
  ({
    search,
    namePage,
  }: {
    search?: (text: string) => void;
    namePage?: string;
  }) => (
    <View style={styles.searchContainer}>
      <SearchBarText
        setFilteredData={search}
        placeholder={namePage}
        fillrow={true}
        height="50%"
      />
    </View>
  ),
);

const HeaderComponent = ({
  route,
  isBack,
  namePage,
  useSearchBar,
  timerView,
  onPressBack,
  sideBar,
  search,
  child,
  component,
}: HeaderProps) => {
  const [clickBack, setClickBack] = useState(false);
  const userMesocycle = useSelector(
    (state: RootState) => state.userMesocycle.value,
  );
  const userSetting = useSelector((state: RootState) => state?.user?.value);

  // Update namePage for HomeScreen
  if (route?.name === 'HomeScreen') {
    namePage = userMesocycle?.find((p: any) => p.start)?.name;
  }

  const handleBackClick = useCallback(() => {
    if (clickBack) {
      return;
    }

    setClickBack(true);
    if (isBack) {
      onPressBack ? onPressBack() : goBack();
    }

    setTimeout(() => {
      setClickBack(false);
    }, HEADER_CONSTANTS.TIMING.CLICK_DELAY);
  }, [clickBack, isBack, onPressBack]);

  const headerHeight = useMemo(
    () => ({
      height: verticalScale(
        Platform.OS === 'android'
          ? HEADER_CONSTANTS.STYLE.ANDROID_HEIGHT
          : HEADER_CONSTANTS.STYLE.IOS_HEIGHT,
      ),
    }),
    [],
  );
  return (
    <>
      <View style={[styles.blurView, headerHeight, styles.headerStyle]}>
        <StatusBar
          backgroundColor="transparent"
          barStyle="dark-content"
          translucent
        />
        <View style={styles.content}>
          {userSetting.coacheId && userSetting.coacheId !== '' && (
            <TouchableOpacity
              onPress={() => navigate('ClientsStack')}
              style={styles.viewCoache}>
              <Text
                style={
                  Gstyles.txt_16_Gray_200
                }>{`Logged in as (${userSetting.email})`}</Text>
              <Text style={Gstyles.txt_16_Red_500}>Exit</Text>
            </TouchableOpacity>
          )}

          <View style={styles.headerStyle}>
            <BackButton
              isBack={isBack}
              onClick={handleBackClick}
              disabled={clickBack}
            />

            {useSearchBar ? (
              <SearchBarContainer search={search} namePage={namePage} />
            ) : (
              <View style={styles.layoutContainer}>
                {child || (
                  <PageTitle
                    route={route}
                    namePage={namePage}
                    component={component}
                  />
                )}
              </View>
            )}

            <MenuButton sideBar={sideBar} />

            {timerView !== undefined && (
              <View style={[styles.timerContainer, {top: timerView}]}>
                <TimerView />
              </View>
            )}
          </View>
        </View>
      </View>
      <Toast />
    </>
  );
};

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  headerStyle: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'flex-end',
    zIndex: 2,
    width: '100%',
  },
  leftStyle: {
    paddingLeft: scale(space_8),
  },
  layoutContainer: {
    alignItems: 'center',
  },
  titleStyle: {
    textAlign: 'center',
  },
  arrowLeft: {
    fontSize: HEADER_CONSTANTS.STYLE.ICON_SIZE,
    color: Colors.BLACK,
    paddingLeft: scale(space_8),
  },
  MenuSvg: {
    alignItems: 'center',
    paddingRight: scale(space_20),
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
    height: verticalScale(space_20),
  },
  scrollView: {
    maxWidth: scale(HEADER_CONSTANTS.LAYOUT.MAX_SCROLL_WIDTH),
  },
  searchContainer: {
    width: HEADER_CONSTANTS.LAYOUT.SEARCH_CONTAINER_WIDTH,
    top: verticalScale(space_12),
  },
  timerContainer: {
    position: 'absolute',
  },
  viewCoache: {
    ...Gstyles.shadowL2T1,
    backgroundColor: Colors.YELLOW_500,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: '100%',
    paddingVertical: verticalScale(space_4),
    paddingHorizontal: scale(space_12),
    borderRadius: 0,
  },
});

// Props comparison function
const arePropsEqual = (
  prevProps: HeaderProps,
  nextProps: HeaderProps,
): boolean => {
  return (
    prevProps.route?.name === nextProps.route?.name &&
    prevProps.route?.params?.name === nextProps.route?.params?.name &&
    prevProps.isBack === nextProps.isBack &&
    prevProps.namePage === nextProps.namePage &&
    prevProps.useSearchBar === nextProps.useSearchBar &&
    prevProps.timerView === nextProps.timerView &&
    prevProps.sideBar === nextProps.sideBar &&
    prevProps.search === nextProps.search &&
    prevProps.child === nextProps.child &&
    prevProps.component === nextProps.component &&
    prevProps.onPressBack === nextProps.onPressBack
  );
};

HeaderComponent.displayName = 'HeaderComponent';

export default memo(HeaderComponent, arePropsEqual);
