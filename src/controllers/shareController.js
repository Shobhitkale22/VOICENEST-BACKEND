import {
    addSharedRecording,
    getSharedRecordings
} from "../models/shareModel.js";


// ========================================
// SHARE RECORDING
// ========================================

export function shareRecording(
    req,
    res
) {

    try {

        const {
            cloudRecordingId,
            ownerId,
            receiverEmail
        } = req.body;


        if (
            !cloudRecordingId ||
            !ownerId ||
            !receiverEmail
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Missing sharing information."

            });

        }


        const record = {

            id: Date.now(),

            cloudRecordingId:
                Number(
                    cloudRecordingId
                ),

            ownerId:
                Number(ownerId),

            receiverEmail:
                receiverEmail.trim(),

            sharedAt:
                new Date().toLocaleString()

        };


        addSharedRecording(
            record
        );


        res.json({

            success: true,

            message:
                "Recording shared successfully.",

            record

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
// GET SHARED RECORDINGS
// ========================================

export function getShared(
    req,
    res
) {

    try {

        const email =
            req.params.email;


        const recordings =
            getSharedRecordings(
                email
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