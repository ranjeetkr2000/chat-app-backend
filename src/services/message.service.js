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

  message = {
    ...message,
    isSelf: message.sender.id === senderId,
  };
  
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

  messages.reverse();

  return messages.map((message) => ({
    ...message,
    isSelf: message.sender.id === currentUserId,
  }));
};

const getMessagesBefore = async ({ messageId, conversationId, limit }) => {
  return await messageRepository.findBefore({
    messageId,
    conversationId,
    limit,
  });
};

const getMessagesAfter = async ({ messageId, conversationId, limit }) => {
  return await messageRepository.findAfter({
    messageId,
    conversationId,
    limit,
  });
};
export { postMessage, getMessagesLatest, getMessagesBefore, getMessagesAfter };
