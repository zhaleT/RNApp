import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TextInput,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { CardField, useStripe } from '@stripe/stripe-react-native';
import { SubscriptionService } from '~/services/stripe/SubscriptionService';
import { STRIPE_CONFIG } from '~/services/stripe/stripe.config';
import { useSelector } from 'react-redux';
import { RootState } from '~/store';
import { Colors } from '~/style';
import { fontFamily, verticalScale } from '~/utils/styles';
import { ModalContainer } from '~/components';
import { goBack, navigate } from '~/navigation/Methods';

interface Props {
  navigation: any;
}

const PaymentScreen: React.FC<Props> = ({ navigation }) => {
  const { userId, email } = useSelector((state: RootState) => state.user.value);

  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>(
    'monthly',
  );
  const [fullName, setFullName] = useState('');
  const { confirmPayment } = useStripe();
  const [loading, setLoading] = useState(false);
  const [cardComplete, setCardComplete] = useState(false);
  const [showModal, setShowModal] = useState({
    show: false,
    title: '',
    message: '',
    error: false,
  });

  const plan = STRIPE_CONFIG.plans[selectedPlan];

  const handlePayment = async () => {
    if (!fullName.trim()) {
      setShowModal({
        show: true,
        title: 'Error',
        message: 'Please enter your full name',
        error: true,
      });
      return;
    }

    if (!cardComplete) {
      setShowModal({
        show: true,
        title: 'Error',
        message: 'Please complete card information',
        error: true,
      });
      return;
    }

    setLoading(true);

    try {
      const existingStatus = await SubscriptionService.checkStatus(userId);

      if (
        existingStatus.hasSubscription &&
        existingStatus.hasAccess &&
        !existingStatus.needsPayment
      ) {
        setShowModal({
          show: true,
          title: 'Active Subscription',
          message: 'You already have an active subscription!',
          error: false,
        });
        return;
      }

      console.log('🚀 Creating subscription...');

      const result = await SubscriptionService.createSubscription({
        userId: userId,
        email: email!,
        priceId: plan.priceId,
      });

      console.log('📥 Result:', result);

      if (!result || !result.clientSecret) {
        throw new Error('clientSecret is missing');
      }

      const { error, paymentIntent } = await confirmPayment(
        result.clientSecret,
        {
          paymentMethodType: 'Card',
          paymentMethodData: {
            billingDetails: {
              email: email,
              name: fullName,
            },
          },
        },
      );

      if (error) {
        setShowModal({
          show: true,
          title: 'Payment Error',
          message: error.message,
          error: true,
        });
      } else {
        setShowModal({
          show: true,
          title: 'Success',
          message: 'Your payment was successful!',
          error: false,
        });
      }
    } catch (error: any) {
      console.error('❌ Error:', error);
      setShowModal({
        show: true,
        title: 'Error',
        message: error.message || 'Something went wrong',
        error: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: Colors.WHITE }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Header */}
          <>
            <Text style={styles.checkoutLabel}>CHECKOUT</Text>
            <Text style={styles.mainTitle}>Choose Your Plan</Text>

            {/* Plan Selection */}
            <View style={styles.plansContainer}>
              {/* Monthly Plan */}
              <TouchableOpacity
                style={[
                  styles.planCard,
                  selectedPlan === 'monthly' && styles.planCardSelected,
                ]}
                onPress={() => setSelectedPlan('monthly')}
              >
                <View style={styles.planHeader}>
                  <View
                    style={[
                      styles.radioButton,
                      selectedPlan === 'monthly' && styles.radioButtonSelected,
                    ]}
                  >
                    {selectedPlan === 'monthly' && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                  <View style={styles.planInfo}>
                    <Text style={styles.planName}>Monthly Plan</Text>
                    <Text style={styles.planPrice}>
                      ${STRIPE_CONFIG.plans.monthly.price}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>

              {/* Yearly Plan */}
              <TouchableOpacity
                style={[
                  styles.planCard,
                  selectedPlan === 'yearly' && styles.planCardSelected,
                ]}
                onPress={() => setSelectedPlan('yearly')}
              >
                <View style={styles.planHeader}>
                  <View
                    style={[
                      styles.radioButton,
                      selectedPlan === 'yearly' && styles.radioButtonSelected,
                    ]}
                  >
                    {selectedPlan === 'yearly' && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                  <View style={styles.planInfo}>
                    <Text style={styles.planName}>Yearly Plan</Text>
                    <Text style={styles.planPrice}>
                      ${STRIPE_CONFIG.plans.yearly.price}
                    </Text>
                  </View>
                  {STRIPE_CONFIG.plans.yearly.badge && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>
                        {STRIPE_CONFIG.plans.yearly.badge}
                      </Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            </View>

            {/* Payment Information */}
            <Text style={styles.sectionTitle}>Payment Information</Text>

            {/* Full Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Full Name"
                placeholderTextColor="#999"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            </View>

            {/* Card Field */}
            <View style={styles.cardFieldContainer}>
              <CardField
                postalCodeEnabled={false}
                placeholders={{
                  number: 'Card Number',
                  expiry: 'MM/YY',
                  cvc: 'CVV',
                }}
                cardStyle={styles.cardStyle}
                style={styles.cardField}
                onCardChange={cardDetails => {
                  setCardComplete(cardDetails.complete);
                }}
              />
            </View>

            {/* Complete Purchase Button */}
            <TouchableOpacity
              style={[
                styles.purchaseButton,
                (!cardComplete || loading || !fullName.trim()) &&
                  styles.purchaseButtonDisabled,
              ]}
              onPress={handlePayment}
              disabled={!cardComplete || loading || !fullName.trim()}
            >
              {loading ? (
                <ActivityIndicator color="#242121ff" />
              ) : (
                <Text style={styles.purchaseButtonText}>Complete Purchase</Text>
              )}
            </TouchableOpacity>

            {/* Security Note */}
            <Text style={styles.securityNote}>
              🔒 Secured by Stripe • Your data is encrypted
            </Text>
            {showModal.show && (
              <ModalContainer
                isVisible={showModal.show}
                onPressOk={() => {
                  setShowModal({ ...showModal, show: false });
                  goBack();
                }}
                header={showModal.title}
                subTitle={showModal.message}
                okTxt={'GOT IT!'}
                danger={showModal.error}
                medium={true}
                notExistClose={true}
              />
            )}
          </>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
  content: {
    padding: 24,
    paddingTop: verticalScale(60),
  },
  checkoutLabel: {
    fontSize: 13,
    color: Colors.GRAY_500,
    letterSpacing: 2,
    marginBottom: verticalScale(8),
    fontWeight: '400',
    fontFamily: fontFamily.regular,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.BLACK,
    marginBottom: verticalScale(32),
    fontFamily: fontFamily.bold,
  },
  plansContainer: {
    marginBottom: verticalScale(40),
  },
  planCard: {
    backgroundColor: Colors.WHITE,
    borderWidth: 2,
    borderColor: Colors.GRAY_900,
    borderRadius: 12,
    padding: 20,
    marginBottom: verticalScale(16),
  },
  planCardSelected: {
    borderColor: Colors.GREEN_200,
    backgroundColor: Colors.GREEN_1000,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.GRAY_500,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  radioButtonSelected: {
    borderColor: '#00897B',
    backgroundColor: '#00897B',
  },
  radioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.WHITE,
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.BLACK,
    marginBottom: verticalScale(4),
    fontFamily: fontFamily.bold,
  },
  planPrice: {
    fontSize: 16,
    color: Colors.GRAY_500,
  },
  badge: {
    backgroundColor: Colors.RED_500,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  badgeText: {
    color: Colors.WHITE,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: fontFamily.bold,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.BLACK,
    fontFamily: fontFamily.bold,
    marginBottom: verticalScale(24),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.GRAY_1000,
    borderRadius: 8,
    paddingHorizontal: verticalScale(16),
    paddingVertical: verticalScale(4),
    marginBottom: verticalScale(16),
  },
  inputIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.BLACK,
    paddingVertical: verticalScale(12),
  },
  cardFieldContainer: {
    marginBottom: verticalScale(24),
  },
  cardField: {
    height: verticalScale(50),
  },
  cardStyle: {
    backgroundColor: Colors.GRAY_1000,
    borderRadius: 8,
    textColor: Colors.BLACK,
    placeholderColor: Colors.GRAY_500,
  },
  purchaseButton: {
    backgroundColor: Colors.GREEN_200,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  purchaseButtonDisabled: {
    backgroundColor: Colors.GRAY_500,
  },
  purchaseButtonText: {
    color: Colors.WHITE,
    fontSize: 18,
    fontWeight: '700',
    fontFamily: fontFamily.bold,
  },
  securityNote: {
    textAlign: 'center',
    fontSize: 13,
    color: Colors.GRAY_500,
    marginBottom: verticalScale(20),
    fontFamily: fontFamily.regular,
  },
});
