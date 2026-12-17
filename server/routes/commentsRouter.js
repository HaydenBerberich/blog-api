import { Router } from "express";
import { authenticateToken } from "../middleware/authenticateToken.js";
import {
  postAdd,
  editComment,
  deleteComment,
  getComments,
  getComment,
} from "../controllers/commentsController.js";

const commentsRouter = Router({ mergeParams: true });

commentsRouter.post("/", authenticateToken, postAdd);
commentsRouter.get("/", getComments);
commentsRouter.get("/:id", getComment);
commentsRouter.patch("/:id", authenticateToken, editComment);
commentsRouter.delete("/:id", authenticateToken, deleteComment);

export default commentsRouter;
