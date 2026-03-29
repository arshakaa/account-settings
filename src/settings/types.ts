export type SelectOption = {
  value: string;
  label: string;
};

export type SettingValidationFn<TValue> = (value: TValue) => true | string;

export type SettingDefinition =
  | {
      id: string;
      label: string;
      type: 'boolean';
      defaultValue: boolean;
      description?: string;
    }
  | {
      id: string;
      label: string;
      type: 'text';
      defaultValue: string;
      placeholder?: string;
      description?: string;
      validate?: SettingValidationFn<string>;
    }
  | {
      id: string;
      label: string;
      type: 'number';
      defaultValue: number;
      min?: number;
      max?: number;
      description?: string;
    }
  | {
      id: string;
      label: string;
      type: 'select';
      defaultValue: string;
      options: SelectOption[];
      description?: string;
    }
  | {
      id: string;
      label: string;
      type: 'multiselect';
      defaultValue: string[];
      options: SelectOption[];
      description?: string;
    };

export type SettingFormValue =
  | boolean
  | string
  | number
  | string[];

export type SettingsFormValues = Record<string, SettingFormValue>;
