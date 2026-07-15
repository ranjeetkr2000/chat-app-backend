const userSockets = new Map();

const addSocket = (userId, socketId) => {
  let sockets = userSockets.get(userId);

  if (!sockets) {
    sockets = new Set();

    userSockets.set(userId, sockets);
  }

  sockets.add(socketId);
};

const removeSocket = (userId, socketId) => {
  const sockets = userSockets.get(userId);

  if (!sockets) return;

  sockets.delete(socketId);

  if (!sockets.size) {
    userSockets.delete(userId);
  }
};

const getSockets = (userId) => {
  return [...(userSockets.get(userId) ?? [])];
};

export { addSocket, removeSocket, getSockets };
