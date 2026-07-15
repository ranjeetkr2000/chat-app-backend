import { conversationRepository } from "#repositories";

const getConversationsByUser = async (userId) => {
  const conversations = await conversationRepository.findByUserId(userId);

  return {
    conversations,
  };
};

const searchConversations = async (query, currentUserId) => {
  if (!query.trim()) {
    return {
      groups: [],
      chats: [],
      users: [],
    };
  }

  return await conversationRepository.searchConversations(query, currentUserId);
};

export { getConversationsByUser, searchConversations };
