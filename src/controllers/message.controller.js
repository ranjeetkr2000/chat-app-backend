import { messageService } from "#services";

const postMessage = async (req, res) => {
  const { text, receiverId, conversationId, replyToId } = req.body;

  const message = await messageService.postMessage({
    text,
    senderId: req.user.id,
    receiverId,
    conversationId,
    replyToId,
  });

  res.status(201).json({
    success: true,
    message: "Message sent",
    data: {
      message,
    },
  });
};

const getMessagesLatest = async (req, res) => {
  const result = await messageService.getMessagesLatest({
    conversationId: req.query.conversationId,
    page: Number(req.query.page) || 1,
    limit: Number(req.query.limit) || 50,
    currentUserId: req.user.id,
  });

  res.json({
    success: true,
    message: "Messages fetched successfully",
    data: result,
  });
};

const getMessagesBefore = async (req, res) => {
  const result = await messageService.getMessagesBefore({
    messageId: req.params.messageId,
    conversationId: req.query.conversationId,
    limit: Number(req.query.limit) || 50,
  });

  res.json({
    success: true,
    message: "Messages fetched successfully",
    data: result,
  });
};

const getMessagesAfter = async (req, res) => {
  const result = await messageService.getMessagesAfter({
    messageId: req.params.messageId,
    conversationId: req.query.conversationId,
    limit: Number(req.query.limit) || 50,
  });

  res.json({
    success: true,
    message: "Messages fetched successfully",
    data: result,
  });
};

export { postMessage, getMessagesLatest, getMessagesBefore, getMessagesAfter };
