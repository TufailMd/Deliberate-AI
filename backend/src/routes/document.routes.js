import { Router } from "express";
import multer from "multer";

import {
  uploadPdf,
  createTextDocument,
  getDocuments,
  getDocumentById,
  deleteDocument,
} from "../controllers/document.controller.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    const valid =
      file.mimetype === "application/pdf" &&
      file.originalname.toLowerCase().endsWith(".pdf");

    if (!valid) {
      return cb(new Error("Only PDF files are allowed"));
    }

    cb(null, true);
  },
});

router.post("/upload", upload.single("file"), uploadPdf);
router.post("/text", createTextDocument);

router.get("/", getDocuments);
router.get("/:id", getDocumentById);
router.delete("/:id", deleteDocument);

export default router;
