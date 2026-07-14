
export const USER_SAFE_SELECT = {
    id: true,
    name: true,
    email: true,
    avatar: true,
    statusMessage: true,
    isOnline: true,
    lastSeen: true,
    emailVerified: true,
    createdAt: true,
    updatedAt: true,
};

export const USER_WITH_PASSWORD_SELECT = {
    ...USER_SAFE_SELECT,
    password: true,
};