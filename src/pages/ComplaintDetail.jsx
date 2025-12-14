import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import {
  fetchComplaint,
  addNote,
  updateComplaintStatus,
  assignComplaint,
  archiveComplaint,
} from "../api/complaints";

export default function ComplaintDetail() {
  const params = useParams();
  const { id } = params || {};
  const [complaint, setComplaint] = useState(null);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const location = useLocation();
  const complaintFromState = (location.state || {}).complaint;

  const load = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      if (complaintFromState) {
        setComplaint(complaintFromState);
        setLoading(false);
        return;
      }

      const raw = await fetchComplaint(id);
      const c = raw?.data || raw?.complaint || raw?.result || raw;
      setComplaint(c);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load complaint"
      );
      setComplaint(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const submitNote = async () => {
    if (!id || !note) return;
    setSubmitting(true);
    try {
      await addNote(id, { text: note });
      setNote("");
      load();
    } finally {
      setSubmitting(false);
    }
  };

  const onAssign = async () => {
    if (!id) return;
    try {
      await assignComplaint(id);
      load();
    } catch (e) {
      console.error(e);
      alert("Assign failed");
    }
  };

  const onArchive = async () => {
    if (!id) return;
    if (!confirm("Archive this complaint?")) return;
    try {
      await archiveComplaint(id);
      load();
    } catch (e) {
      console.error(e);
      alert("Archive failed");
    }
  };

  const changeStatus = async (s) => {
    if (!id) return;
    await updateComplaintStatus(id, s);
    load();
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  if (error) return <Typography color="error">{error}</Typography>;
  if (!complaint) return <Typography>No complaint found.</Typography>;

  const notes = complaint.notes || complaint.comments || complaint.logs || [];

  return (
    <Box>
      <Typography variant="h5">{complaint.title}</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography variant="subtitle2">Status: {complaint.status}</Typography>
        <Typography sx={{ mt: 1 }}>{complaint.description}</Typography>
        <Box sx={{ mt: 2 }}>
          <Button
            variant="contained"
            sx={{ mr: 1 }}
            onClick={() => changeStatus("open")}
          >
            Open
          </Button>
          <Button
            variant="contained"
            sx={{ mr: 1 }}
            onClick={() => changeStatus("in_progress")}
          >
            In progress
          </Button>
          <Button
            variant="contained"
            color="success"
            onClick={() => changeStatus("resolved")}
          >
            Resolve
          </Button>
          <Button variant="outlined" sx={{ ml: 1 }} onClick={onAssign}>
            Assign to me
          </Button>
          <Button
            variant="text"
            color="error"
            sx={{ ml: 1 }}
            onClick={onArchive}
          >
            Archive
          </Button>
        </Box>
      </Paper>

      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography variant="h6">Notes</Typography>
        {notes.length === 0 ? (
          <Typography sx={{ mt: 1 }}>No notes yet.</Typography>
        ) : (
          <List>
            {notes.map((n, idx) => (
              <React.Fragment key={n?.id || idx}>
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={n?.text || n?.message || n?.body}
                    secondary={n?.createdAt || n?.created || n?.date}
                  />
                </ListItem>
                <Divider component="li" />
              </React.Fragment>
            ))}
          </List>
        )}

        <Box sx={{ mt: 2 }}>
          <Typography variant="h6">Add note</Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <Box sx={{ mt: 1 }}>
            <Button
              variant="contained"
              onClick={submitNote}
              disabled={submitting}
            >
              Add note
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
