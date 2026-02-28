import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Tabs,
  Tab,
  TextField,
  Button,
  Divider
} from "@mui/material";
import axios from "axios";

export default function Settings() {
  const [tab, setTab] = useState(0);

  const [form, setForm] = useState({
    company_logo_url: "",
    company_banner_url: "",
    company_name: "",
    about_company: "",
    organizations_type: "",
    industry_type: "",
    team_size: "",
    year_of_establishment: "",
    company_website: "",
    company_vision: "",
    social_links: {
      facebook: "",
      twitter: "",
      instagram: "",
      youtube: ""
    },
    map_location_url: "",
    headquarter_phone_no: "",
    email: ""
  });

  /* ---------------- FETCH DATA ---------------- */
  useEffect(() => {
    axios.get("http://localhost:3000/api/settings").then((res) => {
      if (res.data?.data) {
        setForm((prev) => ({
          ...prev,
          ...res.data.data,
          social_links: res.data.data.social_links || prev.social_links
        }));
      }
    });
  }, []);

  /* ---------------- SAVE ---------------- */
  const handleSave = async () => {
    await axios.post("http://localhost:3000/api/account-setup", form);
    alert("Changes saved successfully");
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
      <Typography variant="h5" fontWeight={600} mb={3}>
        Settings
      </Typography>

      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label="Company Info" />
        <Tab label="Founding Info" />
        <Tab label="Social Media Profile" />
        <Tab label="Account Setting" />
      </Tabs>

      {/* ---------------- COMPANY INFO ---------------- */}
      {tab === 0 && (
        <Paper sx={{ p: 4 }}>
          <Typography fontWeight={600} mb={2}>
            Logo & Banner Image
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <TextField
            fullWidth
            label="Company Name"
            value={form.company_name}
            onChange={(e) =>
              setForm({ ...form, company_name: e.target.value })
            }
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            multiline
            minRows={5}
            label="About Us"
            value={form.about_company}
            onChange={(e) =>
              setForm({ ...form, about_company: e.target.value })
            }
          />

          <Button variant="contained" sx={{ mt: 3 }} onClick={handleSave}>
            Save Changes
          </Button>
        </Paper>
      )}

      {/* ---------------- FOUNDING INFO ---------------- */}
      {tab === 1 && (
        <Paper sx={{ p: 4 }}>
          <Grid container spacing={3}>
            <Grid item xs={4}>
              <TextField
                fullWidth
                label="Organization Type"
                value={form.organizations_type}
                onChange={(e) =>
                  setForm({ ...form, organizations_type: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={4}>
              <TextField
                fullWidth
                label="Industry Type"
                value={form.industry_type}
                onChange={(e) =>
                  setForm({ ...form, industry_type: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={4}>
              <TextField
                fullWidth
                label="Team Size"
                value={form.team_size}
                onChange={(e) =>
                  setForm({ ...form, team_size: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                fullWidth
                type="date"
                label="Year of Establishment"
                InputLabelProps={{ shrink: true }}
                value={form.year_of_establishment || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    year_of_establishment: e.target.value
                  })
                }
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Company Website"
                value={form.company_website}
                onChange={(e) =>
                  setForm({ ...form, company_website: e.target.value })
                }
              />
            </Grid>
          </Grid>

          <TextField
            fullWidth
            multiline
            minRows={4}
            label="Company Vision"
            sx={{ mt: 3 }}
            value={form.company_vision}
            onChange={(e) =>
              setForm({ ...form, company_vision: e.target.value })
            }
          />

          <Button variant="contained" sx={{ mt: 3 }} onClick={handleSave}>
            Save Changes
          </Button>
        </Paper>
      )}

      {/* ---------------- SOCIAL LINKS ---------------- */}
      {tab === 2 && (
        <Paper sx={{ p: 4 }}>
          {["facebook", "twitter", "instagram", "youtube"].map((key) => (
            <TextField
              key={key}
              fullWidth
              label={key.charAt(0).toUpperCase() + key.slice(1)}
              sx={{ mb: 2 }}
              value={form.social_links[key]}
              onChange={(e) =>
                setForm({
                  ...form,
                  social_links: {
                    ...form.social_links,
                    [key]: e.target.value
                  }
                })
              }
            />
          ))}

          <Button variant="contained" onClick={handleSave}>
            Save Changes
          </Button>
        </Paper>
      )}

      {/* ---------------- ACCOUNT SETTING ---------------- */}
      {tab === 3 && (
        <Paper sx={{ p: 4 }}>
          <TextField
            fullWidth
            label="Map Location"
            sx={{ mb: 2 }}
            value={form.map_location_url}
            onChange={(e) =>
              setForm({ ...form, map_location_url: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Phone"
            sx={{ mb: 2 }}
            value={form.headquarter_phone_no}
            onChange={(e) =>
              setForm({ ...form, headquarter_phone_no: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <Button variant="contained" sx={{ mt: 3 }} onClick={handleSave}>
            Save Changes
          </Button>
        </Paper>
      )}
    </Container>
  );
}
