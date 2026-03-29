import { AppBar, Toolbar, Typography } from '@mui/material';

export function AppTopBar() {
  return (
    <AppBar position="fixed" elevation={0} sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Account settings
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
