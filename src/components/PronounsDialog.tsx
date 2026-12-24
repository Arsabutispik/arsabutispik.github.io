'use client';

import { useState } from 'react';
import { Box, Button, Dialog, DialogActions } from '@mui/material';

export default function PronounsDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ mb: 2 }}>
      <Button
        size="small"
        color="inherit"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        sx={{ color: 'text.secondary' }}
      >
        My pronouns
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        slotProps={{ paper: { sx: { borderRadius: '16px' } } }}
        aria-label="My pronouns"
      >
        <Box
          component="iframe"
          src="https://en.pronouns.page/card/@Ispik?embed=true"
          title="İspik's pronouns card"
          referrerPolicy="no-referrer"
          sx={{ border: 0, borderRadius: '16px 16px 0 0', width: '100%', height: 400, display: 'block', flexShrink: 1, minHeight: 0 }}
        />
        <DialogActions>
          <Button href="https://en.pronouns.page/@Ispik" target="_blank" rel="noopener">
            View on pronouns.page
          </Button>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
