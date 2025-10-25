// supabase/functions/stripe-webhook/index.ts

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

const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET') || '';

// Helper function برای تبدیل Unix timestamp به ISO string
function timestampToISO(timestamp: number | undefined | null): string | null {
  if (!timestamp || typeof timestamp !== 'number') {
    return null;
  }

  try {
    const date = new Date(timestamp * 1000);
    if (isNaN(date.getTime())) {
      return null;
    }
    return date.toISOString();
  } catch (error) {
    console.error('❌ Error converting timestamp:', error);
    return null;
  }
}

serve(async req => {
  const signature = req.headers.get('stripe-signature');

  if (!signature) {
    console.error('❌ No stripe-signature header');
    return new Response(
      JSON.stringify({ error: 'Missing stripe-signature header' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  try {
    const body = await req.text();
    console.log('📨 Webhook received, body length:', body.length);

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      event = await stripe.webhooks.constructEventAsync(
        body,
        signature,
        webhookSecret,
      );
      console.log('✅ Signature verified');
      console.log('📋 Event type:', event.type);
      console.log('📋 Event ID:', event.id);
    } catch (err: any) {
      console.error('❌ Signature verification failed:', err.message);
      return new Response(
        JSON.stringify({ error: 'Webhook signature verification failed' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    // Handle different event types
    try {
      switch (event.type) {
        // ═══════════════════════════════════════════════════
        // Subscription Created/Updated
        // ═══════════════════════════════════════════════════
        case 'customer.subscription.created':
        case 'customer.subscription.updated':
          const subscription = event.data.object as Stripe.Subscription;

          console.log('📝 Processing subscription:', subscription.id);
          console.log('   Status:', subscription.status);
          console.log('   Trial end:', subscription.trial_end);
          console.log(
            '   Current period end:',
            subscription.current_period_end,
          );
          console.log('   Metadata:', JSON.stringify(subscription.metadata));

          // گرفتن user_id از metadata
          const userId = subscription.metadata?.user_id;

          if (!userId) {
            console.error('❌ No user_id in subscription metadata!');
            console.log('   Available metadata:', subscription.metadata);
            break;
          }

          console.log('   ✅ User ID found:', userId);

          // ساخت update object
          const updateData: any = {
            subscription_status: subscription.status,
            stripe_subscription_id: subscription.id,
            updated_at: new Date().toISOString(),
          };

          // اگر current_period_end undefined بود، از Stripe API بگیر
          let periodEnd = subscription.current_period_end;

          if (!periodEnd) {
            console.log(
              '   ⚠️ current_period_end is undefined, fetching full subscription...',
            );
            try {
              const fullSub = await stripe.subscriptions.retrieve(
                subscription.id,
              );
              periodEnd = fullSub.current_period_end;
              console.log('   ✅ Fetched current_period_end:', periodEnd);
            } catch (fetchErr: any) {
              console.error(
                '   ❌ Failed to fetch subscription:',
                fetchErr.message,
              );
            }
          }

          // آپدیت trial_end_date
          if (subscription.trial_end) {
            const trialEnd = timestampToISO(subscription.trial_end);
            if (trialEnd) {
              updateData.trial_end_date = trialEnd;
              console.log('   ✅ Trial end date:', trialEnd);
            }
          }

          // آپدیت subscription_end_date
          if (periodEnd) {
            const subEnd = timestampToISO(periodEnd);
            if (subEnd) {
              updateData.subscription_end_date = subEnd;
              console.log('   ✅ Subscription end date:', subEnd);
            }
          } else {
            console.log(
              '   ⚠️ No current_period_end available, skipping subscription_end_date',
            );
          }

          console.log(
            '   📦 Updating database with:',
            JSON.stringify(updateData),
          );

          // آپدیت database با user_id
          const { data: subData, error: subError } = await supabase
            .from('user_subscriptions')
            .update(updateData)
            .eq('user_id', userId)
            .select();

          if (subError) {
            console.error('   ❌ Database error:', subError);
            throw subError;
          }

          if (!subData || subData.length === 0) {
            console.error(
              '   ❌ No rows updated! User record not found in database',
            );
          } else {
            console.log('   ✅ Database updated successfully');
            console.log('   📄 Updated record:', JSON.stringify(subData[0]));
          }
          break;

        // ═══════════════════════════════════════════════════
        // Payment Succeeded
        // ═══════════════════════════════════════════════════
        case 'invoice.payment_succeeded':
          const invoice = event.data.object as Stripe.Invoice;

          if (!invoice.subscription) {
            console.log('ℹ️ Invoice has no subscription, skipping');
            break;
          }

          console.log(
            '💰 Payment succeeded for subscription:',
            invoice.subscription,
          );

          // گرفتن subscription کامل
          const paidSub = await stripe.subscriptions.retrieve(
            invoice.subscription as string,
          );

          const payUserId = paidSub.metadata?.user_id;

          if (!payUserId) {
            console.error('❌ No user_id in subscription metadata');
            break;
          }

          console.log('   User ID:', payUserId);

          const paymentUpdateData: any = {
            subscription_status: 'active',
            updated_at: new Date().toISOString(),
          };

          // آپدیت تاریخ انقضا
          if (paidSub.current_period_end) {
            const periodEnd = timestampToISO(paidSub.current_period_end);
            if (periodEnd) {
              paymentUpdateData.subscription_end_date = periodEnd;
              console.log('   ✅ Subscription end date:', periodEnd);
            }
          }

          const { data: payData, error: payError } = await supabase
            .from('user_subscriptions')
            .update(paymentUpdateData)
            .eq('user_id', payUserId)
            .select();

          if (payError) {
            console.error('   ❌ Database error:', payError);
            throw payError;
          }

          console.log('   ✅ Payment status updated');
          console.log('   📄 Updated record:', JSON.stringify(payData?.[0]));
          break;

        // ═══════════════════════════════════════════════════
        // Subscription Deleted
        // ═══════════════════════════════════════════════════
        case 'customer.subscription.deleted':
          const deletedSub = event.data.object as Stripe.Subscription;

          console.log('🗑️ Subscription deleted:', deletedSub.id);

          const delUserId = deletedSub.metadata?.user_id;

          if (!delUserId) {
            console.error('❌ No user_id in subscription metadata');
            break;
          }

          console.log('   User ID:', delUserId);

          const { data: delData, error: delError } = await supabase
            .from('user_subscriptions')
            .update({
              subscription_status: 'canceled',
              updated_at: new Date().toISOString(),
            })
            .eq('user_id', delUserId)
            .select();

          if (delError) {
            console.error('   ❌ Database error:', delError);
            throw delError;
          }

          console.log('   ✅ Subscription canceled in database');
          console.log('   📄 Updated record:', JSON.stringify(delData?.[0]));
          break;

        // ═══════════════════════════════════════════════════
        // Payment Failed
        // ═══════════════════════════════════════════════════
        case 'invoice.payment_failed':
          const failedInvoice = event.data.object as Stripe.Invoice;

          if (!failedInvoice.subscription) {
            console.log('ℹ️ Invoice has no subscription, skipping');
            break;
          }

          console.log(
            '💳 Payment failed for subscription:',
            failedInvoice.subscription,
          );

          const failedSub = await stripe.subscriptions.retrieve(
            failedInvoice.subscription as string,
          );

          const failUserId = failedSub.metadata?.user_id;

          if (!failUserId) {
            console.error('❌ No user_id in subscription metadata');
            break;
          }

          console.log('   User ID:', failUserId);
          const attemptCount = failedInvoice.attempt_count || 0;
          console.log('   Attempt:', attemptCount);

          // ✅ بهبود 2: تصمیم‌گیری بر اساس تعداد تلاش‌ها
          let newStatus = 'past_due';

          // اگر 4 بار تلاش کرده و همه fail شدن، لغو کن
          if (attemptCount >= 4) {
            newStatus = 'canceled';
            console.log(
              '   ❌ Too many failed attempts, canceling subscription',
            );

            // ✅ بهبود 3: لغو subscription در Stripe هم
            try {
              await stripe.subscriptions.cancel(failedSub.id);
            } catch (err) {
              console.error('   ❌ Failed to cancel subscription:', err);
            }
          }
          const { data: failData, error: failError } = await supabase
            .from('user_subscriptions')
            .update({
              subscription_status: newStatus,
              updated_at: new Date().toISOString(),
              failed_payment_attempts: attemptCount,
            })
            .eq('user_id', failUserId)
            .select();

          if (failError) {
            console.error('   ❌ Database error:', failError);
            throw failError;
          }

          console.log('   ✅ Status updated to past_due');
          console.log('   📄 Updated record:', JSON.stringify(failData?.[0]));
          break;

        // ═══════════════════════════════════════════════════
        // Unhandled Events
        // ═══════════════════════════════════════════════════
        default:
          console.log('ℹ️ Unhandled event type:', event.type);
      }
    } catch (handlerError: any) {
      console.error('❌ Event handler error:', handlerError);
      console.error('   Error message:', handlerError.message);
      console.error('   Stack trace:', handlerError.stack);
      return new Response(
        JSON.stringify({
          error: 'Event processing failed',
          message: handlerError.message,
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } },
      );
    }

    console.log('✅ Webhook processed successfully');

    return new Response(
      JSON.stringify({
        received: true,
        type: event.type,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (error: any) {
    console.error('❌ Webhook error:', error);
    console.error('   Error message:', error.message);
    console.error('   Stack trace:', error.stack);
    return new Response(
      JSON.stringify({
        error: 'Webhook processing failed',
        message: error.message,
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }
});
