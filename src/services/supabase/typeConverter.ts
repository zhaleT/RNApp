// utils/typeConverter.js
import { SUPABASE_SCHEMA } from './supabaseSchema';

/**
 * ✅ Type Converter - converts values based on target type
 */
export class TypeConverter {
  /**
   * Convert value to target type
   */
  static convert(value, targetType) {
    // Handle null/undefined/empty
    if (value === undefined || value === null || value === '') {
      return null;
    }

    switch (targetType) {
      case 'text':
        return String(value);

      case 'number':
        const num = Number(value);
        return isNaN(num) ? null : num;

      case 'boolean':
        if (typeof value === 'boolean') return value;
        if (typeof value === 'number') return value !== 0;
        if (typeof value === 'string') {
          const lower = value.toLowerCase();
          return lower === 'true' || lower === '1' || lower === 'yes';
        }
        return Boolean(value);

      case 'uuid':
        return String(value);

      case 'timestamp':
        if (value instanceof Date) return value.getTime();
        return Number(value);

      case 'json':
        if (typeof value === 'string') return value;
        return JSON.stringify(value);

      default:
        return value;
    }
  }

  /**
   * Convert object data for Supabase based on schema
   */
  static forSupabase(data, tableName) {
    const schema = SUPABASE_SCHEMA[tableName];
    const converted = {};

    if (!schema) {
      console.warn(`⚠️ No schema defined for table: ${tableName}`);
      // Fallback: just remove null/undefined
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          converted[key] = value;
        }
      });
      return converted;
    }

    // Convert based on schema
    Object.entries(data).forEach(([key, value]) => {
      const targetType = schema[key];

      if (!targetType) {
        // Column not in schema - skip with warning
        console.warn(`⚠️ Column "${key}" not in schema for "${tableName}"`);
        return;
      }

      const convertedValue = this.convert(value, targetType);

      if (convertedValue !== null) {
        converted[key] = convertedValue;
      }
    });

    return converted;
  }

  /**
   * Convert object data for SQLite
   */
  static forSQLite(data) {
    const converted = {};

    Object.entries(data).forEach(([key, value]) => {
      if (value === undefined || value === null) {
        return;
      }

      // Boolean → 0/1
      if (typeof value === 'boolean') {
        converted[key] = value ? 1 : 0;
      }
      // Date → timestamp
      else if (value instanceof Date) {
        converted[key] = value.getTime();
      }
      // Object/Array → JSON
      else if (typeof value === 'object' && value !== null) {
        converted[key] = JSON.stringify(value);
      }
      // Keep as-is
      else {
        converted[key] = value;
      }
    });

    return converted;
  }

  /**
   * Validate UUID fields
   */
  static validateUUIDs(data, tableName) {
    const schema = SUPABASE_SCHEMA[tableName];
    if (!schema) return true;

    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    let isValid = true;

    Object.entries(data).forEach(([key, value]) => {
      if (schema[key] === 'uuid') {
        if (!value || !uuidRegex.test(value)) {
          console.error(`❌ Invalid UUID for "${key}": "${value}"`);
          isValid = false;
        }
      }
    });

    return isValid;
  }
}
