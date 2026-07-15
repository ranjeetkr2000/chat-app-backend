import { userService } from "../services/index.js";

const getMe = async (req, res) => {

    const result =
        await userService.getMe(req.user.id);

    res.json({
        success: true,
        message: "User fetched successfully",
        data: result,
    });

};

const updateMe = async (req, res) => {

    const result =
        await userService.updateMe(
            req.user.id,
            req.body
        );

    res.json({
        success: true,
        message: "Profile updated successfully",
        data: result,
    });

};

const deleteMe = async (req, res) => {

    await userService.deleteMe(req.user.id);

    res.clearCookie("token");

    res.json({
        success: true,
        message: "Account deleted successfully",
    });

};

const searchByEmail = async (req, res) => {

    const result =
        await userService.searchByEmail(
            req.query.email,
            req.user.id
        );

    res.json({
        success: true,
        message: "User found",
        data: result,
    });

};

const getById = async (req, res) => {

    const result =
        await userService.getById(req.params.id);

    res.json({
        success: true,
        message: "User fetched successfully",
        data: result,
    });

};

export {
    getMe,
    updateMe,
    deleteMe,
    searchByEmail,
    getById,
};