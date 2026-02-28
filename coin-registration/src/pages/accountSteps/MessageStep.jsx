import React from 'react';
import { Paper, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function MessageStep() {
  const navigate = useNavigate();

  return (
    <Paper sx={{ p: 6, textAlign: 'center', maxWidth: 600, mx: 'auto', mt: 6 }}>
      <Typography variant="h5" fontWeight={600} gutterBottom>
        Congratulations!
      </Typography>
      <Typography color="text.secondary" mb={4}>
        Your profile is 100% complete.
      </Typography>

      <Box display="flex" justifyContent="center" gap={2}>
        <Button variant="outlined" onClick={() => navigate('/dashboard')}>
          View Dashboard
        </Button>
        <Button variant="contained" onClick={() => navigate('/dashboard')}>
          View Profile
        </Button>
      </Box>
    </Paper>
  );
}
