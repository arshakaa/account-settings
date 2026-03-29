import type { SettingDefinition, SettingsFormValues } from './types';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function allowedOptionValues(def: { options: { value: string }[] }): Set<string> {
  return new Set(def.options.map((o) => o.value));
}

export function buildDefaultsFromDefinitions(definitions: SettingDefinition[]): SettingsFormValues {
  return Object.fromEntries(
    definitions.map((setting) => [setting.id, setting.defaultValue]),
  ) as SettingsFormValues;
}

export function mergeWithStored(
  definitions: SettingDefinition[],
  stored: Partial<Record<string, unknown>> | undefined,
): SettingsFormValues {
  const defaults = buildDefaultsFromDefinitions(definitions);
  if (!isPlainObject(stored)) return defaults;

  const result: SettingsFormValues = { ...defaults };
  for (const setting of definitions) {
    const raw = stored[setting.id];
    if (raw === undefined) continue;

    switch (setting.type) {
      case 'boolean':
        if (typeof raw === 'boolean') result[setting.id] = raw;
        break;
      case 'text':
        if (typeof raw === 'string') result[setting.id] = raw;
        break;
      case 'select':
        if (typeof raw === 'string') {
          const allowed = allowedOptionValues(setting);
          if (allowed.has(raw)) result[setting.id] = raw;
        }
        break;
      case 'number':
        if (typeof raw === 'number' && Number.isFinite(raw)) result[setting.id] = raw;
        break;
      case 'multiselect':
        if (
          Array.isArray(raw) &&
          raw.every((x): x is string => typeof x === 'string')
        ) {
          const allowed = allowedOptionValues(setting);
          result[setting.id] = raw.filter((v) => allowed.has(v));
        }
        break;
    }
  }
  return result;
}
