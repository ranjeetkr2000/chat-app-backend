import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import {errorHandler} from "./middlewares/error.middleware.js";

import routes from "./routes/index.js";

import env from "./config/env.js";

const app = express();

// Security
app.use(helmet());

// CORS
app.use(
    cors({
        origin: env.CLIENT_URL,
        credentials: true,
    })
);

// Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Compression
app.use(compression());

// Logging
app.use(morgan("dev"));

// Health Check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Server is running 🚀",
    });
});

// Routes
app.use("/api", routes);

// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

// Error Handler (ALWAYS LAST)
app.use(errorHandler);

export default app;