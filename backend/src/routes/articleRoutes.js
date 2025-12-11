// import express from 'express';
// import { getAllArticles, createArticle, getArticleById, updateArticle, deleteArticle } from '../controller/articleController.js';
// import {auth,role} from '../middleware/authMiddleware.js';

// const articleRouter = express.Router();


// router.post("/", auth, createArticle);
// router.get("/", auth, getArticles);
// router.get("/:id", auth, getArticle);
// router.put("/:id", auth, updateArticle);
// router.delete("/:id", auth, role, deleteArticle);

// router.post("/:id/summarize", auth, summarizeArticle);

// export default articleRouter;


import express from 'express';
import { 
  createArticle,
  getArticles,
  getArticle,
  updateArticle,
  deleteArticle,
  summarizeArticle
} from "../controller/articleController.js";

import { auth } from '../middleware/auth.js';
import {isAdmin} from '../middleware/role.js';

const articleRouter = express.Router();

// Routes
articleRouter.post("/", auth, createArticle);
articleRouter.get("/", auth, getArticles);
articleRouter.get("/:id", auth, getArticle);
articleRouter.put("/:id", auth, updateArticle);
articleRouter.delete("/:id", auth, isAdmin, deleteArticle);

// LLM summarization route
articleRouter.post("/:id/summarize", auth, summarizeArticle);

export default articleRouter;
