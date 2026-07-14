import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,

    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

const APP_URL = process.env.APP_URL;

export const sendVerificationEmail = async (
    email,
    verificationToken
) => {

    const verificationUrl =
        `${APP_URL}/verify-email?token=${verificationToken}`;

    await transporter.sendMail({

        from: process.env.SMTP_FROM,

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