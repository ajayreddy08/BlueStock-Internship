import { Paper, Grid, TextField, Button, Typography } from "@mui/material";

export default function CompanyInfoSettings({ data, onSave }) {
  const [form, setForm] = React.useState(data);

  return (
    <Paper sx={{ p: 4 }}>
      <Typography fontWeight={600} mb={2}>Logo & Banner Image</Typography>

      {/* Images are placeholders for now */}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Company Name"
            value={form.company_name}
            onChange={e => setForm({ ...form, company_name: e.target.value })}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            minRows={4}
            label="About Us"
            value={form.about_company}
            onChange={e => setForm({ ...form, about_company: e.target.value })}
          />
        </Grid>
      </Grid>

      <Button sx={{ mt: 3 }} variant="contained" onClick={() => onSave(form)}>
        Save Changes
      </Button>
    </Paper>
  );
}

