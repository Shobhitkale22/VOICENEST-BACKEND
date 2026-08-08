import express from "express";

import {
    shareRecording,
    getShared
} from "../controllers/shareController.js";


const router =
    express.Router();


router.post(
    "/",
    shareRecording
);


router.get(
    "/:email",
    getShared
);


export default router;