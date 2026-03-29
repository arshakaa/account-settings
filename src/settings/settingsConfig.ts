import type { SettingDefinition } from './types';

const validateOptionalEmail = (raw: string): true | string => {
  const value = raw.trim();
  if (!value) return true;
  return /\S+@\S+\.\S+/.test(value) ? true : 'Invalid email format';
};

/**
 * Single source of truth: add a row here and the form renders it automatically.
 * Optional fields (description, placeholder, min/max) are only used where relevant.
 */
export const ACCOUNT_SETTINGS: SettingDefinition[] = [
  {
    id: 'enableNotifications',
    label: 'Enable notifications',
    type: 'boolean',
    defaultValue: true,
    description: 'Receive in-app alerts for important account events.',
  },
  {
    id: 'supportEmail',
    label: 'Support email',
    type: 'text',
    defaultValue: '',
    placeholder: 'support@example.com',
    description: 'Shown to end users as the contact address for help.',
    validate: validateOptionalEmail,
  },
  {
    id: 'dailyEmailLimit',
    label: 'Daily email limit',
    type: 'number',
    defaultValue: 100,
    min: 0,
    max: 10000,
    description: 'Maximum marketing emails sent per day for this account.',
  },
  {
    id: 'timezone',
    label: 'Timezone',
    type: 'select',
    defaultValue: 'UTC',
    options: [
      { value: 'UTC', label: 'UTC' },
      { value: 'Asia/Yerevan', label: 'Asia/Yerevan' },
      { value: 'Europe/Berlin', label: 'Europe/Berlin' },
      { value: 'America/New_York', label: 'America/New_York' },
    ],
    description: 'Used for scheduling and delivery windows.',
  },
  {
    id: 'allowedChannels',
    label: 'Allowed channels',
    type: 'multiselect',
    defaultValue: ['email'],
    options: [
      { value: 'email', label: 'Email' },
      { value: 'sms', label: 'SMS' },
      { value: 'push', label: 'Push' },
      { value: 'inApp', label: 'In-app' },
    ],
    description: 'Channels this account may use for outbound messaging.',
  },
];
