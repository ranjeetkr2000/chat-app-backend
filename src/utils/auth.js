import jwt from "jsonwebtoken";
import crypto from "crypto";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = "7d";

export const signToken = (payload) => {

    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET is missing");
    }

    return jwt.sign(
        payload,
        JWT_SECRET,
        {
            expiresIn: JWT_EXPIRES_IN,
        }
    );
};

export const verifyToken = (token) => {

    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET is missing");
    }

    return jwt.verify(token, JWT_SECRET);
};

export const getAuthUser = (req) => {

    try {

        const token = req.cookies.token;

        if (!token) {
            return null;
        }

        return verifyToken(token);

    } catch {

        return null;

    }

};

export const hashToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

export const generateVerificationToken = () => {

    const token =
        crypto.randomBytes(32).toString("hex");

    return {
        hashedToken: hashToken(token),
        verifyToken: token,
        verifyTokenExpiresAt: new Date(
            Date.now() + 1000 * 60 * 60
        ),
    };
};