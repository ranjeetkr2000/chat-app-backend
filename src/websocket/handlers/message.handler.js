import { messageRepository } from "#/repositories/index.js";
import { publishSeen } from "#websocket/publishers/message.publisher.js";
import Message from "../../models/Message.js";
import { publishMessagesRead } from "../publishers/message.publisher.js";

function readReceiptHandler(io, socket) {
  socket.on("messages:read", async ({ conversationId, lastReadMessageId }) => {
    const userId = socket.user.id;

    const updated =
      await messageRepository.updateLastReadMessage(
        conversationId,
        socket.user.id,
        lastReadMessageId,
      );

    if (!updated) return;

    publishMessagesRead({
      conversationId,
      userId: socket.user.id,
      lastReadMessageId,
    });
  });
}

export default {
  readReceiptHandler,
};
