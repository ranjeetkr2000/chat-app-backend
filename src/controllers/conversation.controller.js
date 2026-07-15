import { conversationService } from "#services";

const getConversations = async (req, res) => {
  const result = await conversationService.getConversationsByUser(req.user.id);

  res.status(200).json({
    success: true,
    message: "Conversations found",
    data: result,
  });
};

const searchConversations = async (req, res) => {
  const result = await conversationService.searchConversations(
    req.query.query,
    req.user.id,
  );

  res.status(200).json({
    success: true,
    message: "Search completed successfully",
    data: result,
  });
};

export { getConversations, searchConversations };
