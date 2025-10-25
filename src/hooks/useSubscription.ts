// src/hooks/useSubscription.ts
import { useState, useEffect } from 'react';
import { SubscriptionService } from '../services/stripe/SubscriptionService';
import { useSelector } from 'react-redux';

interface UseSubscriptionReturn {
  loading: boolean;
  hasAccess: boolean;
  isTrialActive: boolean;
  trialDaysLeft: number;
  needsPayment: boolean;
  subscription: any; // ✅ اضافه شد
  refresh: () => Promise<void>;
}

export const useSubscription = (): UseSubscriptionReturn => {
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const [isTrialActive, setIsTrialActive] = useState(false);
  const [trialDaysLeft, setTrialDaysLeft] = useState(0);
  const [needsPayment, setNeedsPayment] = useState(false);
  const [subscription, setSubscription] = useState<any>(null); // ✅ اضافه شد

  const { userId } = useSelector((state: any) => state.user.value);

  const checkSubscription = async () => {
    try {
      debugger;
      setLoading(true);
      const status = await SubscriptionService.checkStatus(userId);
      debugger;
      setHasAccess(status.hasAccess);
      setIsTrialActive(status.isTrialActive);
      setTrialDaysLeft(status.trialDaysLeft);
      setNeedsPayment(status.needsPayment);
      setSubscription(status.subscription); // ✅ اضافه شد
    } catch (error) {
      console.error('Error checking subscription:', error);
      setHasAccess(false);
      setNeedsPayment(true);
      setSubscription(null); // ✅ اضافه شد
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkSubscription();
  }, []);

  return {
    loading,
    hasAccess,
    isTrialActive,
    trialDaysLeft,
    needsPayment,
    subscription, // ✅ اضافه شد
    refresh: checkSubscription,
  };
};
