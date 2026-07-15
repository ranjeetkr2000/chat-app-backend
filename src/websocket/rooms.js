import { conversationRepository } from "#repositories";

import { getIO } from "./index.js";
import { getSockets } from "./socketStore.js";

/**
 * Called when a socket connects.
 * Joins all conversations the user already belongs to.
 */
const joinConversationRooms = async (socket) => {
  const conversations = await conversationRepository.findIdsByUserId(
    socket.user.id,
  );

  socket.join(conversations.map(({ id }) => id));
};

/**
 * Called when a NEW conversation is created.
 * Joins every connected device of the given users.
 */
const joinUsersToConversation = (conversationId, ...userIds) => {
  const io = getIO();

  userIds.forEach((userId) => {
    const socketIds = getSockets(userId);

    if (!socketIds.length) return;

    io.in(socketIds).socketsJoin(conversationId);
  });
};

/**
 * Future use.
 */
const leaveUsersFromConversation = (conversationId, ...userIds) => {
  const io = getIO();

  userIds.forEach((userId) => {
    const socketIds = getSockets(userId);

    if (!socketIds.length) return;

    io.in(socketIds).socketsLeave(conversationId);
  });
};

export {
  joinConversationRooms,
  joinUsersToConversation,
  leaveUsersFromConversation,
};
