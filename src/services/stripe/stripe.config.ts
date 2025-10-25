export const STRIPE_CONFIG = {
  // Publishable Key از Stripe (مرحله 1)
  publishableKey:
    'pk_test_51SJzfjCevFALfPGcRUWUWb4tSUQ7Nq0KQJQjezKCN552VLJMuj2gAeiBQUB7YhQ0ZZGwjcFWCLybkFNGFe9TCmKH00KQtenjyd', // ← اینجا بذار

  // URL Edge Function (بعداً میذاریم)
  edgeFunctionUrl:
    'https://xhwicmzcrqrpectawsbl.supabase.co/functions/v1/stripe-payment', // ← الان خالی بذار

  // دو پلن اشتراک
  plans: {
    monthly: {
      id: 'monthly',
      priceId: 'price_1SK2DpCevFALfPGcDKgB6zlE', // ← Monthly Price ID
      price: 9.99,
      currency: 'USD',
      interval: 'month',
      intervalLabel: 'month',
      name: 'Monthly subscription',
      description: 'Monthly payment',
    },
    yearly: {
      id: 'yearly',
      priceId: 'price_1SK2AtCevFALfPGcK3dcbxqY', // ← Yearly Price ID
      price: 99.99,
      currency: 'USD',
      interval: 'year',
      intervalLabel: 'year',
      name: 'yearly subscription',
      description: 'yearly payment',
      badge: 'Save 20%',
    },
  },

  trialDays: 30,
};
