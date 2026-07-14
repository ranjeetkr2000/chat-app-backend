import { getAuthUser } from "../utils/auth.js";
import userRepository from "../repositories/user.repository.js";
import { UnauthorizedError } from "../utils/errors.js";

const withAuth = async (req, res, next) => {
    try {
        const payload = getAuthUser(req);

        if (!payload) {
            throw new UnauthorizedError("Authentication required");
        }

        const user = await userRepository.findById(payload.id);

        if (!user) {
            throw new UnauthorizedError("User not found");
        }

        req.user = user;

        next();
    } catch (err) {
        next(err);
    }
};

export {
    withAuth as authenticate
};