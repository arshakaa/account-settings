import { Alert, Snackbar } from '@mui/material';

type SaveResultToastProps = {
  open: boolean;
  savedSuccessfully: boolean;
  onClose: () => void;
};

export function SaveResultToast({
  open,
  savedSuccessfully,
  onClose,
}: SaveResultToastProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        onClose={onClose}
        severity={savedSuccessfully ? 'success' : 'error'}
        variant="filled"
        sx={{ width: '100%' }}
      >
        {savedSuccessfully ? 'Settings saved' : 'Could not save settings'}
      </Alert>
    </Snackbar>
  );
}
