import { Router } from "express";

import { uploadAudio } from "../controllers/uploadController.js";

import upload from "../middleware/uploadMiddleware.js";

const router = Router();

router.post(

    "/",

    upload.single("audio"),

    uploadAudio

);

export default router;