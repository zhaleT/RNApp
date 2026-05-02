// middleware/syncMiddleware.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { supabase } from '~/services/supabase/createClient';
import SUPABASE_SCHEMA from '~/services/supabase/supabaseSchema';

const QUEUE_KEY = '@pending_syncs';
const RETRY_INTERVAL = 30000;
const MAX_RETRIES = 10;

class SyncManager {
  queue = [];
  processing = false;
  retryTimer = null;
  isOnline = false; // ✅ شروع با false
  initialized = false;

  async init() {
    if (this.initialized) return;

    console.log('🚀 SyncManager initializing...');

    // ✅ بارگذاری صف
    try {
      const stored = await AsyncStorage.getItem(QUEUE_KEY);
      this.queue = stored ? JSON.parse(stored) : [];
      this.queue.sort((a, b) => a.timestamp - b.timestamp);
      console.log('✅ Queue loaded:', this.queue.length, 'items');
    } catch (error) {
      console.error('❌ Queue init failed:', error);
      this.queue = [];
    }

    // ✅ گرفتن وضعیت اولیه نت
    try {
      const netState = await NetInfo.fetch();
      this.isOnline =
        (netState.isConnected && netState.isInternetReachable) ?? false;
      console.log(
        '📡 Initial network:',
        this.isOnline ? 'Online ✅' : 'Offline ❌',
      );

      // اگر آنلاین و صف داره، پردازش کن
      if (this.isOnline && this.queue.length > 0) {
        console.log('🔄 Will process queue in 2 seconds...');
        setTimeout(() => this.process(), 2000);
      }
    } catch (error) {
      console.error('❌ NetInfo fetch failed:', error);
      this.isOnline = false;
    }

    // ✅ گوش دادن به تغییرات نت
    NetInfo.addEventListener(state => {
      const wasOnline = this.isOnline;
      const isNowOnline =
        (state.isConnected && state.isInternetReachable) ?? false;

      console.log(
        '\n📡 Network change:',
        wasOnline ? 'Online' : 'Offline',
        '→',
        isNowOnline ? 'Online' : 'Offline',
      );

      this.isOnline = isNowOnline;

      // ✅ فقط وقتی از آفلاین به آنلاین تغییر کرد
      if (!wasOnline && isNowOnline) {
        console.log('🎉 BACK ONLINE!');
        if (this.queue.length > 0) {
          console.log('📦 Queue has', this.queue.length, 'items');
          console.log('⏱️ Will process in 3 seconds...');
          setTimeout(() => {
            console.log('▶️ Starting queue process NOW');
            this.process();
          }, 3000);
        } else {
          console.log('✅ Queue is empty');
        }
      }
    });

    // ✅ تایمر دوره‌ای
    this.startPeriodicRetry();

    this.initialized = true;
    console.log('✅ SyncManager initialized\n');
  }

  startPeriodicRetry() {
    if (this.retryTimer) clearInterval(this.retryTimer);

    this.retryTimer = setInterval(() => {
      if (this.queue.length > 0 && this.isOnline && !this.processing) {
        console.log('⏰ Periodic check - processing queue');
        this.process();
      }
    }, RETRY_INTERVAL);
  }

  async add(item) {
    const queueItem = {
      ...item,
      queueId: Date.now() + Math.random(),
      timestamp: item.timestamp || Date.now(),
      tries: 0,
      addedAt: new Date().toISOString(),
    };

    this.queue.push(queueItem);
    this.queue.sort((a, b) => a.timestamp - b.timestamp);
    await this.persist();

    console.log('📦 ADDED TO QUEUE:');
    console.log('   Table:', item.table);
    console.log('   Method:', item.method);
    console.log('   ID:', item.recordId);
    console.log('   Queue size:', this.queue.length);
    console.log('   Network:', this.isOnline ? 'Online ✅' : 'Offline ❌');

    // ✅ اگر آنلاین، سعی در پردازش فوری
    if (this.isOnline && !this.processing) {
      console.log('🔄 Attempting immediate process...');
      setTimeout(() => this.process(), 1000);
    } else {
      console.log('📵 Will sync when online');
    }
  }

  async persist() {
    try {
      await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(this.queue));
    } catch (error) {
      console.error('❌ Persist failed:', error);
    }
  }

  async remove(queueId) {
    this.queue = this.queue.filter(q => q.queueId !== queueId);
    await this.persist();
  }

  async process() {
    if (this.processing) {
      console.log('⏳ Already processing');
      return;
    }

    if (!this.isOnline) {
      console.log('📵 Offline - cannot process');
      return;
    }

    if (this.queue.length === 0) {
      console.log('✅ Queue is empty');
      return;
    }

    this.processing = true;

    console.log('\n╔════════════════════════════╗');
    console.log('║  PROCESSING QUEUE          ║');
    console.log('╚════════════════════════════╝');
    console.log('Items:', this.queue.length);
    console.log('Online:', this.isOnline ? 'Yes ✅' : 'No ❌');

    this.queue.sort((a, b) => a.timestamp - b.timestamp);

    let success = 0;
    let failed = 0;

    while (this.queue.length > 0) {
      const item = this.queue[0];

      console.log(
        `\n[${success + failed + 1}] ${item.table}.${item.method}(${
          item.recordId
        })`,
      );
      console.log(`   Tries: ${item.tries}/${MAX_RETRIES}`);

      try {
        // ✅ فقط Supabase sync (SQLite قبلاً sync شده)
        await this.syncSupabase({
          table: item.table,
          method: item.method,
          data: item.data,
          recordId: item.recordId,
        });

        await this.remove(item.queueId);
        success++;
        console.log('   ✅ Success');
      } catch (error) {
        console.error('   ❌ Failed:', error.message);

        item.tries++;
        item.lastError = error.message;
        item.lastTryTime = Date.now();
        await this.persist();

        if (item.tries >= MAX_RETRIES) {
          console.log('   ⚠️ Max retries reached');
          item.failed = true;
          this.queue.shift();
          failed++;
        } else {
          console.log(`   🔄 Will retry (${item.tries}/${MAX_RETRIES})`);

          // بررسی نت
          if (!this.isOnline) {
            console.log('   📵 Network lost - stopping');
            break;
          }

          // به انتها ببر برای retry بعدی
          this.queue.shift();
          this.queue.push(item);
          await this.persist();
        }
      }
    }

    this.processing = false;

    console.log('\n╔════════════════════════════╗');
    console.log('║  PROCESSING COMPLETE       ║');
    console.log('╚════════════════════════════╝');
    console.log('✅ Success:', success);
    console.log('❌ Failed:', failed);
    console.log('📦 Remaining:', this.queue.length);
    console.log('');
  }

  async syncSupabase({ table, method, data, recordId }) {
    if (!recordId && method !== 'insert') {
      throw new Error(`ID required for ${method}`);
    }

    let query = supabase.from(table);

    switch (method) {
      case 'update':
        const { error: updateError } = await query
          .upsert(data, { onConflict: 'id' })
          .select();
        if (updateError) throw updateError;
        break;

      case 'insert':
        const { error: insertError } = await query.insert(data).select();
        if (insertError) throw insertError;
        break;

      case 'delete':
        const { error: deleteError } = await query.delete().eq('id', recordId);
        if (deleteError) throw deleteError;
        break;
    }
  }

  getQueueStatus() {
    return {
      total: this.queue.length,
      pending: this.queue.filter(item => !item.failed).length,
      failed: this.queue.filter(item => item.failed).length,
      isProcessing: this.processing,
      isOnline: this.isOnline,
      items: this.queue,
    };
  }

  async retryAll() {
    console.log('🔄 MANUAL RETRY ALL');
    this.queue.forEach(item => {
      if (item.failed) {
        item.failed = false;
        item.tries = 0;
      }
    });
    await this.persist();

    // بررسی نت
    const netState = await NetInfo.fetch();
    debugger;
    this.isOnline =
      (netState.isConnected && netState.isInternetReachable) ?? false;
    console.log('📡 Network status:', this.isOnline ? 'Online' : 'Offline');

    if (this.isOnline) {
      await this.process();
    } else {
      console.log('📵 Cannot retry - offline');
    }
  }

  async clearQueue() {
    console.log('🗑️ Clearing queue');
    this.queue = [];
    await this.persist();
  }

  destroy() {
    if (this.retryTimer) {
      clearInterval(this.retryTimer);
    }
  }

  async waitForSync(timeout = 30000) {
    return new Promise(async (resolve, reject) => {
      console.log('⏳ Waiting for sync queue to complete...');

      const status = this.getQueueStatus();
      console.log('📊 Current queue status:', {
        total: status.total,
        pending: status.pending,
        failed: status.failed,
        isProcessing: status.isProcessing,
      });

      // اگر صف خالیه، فوراً برگرد
      if (status.total === 0) {
        console.log('✅ Queue is already empty');
        resolve({
          success: true,
          synced: 0,
          failed: 0,
          remaining: 0,
        });
        return;
      }

      // اگر آفلاین، خطا برگردون
      if (!this.isOnline) {
        console.log('📵 Device is offline - cannot sync');
        reject({
          success: false,
          error: 'offline',
          remaining: status.total,
        });
        return;
      }

      const startTime = Date.now();
      const initialCount = status.total;

      // شروع پردازش اگر در حال پردازش نیست
      if (!this.processing) {
        console.log('🔄 Starting queue processing...');
        this.process();
      }

      // Timeout handler
      const timeoutTimer = setTimeout(() => {
        const currentStatus = this.getQueueStatus();
        console.log('⏱️ Sync timeout reached');
        console.log('📊 Final status:', {
          synced: initialCount - currentStatus.total,
          remaining: currentStatus.total,
        });

        resolve({
          success: false,
          timeout: true,
          synced: initialCount - currentStatus.total,
          failed: currentStatus.failed,
          remaining: currentStatus.total,
        });
      }, timeout);

      // Poll every 500ms تا صف خالی بشه
      const checkInterval = setInterval(() => {
        const currentStatus = this.getQueueStatus();

        console.log('🔍 Checking queue...', {
          remaining: currentStatus.total,
          processing: currentStatus.isProcessing,
        });

        // اگر صف خالی شد و پردازش هم تموم شده
        if (currentStatus.total === 0 && !currentStatus.isProcessing) {
          clearInterval(checkInterval);
          clearTimeout(timeoutTimer);

          const elapsed = Date.now() - startTime;
          console.log('✅ Sync completed successfully!');
          console.log(
            '⏱️ Time elapsed:',
            Math.round(elapsed / 1000),
            'seconds',
          );
          console.log('📊 Results:', {
            synced: initialCount,
            failed: 0,
            remaining: 0,
          });

          resolve({
            success: true,
            synced: initialCount,
            failed: 0,
            remaining: 0,
            elapsed: elapsed,
          });
        }

        // اگر نت قطع شد
        if (!this.isOnline) {
          clearInterval(checkInterval);
          clearTimeout(timeoutTimer);

          console.log('📵 Lost connection during sync');
          reject({
            success: false,
            error: 'connection_lost',
            synced: initialCount - currentStatus.total,
            remaining: currentStatus.total,
          });
        }
      }, 500); // چک کردن هر 500 میلی‌ثانیه
    });
  }
}

const syncManager = new SyncManager();
syncManager.init();
/**
 * ✅ فیلتر کردن data بر اساس schema
 */
const filterBySchema = (tableName, data) => {
  const schema = SUPABASE_SCHEMA[tableName];

  if (!schema) {
    console.warn(`⚠️ No schema found for table: ${tableName}`);
    return data;
  }

  const allowedFields = Object.keys(schema);
  const filtered = {};

  Object.keys(data).forEach(key => {
    if (allowedFields.includes(key)) {
      filtered[key] = data[key];
    } else {
      console.log(`🚫 Filtered out field "${key}" from ${tableName}`);
    }
  });

  return filtered;
};
/**
 * ✅ Create sync middleware with configuration
 * @param {string[]} enabledSlices - Array of slice names to sync (e.g., ['diet', 'userSettings'])
 */
export const createSyncMiddleware = (enabledSlices = []) => {
  console.log('🔧 Middleware configured for slices:', enabledSlices);

  return store => next => action => {
    const result = next(action);

    // 🔍 Debug: Log every action
    if (action.type && !action.type.startsWith('persist/')) {
      console.log('📢 Action:', action.type);
    }

    // ✅ Check if action belongs to an enabled slice
    const actionSlice = action.type.split('/')[0];

    if (!enabledSlices.includes(actionSlice)) {
      // Skip sync for this slice
      return result;
    }

    // 🔍 Debug: This action should be synced
    console.log('🎯 Action matches enabled slice:', action.type);

    const syncMap = {
      // userMesocycle
      'userMesocycle/update': { table: 'userMesocycle', method: 'update' },
      'userMesocycle/add': { table: 'userMesocycle', method: 'insert' },
      'userMesocycle/delete': { table: 'userMesocycle', method: 'delete' },

      // userMesocycleDays
      'userMesocycleDays/update': {
        table: 'userMesocycleDays',
        method: 'update',
      },
      'userMesocycleDays/add': { table: 'userMesocycleDays', method: 'insert' },
      'userMesocycleDays/delete': {
        table: 'userMesocycleDays',
        method: 'delete',
      },

      // userMesocycleExercises
      'userMesocycleExercises/update': {
        table: 'userMesocycleExercises',
        method: 'update',
      },
      'userMesocycleExercises/add': {
        table: 'userMesocycleExercises',
        method: 'insert',
      },
      'userMesocycleExercises/delete': {
        table: 'userMesocycleExercises',
        method: 'delete',
      },

      // userSetHistoryLogs
      'userSetHistoryLogs/update': {
        table: 'userSetHistoryLogs',
        method: 'update',
      },
      'userSetHistoryLogs/add': {
        table: 'userSetHistoryLogs',
        method: 'insert',
      },
      'userSetHistoryLogs/delete': {
        table: 'userSetHistoryLogs',
        method: 'delete',
      },
      // weekly_chekin
      'weekly_chekin/update': {
        table: 'weekly_chekin',
        method: 'update',
      },
      'weekly_chekin/add': { table: 'weekly_chekin', method: 'insert' },
      'weekly_chekin/delete': {
        table: 'weekly_chekin',
        method: 'delete',
      },
      // userSettings
      'userSettings/update': {
        table: 'userSettings',
        method: 'update',
      },
      'userSettings/add': { table: 'userSettings', method: 'insert' },
      'userSettings/delete': {
        table: 'userSettings',
        method: 'delete',
      },
      // userFavouriteFood

      'userFavouriteFood/changeProfileData': {
        table: 'userFavouriteFood',
        method: 'update',
      },
      'userFavouriteFood/update': {
        table: 'userFavouriteFood',
        method: 'update',
      },
      'userFavouriteFood/addFavFood': {
        table: 'userFavouriteFood',
        method: 'insert',
      },
      'userFavouriteFood/removeFavFood': {
        table: 'userFavouriteFood',
        method: 'delete',
      },
      // userCustomFood
      'userCustomFood/update': {
        table: 'userCustomFood',
        method: 'update',
      },
      'userCustomFood/insert': { table: 'userCustomFood', method: 'insert' },
      'userCustomFood/delete': {
        table: 'userCustomFood',
        method: 'delete',
      },
      // userCustomExercise
      'userCustomExercise/update': {
        table: 'userCustomExercise',
        method: 'update',
      },
      'userCustomExercise/insert': {
        table: 'userCustomExercise',
        method: 'insert',
      },
      'userCustomExercise/delete': {
        table: 'userCustomExercise',
        method: 'delete',
      },

      // userCardioHistoryLogs
      'userCardioHistoryLogs/update': {
        table: 'userCardioHistoryLogs',
        method: 'update',
      },
      'userCardioHistoryLogs/insert': {
        table: 'userCardioHistoryLogs',
        method: 'insert',
      },
      'userCardioHistoryLogs/delete': {
        table: 'userCardioHistoryLogs',
        method: 'delete',
      },
      // onboardingDiet
      'onboardingDiet/update': {
        table: 'onboardingDiet',
        method: 'update',
      },
      'onboardingDiet/add': { table: 'onboardingDiet', method: 'insert' },
      'onboardingDiet/remove': {
        table: 'onboardingDiet',
        method: 'remove',
      },
      // weekly_chekin
      'diet/update': {
        table: 'diet',
        method: 'update',
      },
      'diet/updateCarbDiet': {
        table: 'diet',
        method: 'update',
      },
      'diet/add': { table: 'diet', method: 'insert' },
      'diet/delete': {
        table: 'diet',
        method: 'delete',
      },
      // combo
      'combo/update': {
        table: 'combo',
        method: 'update',
      },
      'combo/insert': { table: 'combo', method: 'insert' },
      'combo/delete': {
        table: 'combo',
        method: 'delete',
      },
    };

    const syncConfig = syncMap[action.type];

    if (!syncConfig) {
      // 🔍 Debug: Action type not in syncMap
      console.warn('⚠️ No sync config for action:', action.type);
      return result;
    }

    const { table, method } = syncConfig;
    let data = action.payload;

    // ✅ فیلتر کردن بر اساس schema
    data = filterBySchema(table, data);
    const recordId = data?.id;
    const timestamp = Date.now();

    // 🔍 Debug: Log sync details
    console.log('═══════════════════════════════════');
    console.log('🔄 SYNCING ACTION');
    console.log('═══════════════════════════════════');
    console.log('Action:', action.type);
    console.log('Table:', table);
    console.log('Method:', method);
    console.log('Data:', data);
    console.log('Record ID:', recordId);
    console.log('═══════════════════════════════════');

    if (!recordId && method !== 'insert') {
      console.error('❌ No ID in payload for', action.type);
      console.error('Payload:', action.payload);
      return result;
    }

    // ✅ Try immediate sync
    syncManager
      .syncSupabase({ table, method, data, recordId })
      .then(() => {
        console.log('✅ Successfully synced to Supabase:', action.type);
      })
      .catch(error => {
        console.error('❌ Sync failed, adding to queue:', action.type);
        console.error('Error:', error.message);
        syncManager.add({ table, method, data, recordId, timestamp });
      });

    return result;
  };
};

export { syncManager };
