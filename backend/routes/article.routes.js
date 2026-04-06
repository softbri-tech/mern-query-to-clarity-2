import { Router } from "express";
import articleController from "../controllers/article.controller.js";

const router = Router();

router.get("/", articleController.getAll.bind(articleController));
router.get("/:id", articleController.getById.bind(articleController));
router.post("/", articleController.create.bind(articleController));
router.put("/:id", articleController.update.bind(articleController));
router.delete("/:id", articleController.delete.bind(articleController));

export default router;