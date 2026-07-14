import bcrypt from "bcrypt";

import userRepository from "../repositories/user.repository.js";
import verificationTokenRepository from "../repositories/verificationToken.repository.js";

import verificationService from "./verification.service.js";

import { signToken, hashToken } from "../utils/auth.js";

import {
    ValidationError,
    ConflictError,
    UnauthorizedError,
} from "../utils/errors.js";

import { EMAIL_REGEX } from "../constants/regex.js";

const login = async ({ email, password }) => {

    const user = await userRepository.findByEmail(email);

    if (!user) {
        throw new UnauthorizedError(
            "Invalid email or password"
        );
    }

    if (!user.emailVerified) {
        await verificationService.initiateVerification(user);

        throw new UnauthorizedError(
            "Email not verified. Verification email sent."
        );
    }

    const valid = await bcrypt.compare(
        password,
        user.password
    );

    if (!valid) {
        throw new UnauthorizedError(
            "Invalid email or password"
        );
    }

    await userRepository.updateOnlineStatus(user.id);

    const { password: _, ...safeUser } = user;

    return {
        user: safeUser,
        token: signToken({
            id: safeUser.id,
            email: safeUser.email,
        }),
    };
};

const register = async ({ name, email, password }) => {

    const existing =
        await userRepository.findByEmail(email);

    if (existing) {
        throw new ConflictError(
            "An account with this email already exists."
        );
    }

    const hashedPassword =
        await bcrypt.hash(password, 10);

    const user = await userRepository.create({
        name,
        email,
        password: hashedPassword,
    });

    await verificationService.initiateVerification(
        user
    );

    return {
        user,
    };
};

const verifyEmail = async (token) => {

    const hashed = hashToken(token);

    const verification =
        await verificationTokenRepository.findValidToken(
            hashed
        );

    if (!verification) {
        throw new ValidationError(
            "Invalid or expired verification token."
        );
    }

    if (verification.user.emailVerified) {
        throw new ConflictError(
            "Email already verified."
        );
    }

    await verificationTokenRepository.verifyUser(
        verification
    );

    return {
        user: {
            id: verification.user.id,
            name: verification.user.name,
            email: verification.user.email,
            emailVerified: true,
        },
        token: signToken({
            id: verification.user.id,
            email: verification.user.email,
        }),
    };
};

const resendVerificationEmail = async (token) => {

    const hashed = hashToken(token);

    const verification =
        await verificationTokenRepository.findByToken(
            hashed
        );

    if (!verification) {
        throw new ValidationError(
            "Invalid verification token."
        );
    }

    await verificationService.initiateVerification(
        verification.user
    );
};

export default {
    login,
    register,
    verifyEmail,
    resendVerificationEmail,
};