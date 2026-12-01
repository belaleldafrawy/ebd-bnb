
import "dotenv/config";
import express from "express";
import { connectDB } from "./db.js";
import listingRoutes from "./routes/listingRoutes.js";

const app = express();

// ========== MIDDLEWARE ==========

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.json());

// ========== ROUTES ==========

app.get("/", (req, res) => {
  res.send("Welcome to ebd bnb");
});

app.use("/api/listings", listingRoutes);

// ========== START ==========

async function startServer() {
  await connectDB();

  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
}

startServer();
