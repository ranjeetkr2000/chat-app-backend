import env from "#config/env";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: Number(env.SMTP_PORT),
    secure: false,

    auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
    },
});

export const sendVerificationEmail = async (
    email,
    verificationToken
) => {

    const verificationUrl =
        `${env.CLIENT_URL}/verify-email?token=${verificationToken}`;

    await transporter.sendMail({

        from: env.SMTP_FROM,

        to: email,

        subject: "Verify your email",

        html: `
            <h2>Welcome!</h2>

            <p>Please verify your email.</p>

            <a href="${verificationUrl}">
                Verify Email
            </a>
        `,

    });

};

export default transporter;