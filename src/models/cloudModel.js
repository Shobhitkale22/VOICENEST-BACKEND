import CloudRecording from "./CloudRecording.js";

// ========================================
// ADD CLOUD RECORDING
// ========================================

export async function addCloudRecording(
    recording
) {

    return await CloudRecording.create(
        recording
    );

}

// ========================================
// GET ALL
// ========================================

export async function getAllCloudRecordings() {

    return await CloudRecording.find()
        .sort({ createdAt: -1 });

}

// ========================================
// GET USER RECORDINGS
// ========================================

export async function getCloudRecordingsByUser(
    userId
) {

    return await CloudRecording.find({

        userId: Number(userId)

    }).sort({

        createdAt: -1

    });

}

// ========================================
// GET ONE RECORDING
// ========================================

export async function getCloudRecordingById(
    id
) {

    return await CloudRecording.findOne({

        id: Number(id)

    });

}

// ========================================
// DELETE
// ========================================

export async function deleteCloudRecording(
    id
) {

    const result =
        await CloudRecording.deleteOne({

            id: Number(id)

        });

    return result.deletedCount > 0;

}