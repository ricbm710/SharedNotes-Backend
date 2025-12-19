import express from "express";
// dotenv
import dotenv from "dotenv";
// cors
import cors from "cors";
// data-source
import { AppDataSource } from "./data-source";
// routes
import userRouter from "./routes/user.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: process.env.FRONTEND_URL }));

// Basic middleware
app.use(express.json());

// Routes
app.use("/api", userRouter);

// Constructor
AppDataSource.initialize()
  .then(() => {
    console.log("PostgreSQL connected successfully!");
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error during Data Source initialization:", err);
  });
