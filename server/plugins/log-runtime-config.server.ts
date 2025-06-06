import type { RuntimeConfig } from '@nuxt/schema';
import { maskObject } from '~/utils/mask-object';
import logger from '~/utils/logger';

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

function flattenJson(
  obj: Record<string, JsonValue> | RuntimeConfig,
  prefix = '',
  values: Record<string, string> = {},
): Record<string, string> {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      flattenJson(value as Record<string, JsonValue>, path, values);
    }
    else {
      values[path] = JSON.stringify(value);
    }
  }

  return values;
}

function formatSortedRecord(record: Record<string, string>): string {
  return Object.entries(record)
    .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');
}

export default defineNitroPlugin(() => {
  const config = maskObject<RuntimeConfig>(useRuntimeConfig(), [
    'public.primevue',
  ]);

  const values = formatSortedRecord(flattenJson(config));

  logger.info(`🔐 Server Runtime Config:\n${values}`);
});
