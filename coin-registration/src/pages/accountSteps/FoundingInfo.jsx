// //import React from 'react';
// import {
//   Paper,
//   Typography,
//   Grid,
//   TextField,
//   Button,
//   MenuItem,
//   Box
// } from '@mui/material';

// export default function FoundingInfo({ onNext, onBack }) {
//   return (
//     <Paper sx={{ p: 5 }}>
//       <Typography variant="h6" mb={4}>
//         Founding Info
//       </Typography>

//       <Grid container spacing={3}>
//         {/* Row 1 */}
//         <Grid item xs={12} md={4}>
//           <Typography variant="subtitle2">Organization Type</Typography>
//           <TextField select fullWidth sx={{ mt: 1 }} placeholder="Select...">
//             <MenuItem value="startup">Startup</MenuItem>
//             <MenuItem value="enterprise">Enterprise</MenuItem>
//             <MenuItem value="agency">Agency</MenuItem>
//           </TextField>
//         </Grid>

//         <Grid item xs={12} md={4}>
//           <Typography variant="subtitle2">Industry Types</Typography>
//           <TextField select fullWidth sx={{ mt: 1 }} placeholder="Select...">
//             <MenuItem value="it">IT</MenuItem>
//             <MenuItem value="finance">Finance</MenuItem>
//             <MenuItem value="health">Healthcare</MenuItem>
//           </TextField>
//         </Grid>

//         <Grid item xs={12} md={4}>
//           <Typography variant="subtitle2">Team Size</Typography>
//           <TextField select fullWidth sx={{ mt: 1 }} placeholder="Select...">
//             <MenuItem value="1-10">1–10</MenuItem>
//             <MenuItem value="11-50">11–50</MenuItem>
//             <MenuItem value="50+">50+</MenuItem>
//           </TextField>
//         </Grid>

//         {/* Row 2 */}
//         <Grid item xs={12} md={6}>
//           <Typography variant="subtitle2">Year of Establishment</Typography>
//           <TextField fullWidth type="date" sx={{ mt: 1 }} />
//         </Grid>

//         <Grid item xs={12} md={6}>
//           <Typography variant="subtitle2">Company Website</Typography>
//           <TextField fullWidth placeholder="Website url..." sx={{ mt: 1 }} />
//         </Grid>

//         {/* Vision */}
//         <Grid item xs={12}>
//           <Typography variant="subtitle2">Company Vision</Typography>
//           <TextField
//             fullWidth
//             multiline
//             minRows={5}
//             placeholder="Tell us about your company vision..."
//             sx={{ mt: 1 }}
//           />
//         </Grid>

//         {/* Buttons */}
//         <Grid item xs={12}>
//           <Box display="flex" justifyContent="space-between" mt={3}>
//             <Button variant="outlined" onClick={onBack}>
//               Previous
//             </Button>

//             <Button variant="contained" onClick={onNext}>
//               Save & Next →
//             </Button>
//           </Box>
//         </Grid>
//       </Grid>
//     </Paper>
//   );
// }

import React from 'react';
import { Box, Paper, Typography, Button, Grid, TextField } from '@mui/material';

export default function FoundingInfo({ onNext, onBack }) {
  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h6" mb={3}>
        Founding Info (Safe Mode)
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <TextField fullWidth label="Organization Type" placeholder="Private / Public" />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField fullWidth label="Industry Type" placeholder="IT, Finance..." />
        </Grid>

        <Grid item xs={12} md={4}>
          <TextField fullWidth label="Team Size" placeholder="10 - 50" />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField fullWidth label="Year of Establishment" placeholder="2018" />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField fullWidth label="Company Website" placeholder="https://example.com" />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            minRows={4}
            label="Company Vision"
            placeholder="Tell us about your vision..."
          />
        </Grid>

        <Grid item xs={12} sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" onClick={onBack}>
            Previous
          </Button>
          <Button variant="contained" onClick={onNext}>
            Save & Next
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
