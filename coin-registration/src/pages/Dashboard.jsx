import React, { useEffect, useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Paper,
  Tabs,
  Tab,
  TextField,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import axios from "axios";

export default function Dashboard() {
  const [tab, setTab] = useState(0);

  /* ---------------- COMPANY INFO STATE ---------------- */
  const [company, setCompany] = useState({
    company_name: "",
    about_company: "",
    company_logo_url: "",
    company_banner_url: "",
  });

  const [logoPreview, setLogoPreview] = useState("");
  const [bannerPreview, setBannerPreview] = useState("");

  /* ---------------- ACCOUNT SETTINGS STATE ---------------- */
  const [account, setAccount] = useState({
    map_location_url: "",
    headquarter_phone_no: "",
    email: "",
  });

  /* ---------------- FETCH DATA FROM DB ---------------- */
  useEffect(() => {
    axios.get("http://localhost:3000/api/company-profile").then((res) => {
      if (res.data?.data) {
        const data = res.data.data;

        setCompany({
          company_name: data.company_name || "",
          about_company: data.about_company || "",
          company_logo_url: data.company_logo_url || "",
          company_banner_url: data.company_banner_url || "",
        });

        setAccount({
          map_location_url: data.map_location_url || "",
          headquarter_phone_no: data.headquarter_phone_no || "",
          email: data.email || "",
        });

        setLogoPreview(data.company_logo_url || "");
        setBannerPreview(data.company_banner_url || "");
      }
    });
  }, []);

  /* ---------------- IMAGE HANDLERS ---------------- */
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const preview = URL.createObjectURL(file);
    setLogoPreview(preview);
    setCompany({ ...company, company_logo_url: preview });
  };

  const handleBannerChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const preview = URL.createObjectURL(file);
    setBannerPreview(preview);
    setCompany({ ...company, company_banner_url: preview });
  };

  /* ---------------- SAVE HANDLERS ---------------- */
  const saveCompanyInfo = async () => {
    await axios.post("http://localhost:3000/api/company-profile", company);
    alert("Company info saved");
  };

  const saveAccountSettings = async () => {
    await axios.post("http://localhost:3000/api/account-setup", account);
    alert("Account settings saved");
  };

  return (
    <Box minHeight="100vh" bgcolor="#f9fafb">
      {/* ---------------- TOP BAR ---------------- */}
      <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: "1px solid #eee" }}>
        <Toolbar>
          <Typography fontWeight={700}>Jobpilot</Typography>
          <Box flexGrow={1} />
          <Button variant="outlined">Post a Jobs</Button>
        </Toolbar>
      </AppBar>

      <Box display="flex">
        {/* ---------------- SIDEBAR ---------------- */}
        <Box width={260} bgcolor="#fff" borderRight="1px solid #eee" p={2}>
          <Typography variant="caption" color="text.secondary">
            EMPLOYERS DASHBOARD
          </Typography>
          <List>
            {[
              "Overview",
              "Employers Profile",
              "Post a Job",
              "My Jobs",
              "Saved Candidate",
              "Plans & Billing",
              "All Companies",
              "Settings",
            ].map((item) => (
              <ListItemButton key={item} selected={item === "Settings"}>
                <ListItemText primary={item} />
              </ListItemButton>
            ))}
          </List>
        </Box>

        {/* ---------------- CONTENT ---------------- */}
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Typography variant="h5" fontWeight={600} mb={2}>
            Settings
          </Typography>

          <Tabs value={tab} onChange={(_, v) => setTab(v)}>
            <Tab label="Company Info" />
            <Tab label="Founding Info" />
            <Tab label="Social Media Profile" />
            <Tab label="Account Setting" />
          </Tabs>

          {/* ================= COMPANY INFO ================= */}
          {tab === 0 && (
            <Paper sx={{ p: 4, mt: 3 }}>
              <Typography fontWeight={600} mb={2}>
                Logo & Banner Image
              </Typography>

              <Grid container spacing={3}>
                {/* LOGO */}
                <Grid item xs={6}>
                  <Typography variant="body2">Upload Logo</Typography>
                  <Paper
                    component="label"
                    variant="outlined"
                    sx={{
                      mt: 1,
                      height: 160,
                      borderStyle: "dashed",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <input hidden type="file" accept="image/*" onChange={handleLogoChange} />
                    {logoPreview ? (
                      <img src={logoPreview} alt="Logo" style={{ maxHeight: "100%" }} />
                    ) : (
                      "Logo Preview"
                    )}
                  </Paper>
                </Grid>

                {/* BANNER */}
                <Grid item xs={6}>
                  <Typography variant="body2">Banner Image</Typography>
                  <Paper
                    component="label"
                    variant="outlined"
                    sx={{
                      mt: 1,
                      height: 160,
                      borderStyle: "dashed",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <input hidden type="file" accept="image/*" onChange={handleBannerChange} />
                    {bannerPreview ? (
                      <img src={bannerPreview} alt="Banner" style={{ maxHeight: "100%" }} />
                    ) : (
                      "Banner Preview"
                    )}
                  </Paper>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2">Company Name</Typography>
                  <TextField
                    fullWidth
                    value={company.company_name}
                    onChange={(e) => setCompany({ ...company, company_name: e.target.value })}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2">About Us</Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    value={company.about_company}
                    onChange={(e) => setCompany({ ...company, about_company: e.target.value })}
                  />
                </Grid>
              </Grid>

              <Button variant="contained" sx={{ mt: 3 }} onClick={saveCompanyInfo}>
                Save Changes
              </Button>
            </Paper>
          )}

          {/* ================= ACCOUNT SETTINGS ================= */}
          {tab === 3 && (
            <Paper sx={{ p: 4, mt: 3 }}>
              <Typography fontWeight={600} mb={2}>
                Contact Information
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Map Location"
                    value={account.map_location_url}
                    onChange={(e) => setAccount({ ...account, map_location_url: e.target.value })}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Phone"
                    value={account.headquarter_phone_no}
                    onChange={(e) => setAccount({ ...account, headquarter_phone_no: e.target.value })}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email"
                    value={account.email}
                    onChange={(e) => setAccount({ ...account, email: e.target.value })}
                  />
                </Grid>
              </Grid>

              <Button variant="contained" sx={{ mt: 3 }} onClick={saveAccountSettings}>
                Save Changes
              </Button>
            </Paper>
          )}
        </Container>
      </Box>
    </Box>
  );
}


