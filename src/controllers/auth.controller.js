import { COOKIE_OPTIONS } from "../config/cookie.js";
import authService from "../services/auth.service.js";

const login = async (req, res, next) => {
    try {
        const { user, token } = await authService.login(req.body);

        res.cookie("token", token, COOKIE_OPTIONS);

        res.status(200).json({
            success: true,
            message: "Logged in successfully",
            data: user,
        });
    } catch (err) {
        next(err);
    }
};

const register = async (req, res, next) => {
    try {
        const result = await authService.register(req.body);

        res.status(201).json({
            success: true,
            message: "Account created successfully",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

const logout = async (req, res) => {
    res.clearCookie("token");

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
};

const verifyEmail = async (req, res, next) => {
    try {
        const { user, token } =
            await authService.verifyEmail(req.query.token);

        res.cookie("token", token, COOKIE_OPTIONS);

        res.status(200).json({
            success: true,
            message: "Email verified successfully!",
            data: user,
        });
    } catch (err) {
        next(err);
    }
};

const resendVerificationEmail = async (req, res, next) => {
    try {
        await authService.resendVerificationEmail(req.body.token);

        res.status(200).json({
            success: true,
            message: "Verification email sent successfully.",
        });
    } catch (err) {
        next(err);
    }
};

export default {
    login,
    register,
    logout,
    verifyEmail,
    resendVerificationEmail,
};