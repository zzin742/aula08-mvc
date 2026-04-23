import { Router } from "express";
import CreateFileController from "../app/Controllers/CreateFileController.js";
import DeleteFileController from "../app/Controllers/DeleteFileController.js";

const router = Router();

router.post("/files", (req, res) => CreateFileController.handle(req, res));
router.delete("/files/:name", (req, res) => DeleteFileController.handle(req, res));

export default router;
