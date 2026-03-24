const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

// Helper to read JSON
const readVenue = () => JSON.parse(fs.readFileSync("venue.json", "utf8"));
const writeVenue = (venue) => fs.writeFileSync("venue.json", JSON.stringify(venue, null, 2));

// GET all halls
app.get("/readhalls", (req, res) => {
  try {
    res.json(readVenue());
  } catch (err) {
    console.error(err);
    res.status(500).send("Error reading file");
  }
});

// POST new hall
app.post("/createhall", (req, res) => {
  try {
    const venue = readVenue();
    const newHall = { id: Date.now(), ...req.body }; // unique id
    venue.push(newHall);
    writeVenue(venue);
    res.send("Hall added successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding hall");
  }
});

// PUT update hall
app.put("/updatehalls/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    const venue = readVenue();
    const index = venue.findIndex(h => h.id === id);
    if (index === -1) return res.status(404).send("Hall not found");

    venue[index] = { id, ...req.body }; // keep same id
    writeVenue(venue);
    res.send("Hall updated successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating hall");
  }
});

// DELETE hall
app.delete("/deletehalls/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    const venue = readVenue();
    const index = venue.findIndex(h => h.id === id);
    if (index === -1) return res.status(404).send("Hall not found");

    venue.splice(index, 1);
    writeVenue(venue);
    res.send("Hall deleted successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting hall");
  }
});

const port = 1337;
app.listen(port, () => console.log(`Server running on ${port}`));