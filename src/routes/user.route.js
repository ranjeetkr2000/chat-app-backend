import express from "express";

import {
    userController,
} from "../controllers/index.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { asyncHandler } from "../middlewares/async.middleware.js";

import {
    updateMeSchema,
    searchUserSchema,
    getUserSchema
} from "../schemas/user.schema.js";

const router = express.Router();

router.use(authenticate);

router.get(
    "/me",
    asyncHandler(userController.getMe)
);

router.patch(
    "/me",
    validate(updateMeSchema),
    asyncHandler(userController.updateMe)
);

router.delete(
    "/me",
    asyncHandler(userController.deleteMe)
);

router.get(
    "/search",
    validate(searchUserSchema, "query"),
    asyncHandler(userController.searchByEmail)
);

router.get(
    "/:id",
    asyncHandler(userController.getById)
);

export default router;