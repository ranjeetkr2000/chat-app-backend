import prisma from "#config/prisma";
import { ValidationError, NotFoundError } from "#utils/errors";

const create = ({ content, senderId, conversationId, replyToId }) => {
  return prisma.message.create({
    data: {
      content,

      senderId,

      conversationId,

      replyToId,
    },

    include: {
      sender: {
        select: {
          id: true,
          name: true,
        },
      },

      replyTo: true,

      reactions: true,
    },
  });
};

const findLatest = async ({
  conversationId,
  page = 1,
  limit = 50,
  currentUserId,
}) => {
  const messages = await prisma.message.findMany({
    where: {
      conversationId,
    },

    orderBy: {
      createdAt: "desc",
    },

    skip: (page - 1) * limit,

    take: limit,

    include: {
      sender: {
        select: {
          id: true,
          name: true,
        },
      },

      replyTo: {
        select: {
          id: true,
          content: true,
          senderId: true,
        },
      },

      reactions: true,
    },
  });

  messages.reverse();

  return messages.map((message) => ({
    ...message,

    isSelf: message.sender.id === currentUserId,
  }));
};

const getCursorMessage = async (messageId, conversationId) => {
  const cursor = await prisma.message.findUnique({
    where: {
      id: messageId,
    },
    select: {
      id: true,
      createdAt: true,
      conversationId: true,
    },
  });

  if (!cursor) {
    throw new NotFoundError(
        "Message not found"
    );
  }

  if (cursor.conversationId !== conversationId) {
    throw new ValidationError(
        "Invalid conversation"
    );
  }

  return cursor;
};

const findBefore = async ({ messageId, conversationId, limit = 50 }) => {
  const cursor = await getCursorMessage(messageId, conversationId);

  const messages = await prisma.message.findMany({
    where: {
      conversationId,
      createdAt: {
        lt: cursor.createdAt,
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    take: limit,
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
      replyTo: {
        select: {
          id: true,
          content: true,
          senderId: true,
        },
      },
      reactions: true,
    },
  });

  messages.reverse();

  return {
    messages,
    pagination: {
      hasMore: messages.length === limit,
      olderCursor: messages.length ? messages[0].id : null,
    },
  };
};

const findAfter = async ({ messageId, conversationId, limit = 50 }) => {
  const cursor = await getCursorMessage(messageId, conversationId);

  const messages = await prisma.message.findMany({
    where: {
      conversationId,
      createdAt: {
        gt: cursor.createdAt,
      },
    },
    orderBy: {
      createdAt: "asc",
    },
    take: limit,
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
      replyTo: {
        select: {
          id: true,
          content: true,
          senderId: true,
        },
      },
      reactions: true,
    },
  });

  return {
    messages,
    pagination: {
      hasMore: messages.length === limit,
      newerCursor: messages.length ? messages[messages.length - 1].id : null,
    },
  };
};

export { create, findLatest, findAfter, findBefore };
