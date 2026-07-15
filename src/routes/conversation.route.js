import express from "express";

import { conversationController } from "#controllers";
import { authMiddleware, asyncMiddleware, validateMiddleware } from "#middlewares";
import { conversationSearchSchema } from "#schemas/conversation.schema";

const router = express.Router();

router.use(authMiddleware.authenticate);

router.get(
  "/",
  asyncMiddleware.asyncHandler(conversationController.getConversations),
);

router.get(
    "/search",
    validateMiddleware.validate(
        conversationSearchSchema,
        "query"
    ),
    asyncMiddleware.asyncHandler(
        conversationController.searchConversations
    )
);

export default router;
