import { Paper, Grid, TextField, Button } from "@mui/material";

export default function FoundingInfoSettings({ data, onSave }) {
  const [form, setForm] = React.useState(data);

  return (
    <Paper sx={{ p: 4 }}>
      <Grid container spacing={2}>
        <Grid item xs={4}>
          <TextField
            label="Organization Type"
            fullWidth
            value={form.organizations_type}
            onChange={e => setForm({ ...form, organizations_type: e.target.value })}
          />
        </Grid>

        <Grid item xs={4}>
          <TextField
            label="Industry Type"
            fullWidth
            value={form.industry_type}
            onChange={e => setForm({ ...form, industry_type: e.target.value })}
          />
        </Grid>

        <Grid item xs={4}>
          <TextField
            label="Team Size"
            fullWidth
            value={form.team_size}
            onChange={e => setForm({ ...form, team_size: e.target.value })}
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            label="Year of Establishment"
            type="date"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={form.year_of_establishment || ""}
            onChange={e => setForm({ ...form, year_of_establishment: e.target.value })}
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            label="Company Website"
            fullWidth
            value={form.company_website}
            onChange={e => setForm({ ...form, company_website: e.target.value })}
          />
        </Grid>
      </Grid>

      <Button sx={{ mt: 3 }} variant="contained" onClick={() => onSave(form)}>
        Save Changes
      </Button>
    </Paper>
  );
}
