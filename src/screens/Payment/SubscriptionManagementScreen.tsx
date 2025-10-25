// src/screens/SubscriptionManagementScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useSubscription } from '~/hooks/useSubscription';
import { SubscriptionService } from '~/services/stripe/SubscriptionService';
import { Colors } from '~/style';
import { fontFamily, verticalScale } from '~/utils/styles';
import { HeaderComponent, ImageBackground, ModalContainer } from '~/components';
import { goBack } from '~/navigation/Methods';

const SubscriptionManagementScreen = () => {
  const {
    loading,
    hasAccess,
    isTrialActive,
    trialDaysLeft,
    subscription,
    refresh,
  } = useSubscription();

  const [canceling, setCanceling] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleCancelPress = () => {
    setShowCancelModal(true);
  };

  const handleConfirmCancel = async () => {
    setShowCancelModal(false);

    if (!subscription?.stripe_subscription_id) {
      Alert.alert('Error', 'No active subscription found');
      return;
    }

    setCanceling(true);

    try {
      await SubscriptionService.cancelSubscription(
        subscription.stripe_subscription_id,
      );

      // Refresh subscription status
      await refresh();

      setShowSuccessModal(true);
    } catch (error: any) {
      Alert.alert(
        'Error',
        error.message || 'Failed to cancel subscription. Please try again.',
      );
    } finally {
      setCanceling(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.GREEN_200} />
      </View>
    );
  }

  // Format تاریخ
  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const subscriptionStatus = subscription?.subscription_status || 'none';
  const isActive = subscriptionStatus === 'active';
  const isCanceled = subscriptionStatus === 'canceled';

  return (
    <ImageBackground>
      {/* Header */}
      <HeaderComponent
        isBack={true}
        namePage={'Subscription Management'}
        sideBar={true}
      />
      {/* Trial Info */}
      <View style={styles.container}>
        {isTrialActive && (
          <View style={[styles.card, styles.trialCard]}>
            <Text style={styles.cardIcon}>🎁</Text>
            <Text style={styles.cardTitle}>Trial Period Active</Text>
            <Text style={styles.cardSubtitle}>
              {trialDaysLeft} days remaining
            </Text>
            <Text style={styles.cardDescription}>
              Enjoy full access to all features during your trial period.
            </Text>
          </View>
        )}
        {/* Subscription Info */}
        {!isTrialActive && hasAccess && (
          <View style={[styles.card, styles.activeCard]}>
            <Text style={styles.cardIcon}>✅</Text>
            <Text style={styles.cardTitle}>Premium Subscription</Text>
            <Text style={styles.cardSubtitle}>
              Status: {subscriptionStatus}
            </Text>

            {subscription?.subscription_end_date && (
              <View style={styles.dateRow}>
                <Text style={styles.dateLabel}>Next billing date:</Text>
                <Text style={styles.dateValue}>
                  {formatDate(subscription.subscription_end_date)}
                </Text>
              </View>
            )}

            {subscription?.stripe_subscription_id && (
              <Text style={styles.subscriptionId}>
                ID: {subscription.stripe_subscription_id.substring(0, 20)}...
              </Text>
            )}
          </View>
        )}
        {/* No Subscription */}
        {!isTrialActive && !hasAccess && (
          <View style={[styles.card, styles.inactiveCard]}>
            <Text style={styles.cardIcon}>⏰</Text>
            <Text style={styles.cardTitle}>No Active Subscription</Text>
            <Text style={styles.cardDescription}>
              Subscribe to continue using all features.
            </Text>
          </View>
        )}
        {/* Cancel Button */}
        {isActive && !isCanceled && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancelPress}
            disabled={canceling}
          >
            {canceling ? (
              <ActivityIndicator color={Colors.WHITE} />
            ) : (
              <Text style={styles.cancelButtonText}>Cancel Subscription</Text>
            )}
          </TouchableOpacity>
        )}
        {/* Canceled Info */}
        {isCanceled && (
          <View style={[styles.card, styles.canceledCard]}>
            <Text style={styles.cardIcon}>❌</Text>
            <Text style={styles.cardTitle}>Subscription Canceled</Text>
            <Text style={styles.cardDescription}>
              Your subscription has been canceled. You can resubscribe anytime.
            </Text>
          </View>
        )}
        {/* Cancel Confirmation Modal */}
        {showCancelModal && (
          <ModalContainer
            isVisible={showCancelModal}
            onPressOk={handleConfirmCancel}
            onPressCancel={() => setShowCancelModal(false)}
            header="Cancel Subscription?"
            subTitle="Are you sure you want to cancel your subscription? You will lose access to premium features."
            okTxt="Yes, Cancel"
            cancelTxt="No, Keep It"
            danger={true}
            medium={true}
          />
        )}
        {/* Success Modal */}
        {showSuccessModal && (
          <ModalContainer
            isVisible={showSuccessModal}
            onPressOk={() => {
              setShowSuccessModal(false);
              goBack();
            }}
            header="Subscription Canceled"
            subTitle="Your subscription has been successfully canceled. You can resubscribe anytime from the Plans page."
            okTxt="OK"
            danger={false}
            medium={true}
            notExistClose={true}
          />
        )}
      </View>
    </ImageBackground>
  );
};

export default SubscriptionManagementScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: verticalScale(100),
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    marginBottom: verticalScale(16),
    alignItems: 'center',
  },
  trialCard: {
    backgroundColor: Colors.BLUE_900,
    borderWidth: 2,
    borderColor: Colors.BLUE_500,
  },
  activeCard: {
    backgroundColor: Colors.GREEN_900,
    borderWidth: 2,
    borderColor: Colors.GREEN_500,
  },
  inactiveCard: {
    backgroundColor: Colors.YELLOW_900,
    borderWidth: 2,
    borderColor: Colors.YELLOW_500,
  },
  canceledCard: {
    backgroundColor: Colors.RED_900,
    borderWidth: 2,
    borderColor: Colors.RED_500,
  },
  cardIcon: {
    fontSize: 48,
    marginBottom: verticalScale(12),
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.BLACK,
    marginBottom: verticalScale(8),
    fontFamily: fontFamily.bold,
  },
  cardSubtitle: {
    fontSize: 16,
    color: Colors.GRAY_500,
    marginBottom: verticalScale(8),
    fontFamily: fontFamily.regular,
  },
  cardDescription: {
    fontSize: 14,
    color: Colors.GRAY_500,
    textAlign: 'center',
    fontFamily: fontFamily.regular,
  },
  dateRow: {
    marginTop: verticalScale(12),
    alignItems: 'center',
  },
  dateLabel: {
    fontSize: 14,
    color: Colors.GRAY_500,
    fontFamily: fontFamily.regular,
  },
  dateValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.BLACK,
    marginTop: verticalScale(4),
    fontFamily: fontFamily.semibold,
  },
  subscriptionId: {
    fontSize: 12,
    color: Colors.GRAY_400,
    marginTop: verticalScale(12),
    fontFamily: fontFamily.regular,
  },
  cancelButton: {
    backgroundColor: Colors.RED_500,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: verticalScale(24),
  },
  cancelButtonText: {
    color: Colors.WHITE,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: fontFamily.bold,
  },
});
