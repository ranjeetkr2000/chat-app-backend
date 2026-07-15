import cookie from "cookie";

import {
    verifyToken,
} from "#utils/auth";

const authenticateSocket = (
    socket,
    next,
) => {

    try {

        const cookies =
            cookie.parse(
                socket.handshake.headers.cookie ??
                    ""
            );

        const token =
            cookies.token;

        if (!token)
            return next(
                new Error(
                    "Unauthorized"
                )
            );

        const payload =
            verifyToken(token);

        socket.user = payload;

        next();

    } catch {

        next(
            new Error(
                "Unauthorized"
            )
        );

    }

};

export default authenticateSocket;