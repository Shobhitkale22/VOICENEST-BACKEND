const sharedRecordings = [];


// ========================================
// ADD SHARED RECORDING
// ========================================

export function addSharedRecording(
    record
) {

    sharedRecordings.push(
        record
    );

    return record;

}


// ========================================
// GET SHARED RECORDINGS
// ========================================

export function getSharedRecordings(
    email
) {

    return sharedRecordings.filter(

        (record) =>
            record.receiverEmail === email

    );

}