import React, { useState } from "react";
import {
  Container, Box, Paper, Grid, Typography, Button,
  TextField, Checkbox, FormControlLabel,
  ToggleButton, ToggleButtonGroup,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Alert, Stack
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [gender, setGender] = useState("male");
  const [agree, setAgree] = useState(true);
  const [openOtp, setOpenOtp] = useState(false);
  const [otp, setOtp] = useState("");

  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/auth/register", {
        email: formData.email,
        password: formData.password,
        full_name: formData.full_name,
        username: formData.email
      });

      if (res.data.otp_required) {
        setOpenOtp(true);
      }
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  // VERIFY OTP (dummy = 1234)
  const handleVerifyOtp = async () => {
    try {
      const res = await axios.post("http://localhost:3000/api/auth/verify-otp", {
        email: formData.email,
        otp
      });

      if (res.data.success) {
        setOpenOtp(false);
        navigate("/login"); // ✅ redirect
      }
    } catch (err) {
      console.error(err);
      alert("Invalid OTP");
    }
  };

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="center" minHeight="90vh" alignItems="center">
        <Paper sx={{ width: 1100, p: 4, borderRadius: 3 }}>
          <Grid container>
            <Grid item xs={6}>
              <Box sx={{
                height: "100%",
                borderRadius: 3,
                background: "linear-gradient(180deg,#f6e7ff,#6f47d9)"
              }} />
            </Grid>

            <Grid item xs={6}>
              <Box component="form" onSubmit={handleRegister} sx={{ px: 4 }}>
                <Typography variant="h5" align="center">Register as a Company</Typography>

                <TextField
                  fullWidth
                  label="Full Name"
                  name="full_name"
                  margin="normal"
                  onChange={handleChange}
                />

                <TextField
                  fullWidth
                  label="Mobile No"
                  name="phone"
                  margin="normal"
                  onChange={handleChange}
                />

                <TextField
                  fullWidth
                  label="Organization Email"
                  name="email"
                  margin="normal"
                  onChange={handleChange}
                />

                <Typography sx={{ mt: 2 }}>Gender</Typography>
                <ToggleButtonGroup
                  value={gender}
                  exclusive
                  onChange={(e, v) => v && setGender(v)}
                  size="small"
                >
                  <ToggleButton value="male">Male</ToggleButton>
                  <ToggleButton value="female">Female</ToggleButton>
                  <ToggleButton value="other">Other</ToggleButton>
                </ToggleButtonGroup>

                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  name="password"
                  margin="normal"
                  onChange={handleChange}
                />

                <FormControlLabel
                  control={<Checkbox checked={agree} onChange={() => setAgree(!agree)} />}
                  label="I agree to Terms & Privacy Policy"
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{ mt: 2 }}
                >
                  Register
                </Button>

                <Typography
                  align="center"
                  sx={{ mt: 2, cursor: "pointer", color: "#1976d2" }}
                  onClick={() => navigate("/login")}
                >
                  Already have an account? <b>Login</b>
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* OTP MODAL */}
      <Dialog open={openOtp} fullWidth maxWidth="sm">
        <DialogTitle>Verify Mobile</DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <Alert severity="info">Enter OTP (use 1234)</Alert>
            <TextField
              fullWidth
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenOtp(false)}>Close</Button>
          <Button variant="contained" onClick={handleVerifyOtp}>
            Verify
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
