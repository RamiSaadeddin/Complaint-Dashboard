import React from "react";
import { Box, Typography, Paper } from "@mui/material";

export default function Reports() {
  return (
    <Box>
      <Typography variant="h5">Reports</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography>
          Report generation UI goes here. You can request PDFs, CSVs, or
          summarized data from the backend.
        </Typography>
      </Paper>
    </Box>
  );
}
