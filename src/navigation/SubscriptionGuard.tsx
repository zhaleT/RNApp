// src/navigation/SubscriptionGuard.tsx
import React, { useEffect, useState, useRef } from 'react';
import { useSubscription } from '~/hooks/useSubscription';
import { useRoute } from '@react-navigation/native';
import { ModalContainer } from '~/components';
import { navigate } from './Methods';

export const SubscriptionGuard = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  debugger;
  const route = useRoute();
  const [shouldShowModal, setShouldShowModal] = useState(false);
  const hasShownModalRef = useRef(false);

  const { loading, isTrialActive, hasAccess, subscription } = useSubscription();

  const isPaymentScreen = route.name === 'Payment';

  useEffect(() => {
    if (loading || isPaymentScreen) {
      return;
    }

    if (hasShownModalRef.current) {
      return;
    }

    const subscriptionStatus = subscription?.subscription_status;
    const subscriptionEndDate = subscription?.subscription_end_date;

    // ✅ چک کردن تاریخ انقضا
    const now = new Date();
    const endDate = subscriptionEndDate ? new Date(subscriptionEndDate) : null;

    const hasExpired = endDate && now > endDate;

    console.log('🔍 Subscription Check:', {
      subscriptionStatus,
      subscriptionEndDate,
      hasExpired,
      isTrialActive,
      hasAccess,
      now: now.toISOString(),
    });

    // ✅ شرط نمایش Modal:
    // 1. تاریخ گذشته باشه (subscription_end_date < now)
    // 2. Status 'active' نباشه
    // 3. Trial فعال نباشه
    // 4. Access نداشته باشه
    const shouldShow =
      hasExpired && // ✅ تاریخ گذشته
      subscriptionStatus !== 'active' && // ✅ Status active نیست
      !isTrialActive && // ✅ Trial فعال نیست
      !hasAccess; // ✅ دسترسی نداره

    if (shouldShow || shouldShow == null) {
      console.log('✅ Showing subscription expired modal');
      setShouldShowModal(true);
      hasShownModalRef.current = true;
    }
  }, [loading, isTrialActive, hasAccess, subscription, isPaymentScreen]);

  // ✅ Reset وقتی دوباره access پیدا کرد
  useEffect(() => {
    if (hasAccess) {
      console.log('🔄 User has access again, resetting modal');
      hasShownModalRef.current = false;
      setShouldShowModal(false);
    }
  }, [hasAccess]);

  const handleDismiss = () => {
    console.log('👋 Modal dismissed');
    setShouldShowModal(false);

    navigate('HomeStack', {
      screen: 'PlanSelectionRoot',
      params: {
        screen: 'PlanSelectionScreen',
      },
    });
  };

  return (
    <>
      {children}

      {shouldShowModal && (
        <ModalContainer
          isVisible={true}
          onPressOk={handleDismiss}
          header="⏰ Your subscription has expired"
          notExistClose={true}
          subTitle="To continue using the app, please choose a subscription plan."
          okTxt="Go to Plans and Subscribe"
          danger={false}
          medium={true}
        />
      )}
    </>
  );
};
