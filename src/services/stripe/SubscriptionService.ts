// src/services/stripe/SubscriptionService.ts
import { supabase } from '../supabase/createClient';

interface CreateSubscriptionParams {
  userId: string;
  email: string;
  priceId: string;
}

interface SubscriptionStatus {
  hasSubscription: boolean;
  hasAccess: boolean;
  isTrialActive: boolean;
  trialDaysLeft: number;
  needsPayment: boolean;
  subscription?: any;
}

export class SubscriptionService {
  static async startTrial(userId: string): Promise<void> {
    try {
      const { data, error } = await supabase.functions.invoke(
        'stripe-payment',
        {
          body: {
            action: 'start-trial',
            userId,
          },
        },
      );

      if (error) {
        console.error('❌ Start Trial Error:', error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error starting trial:', error);
      throw error;
    }
  }

  // ✅ چک کردن وضعیت Subscription/Trial
  static async checkStatus(userId: string): Promise<SubscriptionStatus> {
    try {
      const { data, error } = await supabase.functions.invoke(
        'stripe-payment',
        {
          body: {
            action: 'check-subscription',
            userId,
          },
        },
      );
      if (error) {
        console.error('❌ Check Status Error:', error);
        throw error;
      }

      // اگر کاربر هیچ رکوردی نداره، Trial رو شروع کن
      if (!data.hasSubscription) {
        await this.startTrial(userId);
        // دوباره چک کن
        return this.checkStatus(userId);
      }

      return {
        hasSubscription: data.hasSubscription,
        hasAccess: data.hasAccess,
        isTrialActive: data.isTrialActive,
        trialDaysLeft: data.trialDaysLeft,
        needsPayment: data.needsPayment,
        subscription: data.subscription,
      };
    } catch (error) {
      console.error('Error checking subscription:', error);
      throw error;
    }
  }

  // ✅ شروع فرآیند خرید
  static async createSubscription(params: CreateSubscriptionParams) {
    try {
      console.log('📞 Creating customer...');

      // 1️⃣ ایجاد Customer
      const { data: customerData, error: customerError } =
        await supabase.functions.invoke('stripe-payment', {
          body: {
            action: 'create-customer',
            userId: params.userId,
            email: params.email,
          },
        });

      if (customerError) {
        console.error('❌ Customer Error:', customerError);
        throw customerError;
      }

      console.log('✅ Customer created:', customerData);

      // 2️⃣ ایجاد Subscription
      console.log('📞 Creating subscription...');
      const { data: subscriptionData, error: subscriptionError } =
        await supabase.functions.invoke('stripe-payment', {
          body: {
            action: 'create-subscription',
            userId: params.userId,
            customerId: customerData.customerId,
            priceId: params.priceId,
          },
        });

      if (subscriptionError) {
        console.error('❌ Subscription Error:', subscriptionError);
        throw subscriptionError;
      }

      console.log('✅ Subscription created:', subscriptionData);

      if (!subscriptionData.clientSecret) {
        console.error('❌ No clientSecret in response:', subscriptionData);
        throw new Error('Server did not return clientSecret');
      }

      return subscriptionData;
    } catch (error: any) {
      console.error('❌ Error in createSubscription:', error);

      if (error.message?.includes('Network request failed')) {
        throw new Error('مشکل در اتصال به سرور. لطفاً اینترنت خود را چک کنید.');
      }

      throw error;
    }
  }

  // ✅ دریافت اطلاعات کاربر جاری
  static async getCurrentUser() {
    const res = await supabase.auth.getUser();
    const {
      data: { user },
      error,
    } = res;
    if (error || !user) throw new Error('User not authenticated');
    return user;
  }
  static async cancelSubscription(subscriptionId: string): Promise<void> {
    try {
      console.log('📞 Canceling subscription:', subscriptionId);

      const { data, error } = await supabase.functions.invoke(
        'stripe-payment',
        {
          body: {
            action: 'cancel-subscription',
            subscriptionId,
          },
        },
      );

      if (error) {
        console.error('❌ Cancel Error:', error);
        throw error;
      }

      console.log('✅ Subscription canceled:', data);
      return data;
    } catch (error: any) {
      console.error('Error canceling subscription:', error);
      throw error;
    }
  }
}
