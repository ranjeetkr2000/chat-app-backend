import { conversationRepository, messageRepository } from "#repositories";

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
  }

  const message = await messageRepository.create({
    content: text,
    senderId,
    conversationId,
    replyToId,
  });

  await conversationRepository.touch(conversationId);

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
    messages,
  };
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
