import prisma from "#config/prisma";

const findByUserId = async (userId) => {
  const conversations = await prisma.conversation.findMany({
    where: {
      participants: {
        some: {
          userId,
        },
      },
    },

    orderBy: {
      updatedAt: "desc",
    },

    include: {
      participants: {
        where: {
          userId: {
            not: userId,
          },
        },

        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
              email: true,
            },
          },
        },
      },

      messages: {
        take: 1,

        orderBy: {
          createdAt: "desc",
        },

        include: {
          sender: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });

  return conversations.map((conversation) => {
    const latestMessage = conversation.messages[0] ?? null;

    const otherUser = !conversation.isGroup
      ? conversation.participants.find((p) => p.userId !== userId)?.user
      : null;

    return {
      id: conversation.id,

      isGroup: conversation.isGroup,

      groupName: conversation.groupName,

      groupAvatar: conversation.groupAvatar,

      updatedAt: conversation.updatedAt,

      participants: conversation.participants,

      otherUser,

      latestMessage,
    };
  });
};

const searchConversations = async (
    query,
    currentUserId,
) => {

    const [groups, chatsRaw, users] =
        await Promise.all([

            prisma.conversation.findMany({

                where: {

                    isGroup: true,

                    groupName: {
                        contains: query,
                        mode: "insensitive",
                    },

                    participants: {
                        some: {
                            userId: currentUserId,
                        },
                    },

                },

                select: {
                    id: true,
                    groupName: true,
                },

                take: 10,

            }),

            prisma.conversation.findMany({

                where: {

                    isGroup: false,

                    participants: {
                        some: {
                            userId: currentUserId,
                        },
                    },

                    AND: [
                        {
                            participants: {
                                some: {
                                    user: {
                                        OR: [
                                            {
                                                email: {
                                                    contains: query,
                                                    mode: "insensitive",
                                                },
                                            },
                                            {
                                                name: {
                                                    contains: query,
                                                    mode: "insensitive",
                                                },
                                            },
                                        ],
                                    },
                                },
                            },
                        },
                    ],

                },

                include: {

                    participants: {

                        include: {

                            user: {

                                select: {
                                    id: true,
                                    name: true,
                                    email: true,
                                    avatar: true,
                                },

                            },

                        },

                    },

                },

                take: 10,

            }),

            prisma.$queryRawUnsafe(
                `
SELECT
    u.id,
    u.email,
    u.name,
    u.avatar
FROM "User" u
WHERE
    (u.email ILIKE $1 OR u.name ILIKE $1)
    AND u.id <> $2
    AND NOT EXISTS (

        SELECT 1

        FROM "Participant" p1

        JOIN "Participant" p2
            ON p1."conversationId" = p2."conversationId"

        JOIN "Conversation" c
            ON c.id = p1."conversationId"

        WHERE
            c."isGroup" = false
            AND p1."userId" = $2
            AND p2."userId" = u.id

    )

LIMIT 10
`,
                `%${query}%`,
                currentUserId,
            ),

        ]);

    const chats =
        chatsRaw.map((conversation) => {

            const user =
                conversation.participants.find(
                    (participant) =>
                        participant.userId !== currentUserId
                )?.user;

            return {
                ...conversation,
                user,
            };

        });

    return {
        groups,
        chats,
        users,
    };

};

export { findByUserId, searchConversations };
