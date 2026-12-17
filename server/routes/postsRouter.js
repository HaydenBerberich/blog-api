import { Router } from "express";
import { isAuthor } from "../middleware/isAuthor.js";
import commentsRouter from "./commentsRouter.js";
import { authenticateToken } from "../middleware/authenticateToken.js";
import {
  postCreate,
  getPost,
  postPublish,
  editPost,
  deletePost,
  getPosts,
  getPublishedPosts,
} from "../controllers/postsController.js";

const postsRouter = Router();

postsRouter.use("/:postId/comments", commentsRouter);

postsRouter.post("/", authenticateToken, isAuthor, postCreate);
postsRouter.get("/", getPosts);
postsRouter.get("/published", getPublishedPosts);
postsRouter.get("/:id", getPost);
postsRouter.patch("/:id/publish", authenticateToken, isAuthor, postPublish);
postsRouter.patch("/:id", authenticateToken, isAuthor, editPost);
postsRouter.delete("/:id", authenticateToken, isAuthor, deletePost);

export default postsRouter;
