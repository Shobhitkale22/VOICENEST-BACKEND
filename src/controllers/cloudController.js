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


            uploadedAt:
                new Date().toLocaleString()

        };


        addCloudRecording(
            recording
        );


        res.status(200).json({

            success: true,

            message:
                "Recording uploaded successfully.",

            recording

        });

    }

    catch (error) {

        console.error(error);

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

export function getUserCloudRecordings(
    req,
    res
) {

    try {

        const userId =
            Number(
                req.params.userId
            );


        const recordings =
            getCloudRecordingsByUser(
                userId
            );


        res.json(
            recordings
        );

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            message:
                error.message

        });

    }

}


// ========================================
// GET SINGLE CLOUD RECORDING
// ========================================

export function getCloudRecording(
    req,
    res
) {

    try {

        const id =
            Number(
                req.params.id
            );


        const recording =
            getCloudRecordingById(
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

        console.error(error);

        res.status(500).json({

            message:
                error.message

        });

    }

}


// ========================================
// DOWNLOAD ENCRYPTED FILE
// ========================================

export function downloadCloudRecording(
    req,
    res
) {

    try {

        const id =
            Number(
                req.params.id
            );


        const recording =
            getCloudRecordingById(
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

        console.error(error);

        res.status(500).json({

            message:
                error.message

        });

    }

}