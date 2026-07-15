import { getIO } from "../index.js";

const publishNewMessage = (conversationId, message) => {
  getIO().to(conversationId).emit("message:new", message);
};

const publishUpdatedMessage = (conversationId, message) => {
  getIO().to(conversationId).emit("message:update", message);
};

const publishDeletedMessage = (conversationId, messageId) => {
  getIO().to(conversationId).emit("message:delete", { messageId });
};

const publishTypingStart = (conversationId, userId) => {
  getIO().to(conversationId).emit("typing:start", { userId });
};

const publishTypingStop = (conversationId, userId) => {
  getIO().to(conversationId).emit("typing:stop", { userId });
};

const publishSeen = (conversationId, payload) => {
  getIO().to(conversationId).emit("message:seen", payload);
};

export {
  publishNewMessage,
  publishUpdatedMessage,
  publishDeletedMessage,
  publishTypingStart,
  publishTypingStop,
  publishSeen,
};
