import articleModel from "../model/articleModel.js";
import { summarizeWithLLM } from "../utils/llm.js";




export const createArticle = async (req, res) => {
  const article = await articleModel.create({
    ...req.body,
    createdBy: req.user._id
  });
  res.json(article);
};


export const getArticles = async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { createdBy: req.user._id };
  const articles = await articleModel.find(filter).sort({ createdAt: -1 });
  res.json(articles);
};


export const getArticle = async (req, res) => {
  const article = await articleModel.findById(req.params.id);
  res.json(article);
};


export const updateArticle = async (req, res) => {
  const article = await articleModel.findById(req.params.id);

  if (!article) return res.status(404).json({ message: "Not found" });

  if (article.createdBy.toString() !== req.user._id && req.user.role !== "admin")
    return res.status(403).json({ message: "Forbidden" });

  Object.assign(article, req.body);
  await article.save();
  res.json(article);
};


export const deleteArticle = async (req, res) => {
  await articleModel.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};


export const summarizeArticle = async (req, res) => {
  const article = await articleModel.findById(req.params.id);

  const summary = await summarizeWithLLM(article.content);
  article.summary = summary;
  await article.save();

  res.json({ summary });
};
