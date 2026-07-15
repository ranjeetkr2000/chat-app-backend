import { getIO } from "../index.js";

const publishConversationCreated = (conversation) => {
  getIO().to(conversation.id).emit("conversation:new", conversation);
};

const publishConversationUpdated = (conversation) => {
  getIO().to(conversation.id).emit("conversation:update", conversation);
};

export { publishConversationCreated, publishConversationUpdated };
