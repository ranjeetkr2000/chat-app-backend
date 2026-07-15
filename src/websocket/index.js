import { Server } from "socket.io";

import registerSocket from "./socket.js";

let io;

const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL,

      credentials: true,
    },
  });

  registerSocket(io);
};

const getIO = () => io;

export { initializeSocket, getIO };
