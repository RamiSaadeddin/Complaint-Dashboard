import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  fetchDepartmentComplaints,
  assignComplaint,
  archiveComplaint,
  updateComplaintStatus,
} from "../api/complaints";

export default function ComplaintsList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const navigate = useNavigate();
  const loadRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    const params = { page: page + 1, limit: rowsPerPage };

    const loader = async () => {
      try {
        const raw = await fetchDepartmentComplaints(params);

        if (!mounted) return;

        const list = raw?.complaints || raw?.data?.complaints || raw || [];

        setItems(list);
        setTotal(list.length);
      } catch (err) {
        setError(
          err?.response?.data?.message ||
            err?.message ||
            "Failed to load complaints"
        );
        setItems([]);
        setTotal(0);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadRef.current = loader;
    loader();

    return () => {
      mounted = false;
    };
  }, [page, rowsPerPage]);

  const reload = async () => {
    if (loadRef.current) {
      setLoading(true);
      try {
        await loadRef.current();
      } finally {
        setLoading(false);
      }
    }
  };

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const onAssign = async (id) => {
    try {
      await assignComplaint(id);
      await reload();
    } catch (e) {
      console.error(e);
      alert("Assign failed");
    }
  };

  const onArchiveAndReload = async (id) => {
    if (!confirm("Archive this complaint?")) return;
    try {
      await archiveComplaint(id);
      await reload();
    } catch (e) {
      console.error(e);
      alert("Archive failed");
    }
  };

  const onChangeStatusAndReload = async (id, status) => {
    try {
      await updateComplaintStatus(id, status);
      await reload();
    } catch (e) {
      console.error(e);
      alert("Update status failed");
    }
  };

  const displayed = items.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Department Complaints
      </Typography>

      <Paper>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            {error && (
              <Box sx={{ p: 2 }}>
                <Typography color="error">{error}</Typography>
              </Box>
            )}

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Title</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Created</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {displayed.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell>{c.id}</TableCell>
                      <TableCell>{c.title}</TableCell>
                      <TableCell>{c.status || "unknown"}</TableCell>
                      <TableCell>{c.createdAt || "-"}</TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() =>
                            navigate(`/complaints/${c.id}`, {
                              state: { complaint: c },
                            })
                          }
                        >
                          View
                        </Button>
                        <Button
                          size="small"
                          sx={{ ml: 1 }}
                          onClick={() => onAssign(c.id)}
                        >
                          Assign
                        </Button>
                        <Button
                          size="small"
                          sx={{ ml: 1 }}
                          onClick={() => onArchiveAndReload(c.id)}
                        >
                          Archive
                        </Button>
                        <Button
                          size="small"
                          sx={{ ml: 1 }}
                          onClick={() =>
                            onChangeStatusAndReload(c.id, "in_progress")
                          }
                        >
                          In progress
                        </Button>
                        <Button
                          size="small"
                          color="success"
                          sx={{ ml: 1 }}
                          onClick={() =>
                            onChangeStatusAndReload(c.id, "resolved")
                          }
                        >
                          Resolve
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              component="div"
              count={total}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25]}
            />
          </>
        )}
      </Paper>
    </Box>
  );
}
