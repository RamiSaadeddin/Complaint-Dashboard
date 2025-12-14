import React, { useEffect, useState } from "react";
import { Box, Typography, Paper, TextField, Button } from "@mui/material";
import * as usersApi from "../api/users";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await usersApi.getProfile();
      const p = res?.data || res || {};
      setProfile(p);
      setFullName(p.fullName || p.name || "");
    } catch (e) {
      console.error(e);
      // keep user informed but avoid noisy alerts on load
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    try {
      await usersApi.updateProfile({ fullName });
      alert("Saved");
      load();
    } catch (e) {
      console.error(e);
      alert("Save failed");
    }
  };

  if (loading) return <Typography>Loading...</Typography>;

  return (
    <Box>
      <Typography variant="h5">My profile</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <TextField
          label="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <Button variant="contained" onClick={save}>
          Save
        </Button>
      </Paper>
    </Box>
  );
}
