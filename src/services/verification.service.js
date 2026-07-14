import {
    generateVerificationToken,
} from "../utils/auth.js";

import verificationTokenRepository from "../repositories/verificationToken.repository.js";

import { sendVerificationEmail } from "../utils/mail.js";

const initiateVerification = async (user) => {

    const {
        hashedToken,
        verifyToken,
        verifyTokenExpiresAt,
    } = generateVerificationToken();

    await verificationTokenRepository.create({
        token: hashedToken,
        userId: user.id,
        expiresAt: verifyTokenExpiresAt,
        type: "EMAIL_VERIFICATION",
    });

    await sendVerificationEmail(
        user.email,
        verifyToken
    );
};

export default {
    initiateVerification,
};