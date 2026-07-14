import prisma from "../config/prisma.js";

const create = (data) => {

    return prisma.verificationToken.create({
        data,
    });

};

const findByToken = (token) => {

    return prisma.verificationToken.findUnique({

        where: {
            token,
        },

        include: {
            user: true,
        },

    });

};

const findValidToken = (token) => {

    return prisma.verificationToken.findFirst({

        where: {

            token,

            type: "EMAIL_VERIFICATION",

            expiresAt: {
                gt: new Date(),
            },

        },

        include: {
            user: true,
        },

    });

};

const deleteById = (id) => {

    return prisma.verificationToken.delete({

        where: {
            id,
        },

    });

};

const deleteByUserId = (userId) => {

    return prisma.verificationToken.deleteMany({

        where: {
            userId,
        },

    });

};

const verifyUser = (verification) => {

    return prisma.$transaction([

        prisma.user.update({

            where: {
                id: verification.userId,
            },

            data: {
                emailVerified: true,
            },

        }),

        prisma.verificationToken.delete({

            where: {
                id: verification.id,
            },

        }),

    ]);

};

export default {

    create,

    findByToken,

    findValidToken,

    deleteById,

    deleteByUserId,

    verifyUser,

};