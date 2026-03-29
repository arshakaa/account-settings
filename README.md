# Account settings

Small React app: pick an account, edit its settings. **Settings are defined in code** (`src/settings/settingsConfig.ts`); the form renders from that list so new entries appear without per-field UI code.

## Stack

- React 19, TypeScript, Vite
- Material UI (MUI)
- React Hook Form
- Persistence: `localStorage` per account (key `trivo-account-settings:v1`)

## Run locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Approach (short)

- **Config-driven UI:** `ACCOUNT_SETTINGS` is an array of discriminated `SettingDefinition` objects (`src/settings/types.ts`). The form renders controls based on `type` (boolean/text/number/select/multiselect) and reads validation (e.g. optional email) from the config.
- **Defaults and migrations:** `mergeWithStored` (`src/settings/defaults.ts`) starts from each definition’s `defaultValue`, then overlays saved data after runtime checks and option sanitization so new settings (or changed options) remain safe.
- **Per-account storage:** `loadAccountSettings` / `saveAccountSettings` (`src/storage/settingsStorage.ts`) read/write a map of `accountId → values` in `localStorage`, returning a boolean on save for UI feedback.
- **Account switch:** The form is remounted with `key={account.id}` so React Hook Form state resets per account without extra `reset()` plumbing.

## AI usage note

- **Tool:** Cursor AI assistant.
- **Used for:** Iterating on the form/rendering approach, TypeScript types, storage helpers, and copy in the README.
- **Review:** I reviewed and edited the output, and I can explain every design choice and trade-off in a follow-up.

## Optional backend

Not implemented here; the brief allows `localStorage` or a mock API. A small REST service could replace `settingsStorage` with the same `mergeWithStored` + shape.
