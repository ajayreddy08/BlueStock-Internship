import React from 'react';
import { Paper, Typography, Grid, TextField, Button } from '@mui/material';

export default function ContactInfo({ onBack, onNext }) {
  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h6" mb={3}>
        Contact Info
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField fullWidth label="Contact Person Name" placeholder="John Doe" />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField fullWidth label="Email Address" placeholder="contact@company.com" />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField fullWidth label="Phone Number" placeholder="+1 234 567 890" />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField fullWidth label="Alternate Phone" placeholder="+1 234 567 891" />
        </Grid>

        <Grid item xs={12}>
          <TextField fullWidth label="Company Address" multiline minRows={3} placeholder="Enter your office address..." />
        </Grid>

        <Grid item xs={12}>
          <TextField fullWidth label="City" placeholder="Hyderabad" />
        </Grid>

        <Grid item xs={12}>
          <TextField fullWidth label="State / Province" placeholder="Telangana" />
        </Grid>

        <Grid item xs={12}>
          <TextField fullWidth label="Country" placeholder="India" />
        </Grid>

        <Grid item xs={12} sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <Button variant="outlined" onClick={onBack}>
            Previous
          </Button>
          <Button variant="contained" onClick={onNext}>
            Finish Setup
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
