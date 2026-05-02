// utils/syncDB.js
import { syncManager } from '~/middleware/syncMiddleware';
import { executeSql } from '~/services/sqllite/db';
import { SUPABASE_SCHEMA } from '~/services/supabase/supabaseSchema';
import { TypeConverter } from '~/services/supabase/typeConverter';

export const syncDB = {
  // ═══════════════════════════════════════════════════════════
  // CACHE: Store which tables exist to avoid repeated checks
  // ═══════════════════════════════════════════════════════════
  _tableExistsCache: {},

  /**
   * ✅ Check if table exists in SQLite
   * @private
   */
  async _tableExists(tableName) {
    // Check cache first
    if (this._tableExistsCache[tableName] !== undefined) {
      return this._tableExistsCache[tableName];
    }

    try {
      const result = await executeSql(
        `SELECT name FROM sqlite_master WHERE type='table' AND name=?`,
        [tableName],
      );

      const exists = result && result.rows && result.rows.length > 0;

      // Cache the result
      this._tableExistsCache[tableName] = exists;

      if (!exists) {
        console.log(`⚠️ Table "${tableName}" does not exist in SQLite`);
      }

      return exists;
    } catch (error) {
      console.error(`❌ Error checking table existence:`, error.message);
      return false;
    }
  },

  // ═══════════════════════════════════════════════════════════
  // HELPER: Filter data to match schema
  // ═══════════════════════════════════════════════════════════

  /**
   * ✅ Filter data to only include fields defined in schema
   * @private
   */
  _filterBySchema(tableName, data) {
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
      }
    });

    return filtered;
  },
  /**
   * ✅ Update record
   */
  async update(tableName, data) {
    const timestamp = Date.now();
    const recordId = data.id;

    if (!recordId) {
      throw new Error('ID is required for update');
    }

    try {
      const filteredData = this._filterBySchema(tableName, data);

      // 1️⃣ SQLite (only if table exists)
      const tableExists = await this._tableExists(tableName);

      if (tableExists) {
        const sqliteData = TypeConverter.forSQLite(filteredData);
        await this._updateSQLite(tableName, sqliteData);
        console.log('✅ SQLite updated:', tableName);
      } else {
        console.log('⏭️ Skipping SQLite (table not found):', tableName);
      }

      // 2️⃣ Supabase (always try)
      const supabaseData = TypeConverter.forSupabase(filteredData, tableName);

      if (!TypeConverter.validateUUIDs(supabaseData, tableName)) {
        return {
          success: true,
          synced: false,
          sqliteUpdated: tableExists,
          reason: 'invalid_uuid',
        };
      }

      try {
        await syncManager.syncSupabase({
          table: tableName,
          method: 'update',
          data: supabaseData,
          recordId: recordId,
        });
        return {
          success: true,
          synced: true,
          sqliteUpdated: tableExists,
        };
      } catch (error) {
        await syncManager.add({
          table: tableName,
          method: 'update',
          data: supabaseData,
          recordId: recordId,
          timestamp: timestamp,
        });
        return {
          success: true,
          synced: false,
          queued: true,
          sqliteUpdated: tableExists,
        };
      }
    } catch (error) {
      console.error('❌ Update failed:', error.message);
      throw error;
    }
  },

  /**
   * ✅ Insert record
   */
  async insert(tableName, data) {
    const timestamp = Date.now();
    const recordId = data.id;

    if (!recordId) {
      throw new Error('ID is required for insert');
    }

    try {
      const filteredData = this._filterBySchema(tableName, data);

      // 1️⃣ SQLite (only if table exists)
      const tableExists = await this._tableExists(tableName);

      if (tableExists) {
        const sqliteData = TypeConverter.forSQLite(filteredData);
        await this._insertSQLite(tableName, sqliteData);
        console.log('✅ SQLite inserted:', tableName);
      } else {
        console.log('⏭️ Skipping SQLite (table not found):', tableName);
      }

      // 2️⃣ Supabase (always try)
      const supabaseData = TypeConverter.forSupabase(filteredData, tableName);

      if (!TypeConverter.validateUUIDs(supabaseData, tableName)) {
        return {
          success: true,
          synced: false,
          sqliteInserted: tableExists,
          reason: 'invalid_uuid',
        };
      }

      try {
        await syncManager.syncSupabase({
          table: tableName,
          method: 'insert',
          data: supabaseData,
          recordId: recordId,
        });
        return {
          success: true,
          synced: true,
          sqliteInserted: tableExists,
        };
      } catch (error) {
        console.log('📦 Queued for sync when online');
        await syncManager.add({
          table: tableName,
          method: 'insert',
          data: supabaseData,
          recordId: recordId,
          timestamp: timestamp,
        });
        return {
          success: true,
          synced: false,
          queued: true,
          sqliteInserted: tableExists,
        };
      }
    } catch (error) {
      console.error('❌ Insert failed:', error.message);
      throw error;
    }
  },

  /**
   * ✅ Delete record
   */
  async delete(tableName, id) {
    const timestamp = Date.now();

    if (!id) {
      throw new Error('ID is required for delete');
    }

    try {
      // 1️⃣ SQLite (only if table exists)
      const tableExists = await this._tableExists(tableName);

      if (tableExists) {
        await this._deleteSQLite(tableName, id);
        console.log('✅ SQLite deleted:', tableName);
      } else {
        console.log('⏭️ Skipping SQLite (table not found):', tableName);
      }

      // 2️⃣ Supabase (always try)
      try {
        await syncManager.syncSupabase({
          table: tableName,
          method: 'delete',
          data: { id },
          recordId: id,
        });
        return {
          success: true,
          synced: true,
          sqliteDeleted: tableExists,
        };
      } catch (error) {
        await syncManager.add({
          table: tableName,
          method: 'delete',
          data: { id },
          recordId: id,
          timestamp: timestamp,
        });
        return {
          success: true,
          synced: false,
          queued: true,
          sqliteDeleted: tableExists,
        };
      }
    } catch (error) {
      console.error('❌ Delete failed:', error.message);
      throw error;
    }
  },
  async batchDelete(tableName, idsArray) {
    const timestamp = Date.now();
    const tableExists = await this._tableExists(tableName);

    const results = {
      total: idsArray.length,
      sqliteSuccess: 0,
      sqliteFailed: 0,
      sqliteSkipped: tableExists ? 0 : idsArray.length,
      supabaseDeleted: 0,
      supabaseQueued: 0,
    };

    try {
      // 1️⃣ SQLite batch delete (only if table exists)
      if (tableExists) {
        for (let i = 0; i < idsArray.length; i++) {
          const id = idsArray[i];
          try {
            await this._deleteSQLite(tableName, id);
            results.sqliteSuccess++;
          } catch (error) {
            results.sqliteFailed++;
            console.error(`SQLite delete failed [${id}]:`, error.message);
          }
        }
      } else {
        console.log(
          '⏭️ Skipping SQLite batch delete (table not found):',
          tableName,
        );
      }

      // 2️⃣ Supabase batch delete (always)
      for (let i = 0; i < idsArray.length; i++) {
        const id = idsArray[i];
        const itemTimestamp = timestamp + i;

        try {
          await syncManager.syncSupabase({
            table: tableName,
            method: 'delete',
            data: { id },
            recordId: id,
          });
          results.supabaseDeleted++;
        } catch (error) {
          await syncManager.add({
            table: tableName,
            method: 'delete',
            data: { id },
            recordId: id,
            timestamp: itemTimestamp,
          });
          results.supabaseQueued++;
        }
      }

      console.log('🗑️ Batch delete results:', results);
      return results;
    } catch (error) {
      console.error('❌ Batch delete failed:', error.message);
      throw error;
    }
  },
  /**
   * ✅ Batch Upsert (Insert or Update multiple records)
   */
  async batchUpsert(tableName, dataArray) {
    const timestamp = Date.now();
    const tableExists = await this._tableExists(tableName);

    const results = {
      total: dataArray.length,
      sqliteSuccess: 0,
      sqliteFailed: 0,
      sqliteSkipped: tableExists ? 0 : dataArray.length,
      supabaseSynced: 0,
      supabaseQueued: 0,
      supabaseSkipped: 0,
    };

    try {
      // 1️⃣ SQLite batch (only if table exists)
      if (tableExists) {
        for (let i = 0; i < dataArray.length; i++) {
          const data = dataArray[i];
          try {
            const filteredData = this._filterBySchema(tableName, data);
            const sqliteData = TypeConverter.forSQLite(filteredData);
            await this._upsertSingleItem(tableName, sqliteData);
            results.sqliteSuccess++;
          } catch (error) {
            results.sqliteFailed++;
            console.error(`SQLite failed [${i}]:`, error.message);
          }
        }
      } else {
        console.log(
          '⏭️ Skipping SQLite batch upsert (table not found):',
          tableName,
        );
      }

      // 2️⃣ Supabase batch (always)
      for (let i = 0; i < dataArray.length; i++) {
        const data = dataArray[i];
        const itemTimestamp = timestamp + i;

        const filteredData = this._filterBySchema(tableName, data);
        const supabaseData = TypeConverter.forSupabase(filteredData, tableName);

        if (!TypeConverter.validateUUIDs(supabaseData, tableName)) {
          results.supabaseSkipped++;
          continue;
        }

        try {
          await syncManager.syncSupabase({
            table: tableName,
            method: 'update',
            data: supabaseData,
            recordId: data.id,
          });
          results.supabaseSynced++;
        } catch (error) {
          await syncManager.add({
            table: tableName,
            method: 'update',
            data: supabaseData,
            recordId: data.id,
            timestamp: itemTimestamp,
          });
          results.supabaseQueued++;
        }
      }

      return results;
    } catch (error) {
      console.error('❌ Batch upsert failed:', error.message);
      throw error;
    }
  },

  /**
   * ✅ Update specific fields only
   */
  async updateFields(tableName, id, fields) {
    const data = { id, ...fields };
    return await this.update(tableName, data);
  },

  /**
   * ✅ Batch update (alias for batchUpsert)
   */
  async batchUpdate(tableName, items) {
    return await this.batchUpsert(tableName, items);
  },

  // ═══════════════════════════════════════════════════════════
  // PRIVATE SQLITE OPERATIONS
  // ═══════════════════════════════════════════════════════════

  /**
   * Upsert single item in SQLite (INSERT OR REPLACE)
   * @private
   */
  async _upsertSingleItem(tableName, data) {
    const result = await executeSql(
      `SELECT id FROM "${tableName}" WHERE id = ? LIMIT 1`,
      [data.id],
    );

    const exists = result && result.rows && result.rows.length > 0;

    if (exists) {
      await this._updateSQLite(tableName, data);
    } else {
      await this._insertSQLite(tableName, data);
    }
  },

  /**
   * Insert to SQLite
   * @private
   */
  async _insertSQLite(tableName, data) {
    if (Object.keys(data).length === 0) {
      throw new Error('No valid data to insert');
    }

    const columns = Object.keys(data)
      .map(col => `"${col}"`)
      .join(', ');

    const placeholders = Object.keys(data)
      .map(() => '?')
      .join(', ');

    const values = Object.values(data);

    await executeSql(
      `INSERT OR REPLACE INTO "${tableName}" (${columns}) VALUES (${placeholders})`,
      values,
    );
  },

  /**
   * Update SQLite
   * @private
   */
  async _updateSQLite(tableName, data) {
    const { id, ...fields } = data;

    if (Object.keys(fields).length === 0) {
      return;
    }

    const setClause = Object.keys(fields)
      .map(k => `"${k}" = ?`)
      .join(', ');

    const values = [...Object.values(fields), id];
    const sql = `UPDATE "${tableName}" SET ${setClause} WHERE id = ?`;

    try {
      await executeSql(sql, values);
    } catch (error) {
      console.error('❌ SQLite UPDATE ERROR:');
      console.error('Table:', tableName);
      console.error('SQL:', sql);
      console.error('Fields:', Object.keys(fields));
      console.error('Values:', values);
      console.error('Error:', error.message);

      // 🔍 Check which column is causing the issue
      if (error.message.includes('no such column')) {
        const match = error.message.match(/no such column: (\w+)/);
        if (match) {
          console.error('🚫 MISSING COLUMN:', match[1]);
        }
      }

      throw error;
    }
  },

  /**
   * Delete from SQLite
   * @private
   */
  async _deleteSQLite(tableName, id) {
    await executeSql(`DELETE FROM "${tableName}" WHERE id = ?`, [id]);
  },

  // ═══════════════════════════════════════════════════════════
  // QUEUE MANAGEMENT
  // ═══════════════════════════════════════════════════════════

  /**
   * Get current queue status
   */
  getQueueStatus() {
    return syncManager.getQueueStatus();
  },

  /**
   * Manually retry all queued items
   */
  async retryAll() {
    console.log('🔄 Manually triggering queue retry...');
    return await syncManager.retryAll();
  },

  /**
   * Clear all queued items (use with caution!)
   */
  async clearQueue() {
    console.log('🗑️ Clearing queue...');
    return await syncManager.clearQueue();
  },

  /**
   * Get detailed queue information
   */
  getQueueDetails() {
    const status = syncManager.getQueueStatus();
    return {
      ...status,
      items:
        status.items?.map(item => ({
          id: item.recordId,
          table: item.table,
          method: item.method,
          tries: item.tries,
          failed: item.failed,
          timestamp: item.timestamp,
        })) || [],
    };
  },
};

export default syncDB;
