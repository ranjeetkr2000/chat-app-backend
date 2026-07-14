import prisma from "../config/prisma.js";
import {
    USER_SAFE_SELECT,
    USER_WITH_PASSWORD_SELECT,
} from "../constants/prisma-selects.js";

const findById = (id) => {
    return prisma.user.findUnique({
        where: { id },
        select: USER_SAFE_SELECT,
    });
};

const findByEmail = (email) => {
    return prisma.user.findUnique({
        where: {
            email: email.toLowerCase(),
        },
        select: USER_WITH_PASSWORD_SELECT,
    });
};

const create = ({ name, email, password }) => {
    return prisma.user.create({
        data: {
            name,
            email: email.toLowerCase(),
            password,
        },
        select: USER_SAFE_SELECT,
    });
};

const update = (id, data) => {
    return prisma.user.update({
        where: { id },
        data,
        select: USER_SAFE_SELECT,
    });
};

const deleteById = (id) => {
    return prisma.user.delete({
        where: { id },
    });
};

const updateOnlineStatus = (
    id,
    isOnline = true
) => {

    return prisma.user.update({

        where: { id },

        data: {
            isOnline,
            ...(isOnline === false && {
                lastSeen: new Date(),
            }),
        },

        select: USER_SAFE_SELECT,
    });

};

const searchByEmail = (
    email,
    currentUserId
) => {

    return prisma.user.findUnique({

        where: {
            email: email.toLowerCase(),
            NOT: {
                id: currentUserId,
            },
        },

        select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
            statusMessage: true,
            isOnline: true,
            lastSeen: true,
        },

    });

};

const updatePassword = (
    id,
    hashedPassword
) => {

    return prisma.user.update({

        where: { id },

        data: {
            password: hashedPassword,
        },

    });

};

const verifyEmail = (id) => {

    return prisma.user.update({

        where: { id },

        data: {
            emailVerified: true,
        },

        select: USER_SAFE_SELECT,

    });

};

export default {

    findById,

    findByEmail,

    create,

    update,

    deleteById,

    updateOnlineStatus,

    searchByEmail,

    updatePassword,

    verifyEmail,

};