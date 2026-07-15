import { addSocket, removeSocket } from "./socketStore.js";

import { joinConversationRooms } from "./rooms.js";

const registerEvents = (io, socket) => {
  addSocket(socket.user.id, socket.id);

  joinConversationRooms(socket);

  socket.on("disconnect", () => {
    removeSocket(socket.user.id, socket.id);
  });
};

export default registerEvents;
