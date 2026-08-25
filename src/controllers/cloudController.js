import {
    addCloudRecording,
    getCloudRecordingsByUser,
    getCloudRecordingById
} from "../models/cloudModel.js";

import path from "path";

// ========================================
// UPLOAD CLOUD RECORDING
// ========================================

export async function uploadCloudRecording(
    req,
    res
) {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message:
                    "No recording received."

            });

        }

        const recording = {

            // CLOUD ID
            id:
                Date.now(),

            // ORIGINAL LOCAL ID
            localRecordingId:
                Number(
                    req.body.localRecordingId
                ),

            title:
                req.body.title || "",

            transcript:
                req.body.transcript || "",

            duration:
                req.body.duration || "",

            userId:
                Number(
                    req.body.userId
                ),

            // ENCRYPTED FILE
            filename:
                req.file.filename,

            // AES KEY
            encryptionKey:
                req.body.encryptionKey,

            // AES IV
            iv:
                req.body.iv,

            // MongoDB Date
            uploadedAt:
                new Date()

        };


        // SAVE TO MONGODB

        const savedRecording =
            await addCloudRecording(
                recording
            );


        res.status(200).json({

            success: true,

            message:
                "Recording uploaded successfully.",

            recording:
                savedRecording

        });

    }

    catch (error) {

        console.error(
            "Cloud Upload Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                error.message

        });

    }

}


// ========================================
// GET USER CLOUD RECORDINGS
// ========================================

export async function getUserCloudRecordings(
    req,
    res
) {

    try {

        const userId =
            Number(
                req.params.userId
            );


        const recordings =
            await getCloudRecordingsByUser(
                userId
            );


        res.json(
            recordings
        );

    }

    catch (error) {

        console.error(
            "Get Cloud Recordings Error:",
            error
        );

        res.status(500).json({

            message:
                error.message

        });

    }

}


// ========================================
// GET SINGLE CLOUD RECORDING
// ========================================

export async function getCloudRecording(
    req,
    res
) {

    try {

        const id =
            Number(
                req.params.id
            );


        const recording =
            await getCloudRecordingById(
                id
            );


        if (!recording) {

            return res.status(404).json({

                message:
                    "Cloud recording not found."

            });

        }


        res.json(
            recording
        );

    }

    catch (error) {

        console.error(
            "Get Cloud Recording Error:",
            error
        );

        res.status(500).json({

            message:
                error.message

        });

    }

}


// ========================================
// DOWNLOAD ENCRYPTED FILE
// ========================================

export async function downloadCloudRecording(
    req,
    res
) {

    try {

        const id =
            Number(
                req.params.id
            );


        const recording =
            await getCloudRecordingById(
                id
            );


        if (!recording) {

            return res.status(404).json({

                message:
                    "Cloud recording not found."

            });

        }


        const filePath =
            path.resolve(
                "uploads",
                recording.filename
            );


        res.sendFile(
            filePath
        );

    }

    catch (error) {

        console.error(
            "Download Cloud Recording Error:",
            error
        );

        res.status(500).json({

            message:
                error.message

        });

    }

}