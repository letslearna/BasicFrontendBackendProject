// frontend.js
import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = 3000;

app.get("/", async (req, res) => {
  try {
    const response = await fetch("http://backend:5000/api/data");
    const data = await response.json();
    res.send(`<h1>Frontend talking to Backend</h1><p>${data.message}</p>`);
  } catch (err) {
    res.send(`<p>Error: ${err}</p>`);
  }
});

app.listen(PORT, () => {
  console.log(`Frontend running on port ${PORT}`);
});