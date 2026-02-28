import { Paper, TextField, Button, Stack } from "@mui/material";

export default function SocialMediaSettings({ data, onSave }) {
  const [form, setForm] = React.useState(data.social_links || {});

  return (
    <Paper sx={{ p: 4 }}>
      <Stack spacing={2}>
        <TextField label="Facebook" fullWidth
          value={form.facebook || ""}
          onChange={e => setForm({ ...form, facebook: e.target.value })}
        />
        <TextField label="Twitter" fullWidth
          value={form.twitter || ""}
          onChange={e => setForm({ ...form, twitter: e.target.value })}
        />
        <TextField label="Instagram" fullWidth
          value={form.instagram || ""}
          onChange={e => setForm({ ...form, instagram: e.target.value })}
        />
        <TextField label="Youtube" fullWidth
          value={form.youtube || ""}
          onChange={e => setForm({ ...form, youtube: e.target.value })}
        />
      </Stack>

      <Button sx={{ mt: 3 }} variant="contained"
        onClick={() => onSave({ ...data, social_links: form })}
      >
        Save Changes
      </Button>
    </Paper>
  );
}

