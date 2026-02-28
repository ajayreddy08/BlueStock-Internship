import React from "react";
import { Box, Typography } from "@mui/material";

export default function NotFound() {
  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        404
      </Typography>
      <Typography>
        Page not found.
      </Typography>
    </Box>
  );
}

