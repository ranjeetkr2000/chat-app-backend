import { getAuthUser } from "../utils/auth.js";
import { UnauthorizedError } from "../utils/errors.js";

const withAuth = (req, res, next) => {
    const user = getAuthUser(req);

    if (!user) {
        return next(new UnauthorizedError("Unauthorized"));
    }

    req.user = user;

    next();
};

export default withAuth;