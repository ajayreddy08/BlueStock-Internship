import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import { ThemeProvider } from '@mui/material/styles';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Modal from '@mui/material/Modal';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import Icon from '@mui/material/Icon';
import { useNavigate } from 'react-router-dom';
//import { AccessAlarm, ThreeDRotation } from '@mui/icons-material';


export default function Login() {
  // console.log('Login page rendered');
  const [email, setEmail] = useState('123');
  const [password, setPassword] = useState('123');

  const [error, setError] = useState(false);


  const navigate = useNavigate();


  // Modal State
  const [open, setOpen] = React.useState(false);


  // Modal functions
  const handleOpen = () => setOpen(true);

  const handleClose = () => setOpen(false);

  const onClickLoginnn = async () => {
    console.log('Login button clicked', email, password);
    const loginData = {
      email: email,
      password: password
    }

    // /api/auth/login - POST
    const { data } = await axios.post('http://localhost:3000/api/auth/login', loginData).catch((err) => {
      console.error('LOGIN failed catch', err);
      setError(true);
    })

  //   if (data.success === true) {
  //     navigate('/accountsetup');
  //   } else {
  //     console.error('LOGIN failed');
  //     setError(true);
  //   }
  // }
    if (data.success === true) {
  // ✅ STORE USER IN LOCAL STORAGE
  localStorage.setItem("user", JSON.stringify(data.user));

  // redirect
  navigate('/accountsetup');
}
  }
  const onChangeEmail = (e) => {
    setEmail(e.target.value);
  }

  const onChangePassword = (e) => {
    setPassword(e.target.value);
  }




  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    height: 600,
    borderRadius: 5,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
  };


  return (
    <main>
      <Container maxWidth="lg">
        {error === true &&
          <Box sx={{ marginTop: '4px' }}>
            <Alert variant="filled" severity="error">
              This is a filled error Alert.
            </Alert>
          </Box>}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          minHeight="80vh"
        >
          <Paper
            elevation={24}
            sx={{
              borderRadius: 3,
              width: '100%',
              height: 600,
              border: '2px solid none',
              boxShadow: '36px 36px 60px rgba(0,0,0,0.12)',

            }}
          >
            <Grid container>
              <Grid item xs={6}>
                <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Box sx={{ width: '85%', height: '86%', borderRadius: 3, background: 'linear-gradient(180deg, #f6e7ff 0%, #6f47d9 100%)' }} />
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box>
                  <Typography variant="h5" component="h5" sx={{ marginTop: '80px', textAlign: 'center' }}>
                    Login as a Company
                  </Typography>
                  <Box >
                    <Typography variant="h6" component="h6" sx={{ marginTop: '60px', marginLeft: '90px', fontStyle: 'semibold', textAlign: 'left', height: 12, }}>
                      Email ID
                    </Typography>

                    <TextField id="outlined-basic" label="" variant="outlined" sx={{ marginTop: '14px', marginLeft: '90px', height: 40, width: 430, textAlign: 'center' }} onChange={onChangeEmail} />
                  </Box>

                  {/* login with otp modal */}

                  <Button onClick={handleOpen} sx={{ marginTop: '14px', marginLeft: '80px', textAlign: 'left', height: 1 }}>Login with OTP</Button>

                  <Typography variant="h6" component="h6" sx={{ marginTop: '14px', fontStyle: 'semibold', marginLeft: '90px', textAlign: 'left', height: 12, }}>
                    Enter your password
                  </Typography>
                  <TextField id="outlined-basic" label="" variant="outlined" sx={{ marginTop: '14px', marginLeft: '90px', height: 40, width: 430 }} onChange={onChangePassword} />
                  <Box><Typography variant="h6" component="h6" sx={{ marginTop: '14px', fontStyle: 'semibold', marginLeft: '90px', textAlign: 'left', height: 1, cursor: 'pointer', color: '#1976d2' }}>
                    🔐 Forgot Password
                  </Typography></Box>
                  <Box>
                    <Button onClick={onClickLoginnn} variant="contained" disableElevation sx={{ marginTop: '32px', height: 40, marginLeft: '90px', width: 430, backgroundColor: '#1976d2', borderRadius: '36px', textAlign: 'center' }}>
                      Login
                    </Button>
                  </Box>
                  <Typography
                    variant="body2"
                    align="center"
                    sx={{ mt: 2, color: '#1976d2', cursor: 'pointer' }}
                    onClick={() => navigate('/register')}
                  >
                    Don’t have an account? <b>Sign up</b>
                  </Typography>

                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Box>
      </Container>
    </main>
  );
}
