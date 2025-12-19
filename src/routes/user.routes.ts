import express from "express";
// controller functions
import { registerUser } from "../controllers/user.controller";

const router = express.Router();

router.post("/users", registerUser);

export default router;
