import { Router } from "express";
import { authenticateToken } from "../middleware/authenticateToken.js";
import {
  postLogin,
  postSignUp,
  adminLogin,
  getCurrentUser,
} from "../controllers/usersController.js";

const usersRouter = Router();

usersRouter.post("/sign-up", postSignUp);
usersRouter.post("/login", postLogin);
usersRouter.post("/admin/login", adminLogin);
usersRouter.get("/me", authenticateToken, getCurrentUser);

export default usersRouter;
