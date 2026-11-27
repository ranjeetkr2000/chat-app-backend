import { conversationRepository, messageRepository } from "#repositories";
import { messagePublisher } from "#publishers";
import { joinUsersToConversation } from "#websocket/rooms.js";

const postMessage = async ({
  text,
  senderId,
  receiverId,
  conversationId,
  replyToId,
}) => {
  if (!conversationId) {
    const conversation = await conversationRepository.create({
      participants: [senderId, receiverId],
      isGroup: false,
    });

    conversationId = conversation.id;

    joinUsersToConversation(conversationId, senderId, receiverId);
  }

  let message = await messageRepository.create({
    content: text,
    senderId,
    conversationId,
    replyToId,
  });

  await conversationRepository.touch(conversationId);
  
  messagePublisher.publishNewMessage(conversationId, message);

  return message;
};

const getMessagesLatest = async ({
  conversationId,
  page,
  limit,
  currentUserId,
}) => {
  const messages = await messageRepository.findLatest({
    conversationId,
    page,
    limit,
    currentUserId,
  });

  return {
    hasMore: messages.length === limit,
    messages
  };
};

const getMessagesBefore = async ({ messageId, conversationId, limit }) => {
  const messages = await messageRepository.findBefore({
    messageId,
    conversationId,
    limit,
  });
  return {
    messages,
    pagination: {
      hasMore: messages.length === limit,
      olderCursor: messages.length ? messages[0].id : null,
    },
  }
};

const getMessagesAfter = async ({ messageId, conversationId, limit }) => {
  const messages = await messageRepository.findAfter({
    messageId,
    conversationId,
    limit,
  });
  return {
    messages,
    pagination: {
      hasMore: messages.length === limit,
      newerCursor: messages.length ? messages.at(-1).id : null,
    },
  }
};
export { postMessage, getMessagesLatest, getMessagesBefore, getMessagesAfter };
