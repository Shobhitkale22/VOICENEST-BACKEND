import mongoose from "mongoose";

const cloudRecordingSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            unique: true,
            required: true
        },

        localRecordingId: {
            type: Number,
            required: true
        },

        title: {
            type: String,
            default: ""
        },

        transcript: {
            type: String,
            default: ""
        },

        duration: {
            type: String,
            default: ""
        },

        userId: {
            type: Number,
            required: true
        },

        filename: {
            type: String,
            required: true
        },

        encryptionKey: {
            type: String,
            required: true
        },

        iv: {
            type: String,
            required: true
        },

        uploadedAt: {
            type: Date,
            default: Date.now
        }
    },

    {
        timestamps: true
    }
);

const CloudRecording = mongoose.model(
    "CloudRecording",
    cloudRecordingSchema
);

export default CloudRecording;