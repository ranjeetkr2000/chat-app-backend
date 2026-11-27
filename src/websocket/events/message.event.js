import Message from "../../models/Message.js";
import { publishMessagesRead } from "../publishers/readReceipt.js";

function registerReadReceiptHandlers(io, socket) {
  socket.on("messages:read", async ({ conversationId }) => {
    const userId = socket.user.id;

    await Message.updateMany(
      {
        conversationId,
        senderId: { $ne: userId },
        readBy: { $ne: userId },
      },
      {
        $push: {
          readBy: userId,
        },
      }
    );

    publishMessagesRead(io, conversationId, userId);
  });
}