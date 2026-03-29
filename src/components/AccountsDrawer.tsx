import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';
import type { Account } from '../data/mockAccounts';

type AccountsDrawerProps = {
  width: number;
  accounts: Account[];
  selectedAccountId: string;
  onSelectAccount: (accountId: string) => void;
};

export function AccountsDrawer({
  width,
  accounts,
  selectedAccountId,
  onSelectAccount,
}: AccountsDrawerProps) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width,
          boxSizing: 'border-box',
          borderRight: '1px solid',
          borderColor: 'divider',
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto', py: 1 }}>
        <Typography variant="overline" sx={{ px: 2, display: 'block', color: 'text.secondary' }}>
          Accounts
        </Typography>
        <List dense disablePadding>
          {accounts.map((account) => (
            <ListItemButton
              key={account.id}
              selected={account.id === selectedAccountId}
              onClick={() => onSelectAccount(account.id)}
            >
              <ListItemText primary={account.name} secondary={account.id} />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}
