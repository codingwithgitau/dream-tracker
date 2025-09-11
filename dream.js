require('dotenv').config();
const express = require("express");
const app = express();
const methodOverride = require("method-override");
const path = require("path");
const mongoose = require("mongoose");
const Dream = require("./models/dreamModel"); // import model

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MONGO Connection open"))
  .catch(err => console.log("MONGO error", err));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

// ---------------- ROUTES ----------------


app.get("/", (req, res) => {
  res.redirect("/dreams");
});

// Show all dreams + quote
app.get("/dreams", async (req, res) => {
  try {
    const dreams = await Dream.find();
    const response = await fetch("https://zenquotes.io/api/random");
    const data = await response.json();
    const quote = data[0].q;
    const author = data[0].a;

    res.render("index", { dreams, quote, author });
  } catch (err) {
    console.error(err);
    const dreams = await Dream.find();
    res.render("index", { dreams, quote: "Stay focused!", author: "Unknown" });
  }
});

// New dream form
app.get("/dreams/new", (req, res) => {
  res.render("new");
});

// Create dream
app.post("/dreams", async (req, res) => {
  try {
    console.log("Form data received:", req.body); // <-- check what’s coming in
    const { name, description } = req.body;
    await Dream.create({ name, description });
    res.redirect("/dreams");
  } catch (err) {
    console.error(err);
    res.status(400).send("Error creating dream. Make sure name & description are filled.");
  }
});




// Show one dream
app.get("/dreams/:id", async (req, res) => {
  try {
    const dream = await Dream.findById(req.params.id);
    if (!dream) return res.status(404).send("Dream not found");
    res.render("show", { dream });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching dream");
  }
});

// Edit form
app.get("/dreams/:id/edit", async (req, res) => {
  try {
    const dream = await Dream.findById(req.params.id);
    if (!dream) return res.status(404).send("Dream not found");
    res.render("update", { dream });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading edit form");
  }
});

// Update dream
app.patch("/dreams/:id", async (req, res) => {
  try {
    const { name, description } = req.body;
    await Dream.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true, runValidators: true }
    );
    res.redirect("/dreams");
  } catch (err) {
    console.error(err);
    res.status(400).send("Error updating dream");
  }
});

// Delete dream
app.delete("/dreams/:id", async (req, res) => {
  try {
    await Dream.findByIdAndDelete(req.params.id);
    res.redirect("/dreams");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting dream");
  }
});


app.listen(3000, () => console.log("Listening on port 3000"));
