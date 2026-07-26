import express from 'express';
import * as userController from "../controllers/userController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

// existing routes
router.post("/register", userController.register);
router.post("/login", userController.login);

// protected route
router.get("/me", auth, userController.getMe);

export default router;