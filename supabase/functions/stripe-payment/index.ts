import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import Stripe from 'https://esm.sh/stripe@13.11.0';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.0';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
  apiVersion: '2023-10-16',
});

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') || '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
);

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
};

serve(async req => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // ✅ همه parameters رو یکجا بخون
    const { action, userId, email, customerId, priceId, subscriptionId } =
      await req.json();

    // ═══════════════════════════════════════════════════
    // 1️⃣ ایجاد Customer
    // ═══════════════════════════════════════════════════
    if (action === 'create-customer') {
      const customer = await stripe.customers.create({
        email,
        metadata: { userId },
      });

      return new Response(JSON.stringify({ customerId: customer.id }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ═══════════════════════════════════════════════════
    // 2️⃣ شروع Trial ۳۰ روزه
    // ═══════════════════════════════════════════════════
    if (action === 'start-trial') {
      const trialStart = new Date();
      const trialEnd = new Date(
        trialStart.getTime() + 30 * 24 * 60 * 60 * 1000,
      );

      const { error: dbError } = await supabase
        .from('user_subscriptions')
        .upsert({
          user_id: userId,
          trial_start_date: trialStart.toISOString(),
          trial_end_date: trialEnd.toISOString(),
          subscription_status: 'trial',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

      if (dbError) {
        console.error('Database error:', dbError);
        throw dbError;
      }

      return new Response(
        JSON.stringify({
          success: true,
          trialEnd: trialEnd.toISOString(),
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    // ═══════════════════════════════════════════════════
    // 3️⃣ ایجاد Subscription
    // ═══════════════════════════════════════════════════
    if (action === 'create-subscription') {
      console.log('Creating subscription for customer:', customerId);

      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: priceId }],
        payment_settings: {
          save_default_payment_method: 'on_subscription',
        },
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent'],
        collection_method: 'charge_automatically',
        cancel_at_period_end: false,
        metadata: {
          user_id: userId,
        },
      });

      console.log('Subscription created:', subscription.id);

      const invoice = subscription.latest_invoice as any;
      const paymentIntent = invoice.payment_intent;

      const { error: dbError } = await supabase
        .from('user_subscriptions')
        .update({
          stripe_customer_id: customerId,
          stripe_subscription_id: subscription.id,
          subscription_status: 'incomplete',
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', userId);

      if (dbError) {
        console.error('Database error:', dbError);
        throw dbError;
      }

      return new Response(
        JSON.stringify({
          subscriptionId: subscription.id,
          clientSecret: paymentIntent.client_secret,
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    // ═══════════════════════════════════════════════════
    // 4️⃣ چک وضعیت Subscription
    // ═══════════════════════════════════════════════════
    // supabase/functions/stripe-payment/index.ts

    if (action === 'check-subscription') {
      const { data, error } = await supabase
        .from('user_subscriptions')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      if (!data) {
        return new Response(JSON.stringify({ hasSubscription: false }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const now = new Date();
      const trialEnd = data.trial_end_date
        ? new Date(data.trial_end_date)
        : null;

      const isTrialActive =
        data.subscription_status === 'trial' && trialEnd && now < trialEnd;

      const trialDaysLeft =
        isTrialActive && trialEnd
          ? Math.ceil(
              (trialEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
            )
          : 0;

      let stripeSubscription = null;
      let subscriptionInterval = null;
      let subscriptionPrice = null;

      if (data.stripe_subscription_id) {
        try {
          // ✅ Retrieve subscription با expand
          stripeSubscription = await stripe.subscriptions.retrieve(
            data.stripe_subscription_id,
            {
              expand: ['items.data.price'],
            },
          );

          console.log('📦 Retrieved subscription:', stripeSubscription.id);
          console.log('📦 Items count:', stripeSubscription.items.data.length);

          // ✅ Extract interval و price (بیرون از if)
          if (stripeSubscription.items.data.length > 0) {
            const price = stripeSubscription.items.data[0].price as any;
            subscriptionInterval = price.recurring?.interval;
            subscriptionPrice = price.unit_amount
              ? price.unit_amount / 100
              : null;

            console.log('✅ Extracted interval:', subscriptionInterval);
            console.log('✅ Extracted price:', subscriptionPrice);
          } else {
            console.warn('⚠️ No items in subscription');
          }

          // ✅ آپدیت status اگه فرق داره (جدا از بالا)
          if (stripeSubscription.status !== data.subscription_status) {
            console.log(
              '🔄 Updating status:',
              data.subscription_status,
              '→',
              stripeSubscription.status,
            );

            await supabase
              .from('user_subscriptions')
              .update({
                subscription_status: stripeSubscription.status,
                updated_at: new Date().toISOString(),
              })
              .eq('user_id', userId);
          }
        } catch (error) {
          console.error('❌ Error fetching Stripe subscription:', error);
        }
      }

      const hasAccess =
        isTrialActive ||
        stripeSubscription?.status === 'active' ||
        data.subscription_status === 'active';

      const needsPayment =
        !isTrialActive &&
        data.subscription_status !== 'active' &&
        stripeSubscription?.status !== 'active';

      console.log('📤 Returning response with interval:', subscriptionInterval);

      return new Response(
        JSON.stringify({
          hasSubscription: true,
          hasAccess,
          isTrialActive,
          trialDaysLeft,
          needsPayment,
          subscription: {
            ...data,
            stripe_status: stripeSubscription?.status,
            interval: subscriptionInterval,
            price: subscriptionPrice,
          },
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    // ═══════════════════════════════════════════════════
    // 5️⃣ Cancel کردن Subscription
    // ═══════════════════════════════════════════════════
    if (action === 'cancel-subscription') {
      // ✅ دیگه نیازی به req.json() نیست
      if (!subscriptionId) {
        return new Response(
          JSON.stringify({ error: 'subscriptionId is required' }),
          {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          },
        );
      }

      console.log('Canceling subscription:', subscriptionId);

      // Cancel در Stripe
      const canceledSubscription = await stripe.subscriptions.cancel(
        subscriptionId,
      );

      console.log('Subscription canceled:', canceledSubscription.id);

      // آپدیت Database
      const { error: dbError } = await supabase
        .from('user_subscriptions')
        .update({
          subscription_status: 'canceled',
          updated_at: new Date().toISOString(),
        })
        .eq('stripe_subscription_id', subscriptionId);

      if (dbError) {
        console.error('Database error:', dbError);
        throw dbError;
      }

      return new Response(
        JSON.stringify({
          success: true,
          subscription: canceledSubscription,
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    return new Response(JSON.stringify({ error: 'Invalid action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({
        error: error.message || 'Internal server error',
        details: error.toString(),
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    );
  }
});
