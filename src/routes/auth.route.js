import express from "express";
import { authController } from "../controllers/index.js";

import { validate } from "../middlewares/validate.middleware.js";
import {
    loginSchema,
    registerSchema,
    verifyEmailSchema,
    resendVerificationSchema,
} from "../schemas/auth.schema.js";

const router = express.Router();

router.post(
    "/login",
    validate(loginSchema),
    authController.login
);

router.post(
    "/register",
    validate(registerSchema),
    authController.register
);

router.post(
    "/logout",
    authController.logout
);

router.get(
    "/verify-email",
    validate(verifyEmailSchema, "query"),
    authController.verifyEmail
);

router.post(
    "/resend-verification-email",
    validate(resendVerificationSchema),
    authController.resendVerificationEmail
);

export default router;