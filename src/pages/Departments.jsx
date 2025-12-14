import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import * as deptApi from "../api/departments";

export default function Departments() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await deptApi.listDepartments();
      const list = Array.isArray(res)
        ? res
        : res?.data || res?.items || res?.results || [];
      setItems(list);
    } catch (e) {
      console.error(e);
      // silent failure is fine for now
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    if (!name) return alert("Name required");
    try {
      await deptApi.createDepartment({ name });
      setName("");
      load();
    } catch (e) {
      console.error(e);
      alert("Create failed");
    }
  };

  return (
    <Box>
      <Typography variant="h5">Departments</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <Box sx={{ display: "flex", gap: 2 }}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Button variant="contained" onClick={create} disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </Button>
        </Box>
        <List>
          {items.map((d) => (
            <ListItem key={d.id || d._id}>
              <ListItemText
                primary={d.name || d.title || d.departmentName}
                secondary={d.archived ? "Archived" : ""}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
