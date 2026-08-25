import { Router } from "express";

import { uploadAudio } from "../controllers/uploadController.js";

import upload from "../middleware/uploadMiddleware.js";

const router = Router(); // this creates a new instance of an Express router, which is used to define routes for handling HTTP requests related to audio file uploads.

router.post(

    "/",

    upload.single("audio"),

    uploadAudio

);

export default router;