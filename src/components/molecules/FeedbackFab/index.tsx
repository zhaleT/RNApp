// FeedbackFab.tsx
import React, {memo, useMemo, useState} from 'react';
import {View, Animated, StyleSheet, TouchableOpacity} from 'react-native';
import {ChatSvg} from '~/assets/icons';
import {scale, verticalScale} from '~/utils/styles';
import ChatWootWidget from '@chatwoot/react-native-widget';
import {useSelector} from 'react-redux';
import Config from 'react-native-config';
import {Gstyles} from '~/style/Gstyles';
import {Colors} from '~/style';
import {space_32, space_56, space_8} from '~/constants';

// Types
interface FeedbackFabProps {
  customAttributes?: Record<string, any>;
}

interface User {
  identifier: string;
  name: string;
  avatar_url: string;
  email: string;
  identifier_hash: string;
}

// Custom Hooks
const useFeedbackAnimation = () => {
  const [scaleValue] = useState(new Animated.Value(0));

  const scaleValueInterpolation = useMemo(
    () =>
      scaleValue.interpolate({
        inputRange: [0, 0.25, 1],
        outputRange: [1, 20, 30],
      }),
    [scaleValue],
  );

  const animate = (callback: () => void) => {
    Animated.timing(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      duration: 300,
    }).start(() => {
      scaleValue.setValue(0);
      callback();
    });
  };

  return {scaleValue, scaleValueInterpolation, animate};
};

const useUserData = () => {
  const {userId, fullName, email} = useSelector(
    (state: any) => state?.user?.value,
  );

  return useMemo(
    () => ({
      identifier: userId,
      name: fullName,
      avatar_url: '',
      email: email,
      identifier_hash: '',
    }),
    [userId, fullName, email],
  );
};

// Memoized Components
const AnimatedButton = memo<{
  scaleValueInterpolation: Animated.AnimatedInterpolation<number>;
  onPress: () => void;
}>(
  ({scaleValueInterpolation, onPress}) => (
    <View style={Gstyles.shadowL2T1}>
      <View style={Gstyles.shadowL1T1}>
        <Animated.View
          style={[
            styles.container,
            {
              transform: [{scale: scaleValueInterpolation}],
            },
          ]}
        />
        <TouchableOpacity style={[styles.container]} onPress={onPress}>
          <ChatSvg />
        </TouchableOpacity>
      </View>
    </View>
  ),
  (prev, next) => prev.onPress === next.onPress,
);

AnimatedButton.displayName = 'AnimatedButton';

const ChatWidget = memo<{
  showWidget: boolean;
  toggleWidget: (show: boolean) => void;
  user: User;
  customAttributes: Record<string, any>;
}>(
  ({showWidget, toggleWidget, user, customAttributes}) =>
    showWidget ? (
      <ChatWootWidget
        websiteToken={Config.CHAT_TOKEN || ''}
        locale="en"
        baseUrl={Config.CHAT_BASEURL || ''}
        closeModal={() => toggleWidget(false)}
        isModalVisible={showWidget}
        user={user}
        customAttributes={customAttributes}
      />
    ) : null,
  (prev, next) =>
    prev.showWidget === next.showWidget && prev.user === next.user,
);

ChatWidget.displayName = 'ChatWidget';

// Main Component
const FeedbackFab: React.FC<FeedbackFabProps> = ({customAttributes = {}}) => {
  const [showWidget, toggleWidget] = useState(false);
  const {scaleValueInterpolation, animate} = useFeedbackAnimation();
  const user = useUserData();

  const handleButtonClick = () => {
    animate(() => toggleWidget(true));
  };

  const defaultCustomAttributes = {
    accountId: 1,
    pricingPlan: 'paid',
    status: 'active',
    ...customAttributes,
  };

  return (
    <View style={styles.fabStyle}>
      <AnimatedButton
        scaleValueInterpolation={scaleValueInterpolation}
        onPress={handleButtonClick}
      />
      <ChatWidget
        showWidget={showWidget}
        toggleWidget={toggleWidget}
        user={user}
        customAttributes={defaultCustomAttributes}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.GREEN_100,
    width: scale(space_56),
    height: scale(space_56),
    borderRadius: 100,
    position: 'absolute',
    right: -scale(space_8),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    zIndex: 1,
    elevation: 1,
    bottom: 0,
  },
  fabStyle: {
    position: 'absolute',
    bottom: verticalScale(space_32),
    right: scale(space_32),
    borderRadius: 100,
  },
});

// Props comparison function
const arePropsEqual = (
  prevProps: FeedbackFabProps,
  nextProps: FeedbackFabProps,
): boolean => {
  return (
    JSON.stringify(prevProps.customAttributes) ===
    JSON.stringify(nextProps.customAttributes)
  );
};

// Memoized export with display name
const MemoizedFeedbackFab = memo(FeedbackFab, arePropsEqual);
MemoizedFeedbackFab.displayName = 'FeedbackFab';

export default MemoizedFeedbackFab;
