import authenticateSocket from "./auth.js";

import registerEvents from "./events.js";

const registerSocket = (io) => {

    io.use(authenticateSocket);

    io.on("connection", (socket) => {

        registerEvents(io, socket);

    });

};

export default registerSocket;