const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Example API route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend 🚀" });
});

app.listen(PORT, () => console.log(`✅ Backend running at http://localhost:${PORT}`));
