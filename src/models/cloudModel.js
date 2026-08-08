const cloudRecordings = [];


// ========================================
// ADD CLOUD RECORDING
// ========================================

export function addCloudRecording(
    recording
) {

    cloudRecordings.push(
        recording
    );

    return recording;

}


// ========================================
// GET ALL
// ========================================

export function getAllCloudRecordings() {

    return cloudRecordings;

}


// ========================================
// GET USER RECORDINGS
// ========================================

export function getCloudRecordingsByUser(
    userId
) {

    return cloudRecordings.filter(

        (recording) =>
            Number(recording.userId) ===
            Number(userId)

    );

}


// ========================================
// GET ONE RECORDING
// ========================================

export function getCloudRecordingById(
    id
) {

    return cloudRecordings.find(

        (recording) =>
            Number(recording.id) ===
            Number(id)

    );

}


// ========================================
// DELETE
// ========================================

export function deleteCloudRecording(
    id
) {

    const index =
        cloudRecordings.findIndex(

            (recording) =>
                Number(recording.id) ===
                Number(id)

        );


    if (index === -1) {

        return false;

    }


    cloudRecordings.splice(
        index,
        1
    );


    return true;

}