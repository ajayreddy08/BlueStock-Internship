import React from 'react';
import {
  Paper, Grid, TextField, Typography, Button
} from '@mui/material';

export default function SocialMediaProfile({ onNext, onBack }) {
  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h6" mb={3}>Social Media Profile</Typography>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField fullWidth placeholder="LinkedIn URL" />
        </Grid>

        <Grid item xs={12}>
          <TextField fullWidth placeholder="Twitter / X URL" />
        </Grid>

        <Grid item xs={12}>
          <TextField fullWidth placeholder="Website" />
        </Grid>

        <Grid item xs={12} display="flex" justifyContent="space-between" mt={3}>
          <Button variant="outlined" onClick={onBack}>Previous</Button>
          <Button variant="contained" onClick={onNext}>Save & Next →</Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
