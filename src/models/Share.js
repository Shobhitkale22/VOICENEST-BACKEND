import mongoose from "mongoose";

const shareSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            unique: true,
            required: true
        },

        cloudRecordingId: {
            type: Number,
            required: true
        },

        ownerId: {
            type: Number,
            required: true
        },

        receiverEmail: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        sharedAt: {
            type: Date,
            default: Date.now
        }
    },

    {
        timestamps: true
    }
);

const Share = mongoose.model(
    "Share",
    shareSchema
);

export default Share;