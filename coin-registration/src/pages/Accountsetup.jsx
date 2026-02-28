import React from 'react';
import {
  Container, Box, AppBar, Toolbar, Avatar, LinearProgress,
  Grid, Paper, Typography, Button, TextField, Divider
} from '@mui/material';

import FoundingInfo from './accountSteps/FoundingInfo.jsx';
import SocialMediaProfile from './accountSteps/SocialMediaProfile.jsx';
import ContactInfo from './accountSteps/ContactInfo.jsx';
import MessageStep from './accountSteps/MessageStep.jsx';


const steps = ['Company Info', 'Founding Info', 'Social Media Profile', 'Contact'];

export default function Accountsetup() {
  const [activeStep, setActiveStep] = React.useState(0);

  return (
    <Box minHeight="100vh" bgcolor="#fff">
      <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #eee' }}>
        <Container maxWidth="xl">
          <Toolbar sx={{ py: 2 }}>
            <Avatar sx={{ mr: 1, bgcolor: 'primary.main', width: 32, height: 32 }}>J</Avatar>
            <Typography fontWeight={600}>Jobpilot</Typography>
            <Box flexGrow={1} />
            <Box width={260}>
              <Typography variant="caption" color="text.secondary">Setup Progress</Typography>
              <LinearProgress
                variant="determinate"
                value={((activeStep + 1) / steps.length) * 100}
                sx={{ height: 6, borderRadius: 4 }}
              />
            </Box>
          </Toolbar>

          <Toolbar sx={{ justifyContent: 'center', gap: 6, borderTop: '1px solid #eee', pb: 1 }}>
            {steps.map((step, index) => (
              <Box
                key={step}
                onClick={() => setActiveStep(index)}
                sx={{
                  cursor: 'pointer',
                  pb: 1,
                  borderBottom: activeStep === index ? '2px solid #2563eb' : '2px solid transparent',
                  color: activeStep === index ? '#2563eb' : '#9ca3af',
                  fontWeight: activeStep === index ? 600 : 400
                }}
              >
                {step}
              </Box>
            ))}
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 6 }}>
        {activeStep === 0 && <CompanyStep onNext={() => setActiveStep(1)} />}
        {activeStep === 1 && <FoundingInfo onNext={() => setActiveStep(2)} onBack={() => setActiveStep(0)} />}
        {activeStep === 2 && <SocialMediaProfile onNext={() => setActiveStep(3)} onBack={() => setActiveStep(1)} />}
        {activeStep === 3 && <ContactInfo onNext={() => setActiveStep(4)} onBack={() => setActiveStep(2)} />}
        {activeStep === 4 && <MessageStep onRestart={() => setActiveStep(0)} />}

      </Container>
     





    </Box>
  );
}

function CompanyStep({ onNext }) {
  const [logo, setLogo] = React.useState(null);
  const [logoPreview, setLogoPreview] = React.useState(null);

  const [banner, setBanner] = React.useState(null);
  const [bannerPreview, setBannerPreview] = React.useState(null);

  const handleLogoChange = (file) => {
    setLogo(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const handleBannerChange = (file) => {
    setBanner(file);
    setBannerPreview(URL.createObjectURL(file));
  };

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h6" mb={3}>
        Logo & Banner Image
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <UploadBox
            title="Upload Logo"
            note="Min 400px — Max 5MB"
            preview={logoPreview}
            onFileSelect={handleLogoChange}
          />
        </Grid>

        <Grid item xs={12} md={8}>
          <UploadBox
            title="Banner Image"
            note="Recommended: 1520×400 — Max 5MB"
            preview={bannerPreview}
            onFileSelect={handleBannerChange}
          />
        </Grid>

        <Grid item xs={12}>
          <Divider sx={{ my: 3 }} />
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2">Company name</Typography>
          <TextField fullWidth sx={{ mt: 1 }} />
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2">About Us</Typography>
          <TextField fullWidth multiline minRows={5} sx={{ mt: 1 }} />
        </Grid>

        <Grid item xs={12}>
          <Button variant="contained" sx={{ mt: 2 }} onClick={onNext}>
            Save & Next →
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}


function UploadBox({ title, note, preview, onFileSelect }) {
  return (
    <Paper
      variant="outlined"
      component="label"
      sx={{
        borderStyle: 'dashed',
        height: 180,
        p: 2,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <input
        hidden
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
          }
        }}
      />

      {preview ? (
        <Box
          component="img"
          src={preview}
          alt="preview"
          sx={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain'
          }}
        />
      ) : (
        <>
          <Typography variant="subtitle2" mb={1}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Browse photo or drop here
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {note}
          </Typography>
        </>
      )}
    </Paper>
  );
}

