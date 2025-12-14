import React, { useState } from "react";
import { Box, Typography, Paper, Button } from "@mui/material";
import * as attApi from "../api/attachments";

export default function Attachments() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const upload = async () => {
    if (!file) return alert("Select a file");
    const fd = new FormData();
    fd.append("file", file);
    try {
      setLoading(true);
      await attApi.uploadAttachment(fd);
      alert("Uploaded");
      setFile(null);
    } catch (e) {
      console.error(e);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5">Attachments</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <Box sx={{ mt: 2 }}>
          <Button variant="contained" onClick={upload} disabled={loading}>
            {loading ? "Uploading..." : "Upload"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
