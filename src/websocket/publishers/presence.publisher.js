import { getIO } from "../index.js";

const publishUserOnline = (userId) => {
  getIO().emit("presence:online", { userId });
};

const publishUserOffline = (userId) => {
  getIO().emit("presence:offline", { userId });
};

export { publishUserOnline, publishUserOffline };
