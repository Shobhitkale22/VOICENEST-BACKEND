import express from "express";

import multer from "multer";

import {
    uploadCloudRecording,
    getUserCloudRecordings,
    getCloudRecording,
    downloadCloudRecording
} from "../controllers/cloudController.js";


const router =
    express.Router();


const storage =
    multer.diskStorage({

        destination:
            "uploads/",

        filename:
            (
                req,
                file,
                cb
            ) => {

                cb(

                    null,

                    Date.now() +
                    "-" +
                    file.originalname

                );

            }

    });


const upload =
    multer({
        storage
    });


// ========================================
// UPLOAD
// ========================================

router.post(

    "/upload",

    upload.single(
        "recording"
    ),

    uploadCloudRecording

);


// ========================================
// USER RECORDINGS
// ========================================

router.get(

    "/recordings/:userId",

    getUserCloudRecordings

);


// ========================================
// SINGLE RECORDING
// ========================================

router.get(

    "/recording/:id",

    getCloudRecording

);


// ========================================
// ENCRYPTED FILE
// ========================================

router.get(

    "/recording/:id/file",

    downloadCloudRecording

);


export default router;