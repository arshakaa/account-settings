import { Box, Container, CssBaseline, Toolbar, Typography } from '@mui/material';
import { useState } from 'react';
import { AccountsDrawer } from './components/AccountsDrawer';
import { AppTopBar } from './components/AppTopBar';
import { DynamicSettingsForm } from './components/DynamicSettingsForm';
import { SaveResultToast } from './components/SaveResultToast';
import { MOCK_ACCOUNTS } from './data/mockAccounts';
import { ACCOUNT_SETTINGS } from './settings/settingsConfig';

const DRAWER_WIDTH = 280;

function App() {
  const [selectedId, setSelectedId] = useState(MOCK_ACCOUNTS[0]?.id ?? '');
  const [saveToastOpen, setSaveToastOpen] = useState(false);
  const [lastSaveSucceeded, setLastSaveSucceeded] = useState(true);

  const selected = MOCK_ACCOUNTS.find((a) => a.id === selectedId);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'grey.50' }}>
      <CssBaseline />
      <AppTopBar />
      <AccountsDrawer
        width={DRAWER_WIDTH}
        accounts={MOCK_ACCOUNTS}
        selectedAccountId={selectedId}
        onSelectAccount={setSelectedId}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pb: 4,
          px: { xs: 2, md: 4 },
          width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` },
        }}
      >
        <Toolbar />
        <Container maxWidth="sm">
          {selected ? (
            <>
              <Typography variant="h5" component="h1" my={3} gutterBottom>
                {selected.name}
              </Typography>
              <DynamicSettingsForm
                key={selected.id}
                accountId={selected.id}
                definitions={ACCOUNT_SETTINGS}
                onSaved={(success) => {
                  setLastSaveSucceeded(success);
                  setSaveToastOpen(true);
                }}
              />
            </>
          ) : (
            <Typography>No account selected.</Typography>
          )}
        </Container>
      </Box>

      <SaveResultToast
        open={saveToastOpen}
        savedSuccessfully={lastSaveSucceeded}
        onClose={() => setSaveToastOpen(false)}
      />
    </Box>
  );
}

export default App;
