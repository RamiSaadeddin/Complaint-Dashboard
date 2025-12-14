import React, { useState } from "react";
import { Box, Typography, Paper, TextField, Button } from "@mui/material";
import * as usersApi from "../api/users";

export default function Employees() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);

  const create = async () => {
    if (!email) return alert("Email required");
    try {
      setLoading(true);
      await usersApi.createEmployee({ email, fullName, role: "Employee" });
      setEmail("");
      setFullName("");
      alert("Employee created");
    } catch (e) {
      console.error(e);
      alert("Create failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5">Employees</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <Box sx={{ display: "flex", gap: 2 }}>
          <TextField
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Button variant="contained" onClick={create} disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </Button>
        </Box>
        <Typography sx={{ mt: 2 }}>
          Employee list not implemented yet.
        </Typography>
      </Paper>
    </Box>
  );
}
