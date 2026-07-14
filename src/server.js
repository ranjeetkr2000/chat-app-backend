import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

process.on("SIGINT", async () => {
    console.log("\nShutting down server...");
    server.close(() => {
        process.exit(0);
    });
});