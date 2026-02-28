import { Paper, TextField, Button, Typography } from "@mui/material";

export default function AccountSettings({ data, onSave }) {
  const [form, setForm] = React.useState(data);

  return (
    <Paper sx={{ p: 4 }}>
      <Typography fontWeight={600} mb={2}>Contact Information</Typography>

      <TextField
        label="Map Location"
        fullWidth
        sx={{ mb: 2 }}
        value={form.map_location_url}
        onChange={e => setForm({ ...form, map_location_url: e.target.value })}
      />

      <TextField
        label="Phone"
        fullWidth
        sx={{ mb: 2 }}
        value={form.headquarter_phone_no}
        onChange={e => setForm({ ...form, headquarter_phone_no: e.target.value })}
      />

      <Button variant="contained" onClick={() => onSave(form)}>
        Save Changes
      </Button>
    </Paper>
  );
}
