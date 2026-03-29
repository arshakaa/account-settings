import type { SettingsFormValues } from '../settings/types';

const STORAGE_KEY = 'trivo-account-settings:v1';

type PersistedShape = Record<string, SettingsFormValues>;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function readAllAccounts(): PersistedShape {
  try {
    const rawJson = localStorage.getItem(STORAGE_KEY);
    if (!rawJson) return {};
    const parsed = JSON.parse(rawJson) as unknown;
    return isPlainObject(parsed) ? (parsed as PersistedShape) : {};
  } catch {
    return {};
  }
}

function writeAllAccounts(accounts: PersistedShape): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
}

export function loadAccountSettings(accountId: string): SettingsFormValues | undefined {
  return readAllAccounts()[accountId];
}

export function saveAccountSettings(
  accountId: string,
  values: SettingsFormValues,
): boolean {
  try {
    const accounts = readAllAccounts();
    accounts[accountId] = values;
    writeAllAccounts(accounts);
    return true;
  } catch {
    return false;
  }
}
