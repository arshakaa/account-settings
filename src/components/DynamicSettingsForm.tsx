import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  FormLabel,
  MenuItem,
  Stack,
  Switch,
  TextField,
} from '@mui/material';
import { Controller, useForm, type Control } from 'react-hook-form';
import { useMemo } from 'react';
import { mergeWithStored } from '../settings/defaults';
import type { SettingDefinition, SettingsFormValues } from '../settings/types';
import {
  loadAccountSettings,
  saveAccountSettings,
} from '../storage/settingsStorage';

function renderDescription(description?: string, sx?: object) {
  if (!description) return null;
  return <FormHelperText sx={sx}>{description}</FormHelperText>;
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === 'string');
}

function toNumberOrFallback(raw: string, fallback: number): number {
  if (raw.trim() === '') return fallback;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function SettingControl({
  setting,
  control,
}: {
  setting: SettingDefinition;
  control: Control<SettingsFormValues>;
}) {
  switch (setting.type) {
    case 'boolean':
      return (
        <FormControl component="fieldset" variant="standard" fullWidth>
          <Controller
            name={setting.id}
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Switch
                    checked={Boolean(field.value)}
                    onChange={(_, checked) => field.onChange(checked)}
                  />
                }
                label={setting.label}
              />
            )}
          />
          {renderDescription(setting.description, { mt: 0 })}
        </FormControl>
      );

    case 'text':
      return (
        <Controller
          name={setting.id}
          control={control}
          rules={
            setting.validate
              ? {
                  validate: (v) => setting.validate?.(asString(v)) ?? true,
                }
              : undefined
          }
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              value={field.value ?? ''}
              label={setting.label}
              placeholder={setting.placeholder}
              fullWidth
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message ?? setting.description}
            />
          )}
        />
      );

    case 'number':
      return (
        <Controller
          name={setting.id}
          control={control}
          rules={{
            validate: (v) => {
              if (typeof v !== 'number' || Number.isNaN(v)) return 'Invalid number';
              if (setting.min !== undefined && v < setting.min)
                return `Min ${setting.min}`;
              if (setting.max !== undefined && v > setting.max)
                return `Max ${setting.max}`;
              return true;
            },
          }}
          render={({ field, fieldState }) => (
            <TextField
              type="number"
              label={setting.label}
              fullWidth
              inputProps={{ min: setting.min, max: setting.max }}
              value={Number.isFinite(field.value as number) ? field.value : ''}
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message ?? setting.description}
              onChange={(e) => {
                field.onChange(
                  toNumberOrFallback(e.target.value, setting.defaultValue),
                );
              }}
            />
          )}
        />
      );

    case 'select':
      return (
        <Controller
          name={setting.id}
          control={control}
          render={({ field }) => (
            <TextField
              select
              label={setting.label}
              fullWidth
              value={field.value ?? ''}
              onChange={(e) => field.onChange(e.target.value)}
              helperText={setting.description}
            >
              {setting.options.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          )}
        />
      );

    case 'multiselect': {
      return (
        <FormControl component="fieldset" variant="standard" fullWidth>
          <FormLabel component="legend">{setting.label}</FormLabel>
          {renderDescription(setting.description, { mb: 1 })}
          <Controller
            name={setting.id}
            control={control}
            render={({ field }) => {
              const selected = asStringArray(field.value);
              return (
                <FormGroup>
                  {setting.options.map((opt) => (
                    <FormControlLabel
                      key={opt.value}
                      control={
                        <Checkbox
                          checked={selected.includes(opt.value)}
                          onChange={(_, checked) => {
                            if (checked) field.onChange([...selected, opt.value]);
                            else field.onChange(selected.filter((v) => v !== opt.value));
                          }}
                        />
                      }
                      label={opt.label}
                    />
                  ))}
                </FormGroup>
              );
            }}
          />
        </FormControl>
      );
    }
  }
}

type Props = {
  accountId: string;
  definitions: SettingDefinition[];
  onSaved?: (success: boolean) => void;
};

export function DynamicSettingsForm({ accountId, definitions, onSaved }: Props) {
  const defaultValues = useMemo(
    () => mergeWithStored(definitions, loadAccountSettings(accountId)),
    [accountId, definitions],
  );

  const { control, handleSubmit } = useForm<SettingsFormValues>({
    defaultValues,
  });

  return (
    <Box
      component="form"
      onSubmit={handleSubmit((values) => {
        const saved = saveAccountSettings(accountId, values);
        onSaved?.(saved);
      })}
      noValidate
    >
      <Stack spacing={3}>
        {definitions.map((def) => (
          <SettingControl key={def.id} setting={def} control={control} />
        ))}

        <Box>
          <Button type="submit" variant="contained" size="large">
            Save settings
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}
