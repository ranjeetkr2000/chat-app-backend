const onlineUsers = new Map();

const addUser = (userId, socketId) => {
  onlineUsers.set(userId, socketId);
};

const removeUser = (userId) => {
  onlineUsers.delete(userId);
};

const getSocketId = (userId) => {
  return onlineUsers.get(userId);
};

export { addUser, removeUser, getSocketId };
