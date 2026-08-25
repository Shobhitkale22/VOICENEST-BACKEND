import Share from "./Share.js";

// ========================================
// ADD SHARED RECORDING
// ========================================

export async function addSharedRecording(
    record
) {

    return await Share.create(
        record
    );

}


// ========================================
// GET SHARED RECORDINGS
// ========================================

export async function getSharedRecordings(
    email
) {

    return await Share.find({

        receiverEmail:
            email.toLowerCase().trim()

    }).sort({

        createdAt: -1

    });

}