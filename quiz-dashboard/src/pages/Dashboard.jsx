import { useState, useEffect } from "react";
import axios from "axios";
import {
  Container, Typography, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Box
} from "@mui/material";
import { Edit, Delete, Add as AddIcon, Inbox as InboxIcon } from "@mui/icons-material";

function Dashboard() {
  const [halls, setHalls] = useState([]);
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentHall, setCurrentHall] = useState({ id: null, name: "", capacity: "", location: "", price: "" });

  const fetchHalls = async () => {
    try {
      const res = await axios.get("http://localhost:1337/readhalls");
      setHalls(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchHalls(); }, []);

  const handleOpen = (hall = null) => {
    if (hall) {
      setCurrentHall(hall); // prefill fields
      setIsEditing(true);
    } else {
      setCurrentHall({ id: null, name: "", capacity: "", location: "", price: "" });
      setIsEditing(false);
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentHall({ id: null, name: "", capacity: "", location: "", price: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:1337/updatehalls/${currentHall.id}`, currentHall);
        alert("Hall updated successfully!");
      } else {
        await axios.post("http://localhost:1337/createhall", currentHall);
        alert("Hall added successfully!");
      }
      fetchHalls();
      handleClose();
    } catch (err) { console.error(err); alert("Operation failed"); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hall?")) return;
    try {
      await axios.delete(`http://localhost:1337/deletehalls/${id}`);
      alert("Hall deleted successfully!");
      fetchHalls();
    } catch (err) { console.error(err); alert("Delete failed"); }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="800" color="primary.main">Venue Manager</Typography>
        <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={() => handleOpen()} sx={{ borderRadius: 2, px: 3 }}>Add Hall</Button>
      </Box>

      <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "grey.100" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Hall Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="right">Capacity</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Location</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="right">Price/Hr</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {halls.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 10 }}>
                  <InboxIcon sx={{ fontSize: 60, color: "grey.300", mb: 2 }} />
                  <Typography variant="h6" color="textSecondary">No halls registered yet</Typography>
                  <Button variant="outlined" size="small" onClick={() => handleOpen()}>Add Your First Hall</Button>
                </TableCell>
              </TableRow>
            ) : (
              halls.map(hall => (
                <TableRow key={hall.id} hover>
                  <TableCell>{hall.name}</TableCell>
                  <TableCell align="right">{hall.capacity}</TableCell>
                  <TableCell>{hall.location}</TableCell>
                  <TableCell align="right">{hall.price}</TableCell>
                  <TableCell align="center">
                    <IconButton color="info" onClick={() => handleOpen(hall)}><Edit fontSize="small"/></IconButton>
                    <IconButton color="error" onClick={() => handleDelete(hall.id)}><Delete fontSize="small"/></IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
        <form onSubmit={handleSubmit}>
          <DialogTitle sx={{ fontWeight: "bold", pb: 1 }}>{isEditing ? "Edit Hall Details" : "Register New Hall"}</DialogTitle>
          <DialogContent>
            <Box display="flex" flexDirection="column" gap={2.5} mt={1}>
              <TextField label="Hall Name" fullWidth required value={currentHall.name} onChange={e => setCurrentHall({ ...currentHall, name: e.target.value })}/>
              <TextField label="Capacity" type="number" fullWidth required value={currentHall.capacity} onChange={e => setCurrentHall({ ...currentHall, capacity: e.target.value })}/>
              <TextField label="Location" fullWidth required value={currentHall.location} onChange={e => setCurrentHall({ ...currentHall, location: e.target.value })}/>
              <TextField label="Price/Hr" type="number" fullWidth required value={currentHall.price} onChange={e => setCurrentHall({ ...currentHall, price: e.target.value })}/>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button onClick={handleClose} variant="outlined" color="inherit">Cancel</Button>
            <Button type="submit" variant="contained" color="primary">{isEditing ? "Save Changes" : "Create Hall"}</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
}

export default Dashboard;