import dotenv from "dotenv";
dotenv.config();

import http from "http";

import app from "./app.js";

import {
    initializeSocket,
} from "#websocket/index.js";

const PORT = process.env.PORT;

const server =
http.createServer(app);

initializeSocket(server);

server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

process.on("SIGINT", async () => {
    console.log("\nShutting down server...");
    server.close(() => {
        process.exit(0);
    });
});