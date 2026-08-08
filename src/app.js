import express from "express";
import cors from "cors";

import uploadRoutes from "./routes/uploadRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import cloudRoutes from "./routes/cloudRoutes.js";
import shareRoutes from "./routes/shareRoutes.js";
const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

    res.json({

        message: "Welcome to VoiceNest Backend"

    });

});

// Health Check Routes
app.use(

    "/api/health",

    healthRoutes

);

// Authentication Routes
app.use(

    "/api/auth",

    authRoutes

);

// Whisper Upload Routes
app.use(

    "/api/upload",

    uploadRoutes

);

app.use(

    "/api/cloud",

    cloudRoutes

);

app.use(

    "/api/share",

    shareRoutes

);

export default app;