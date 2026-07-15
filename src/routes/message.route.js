import express from "express";

import {
    messageController,
} from "#controllers";

import {
    authMiddleware,
    asyncMiddleware,
    validateMiddleware,
} from "#middlewares";

import {
    postMessageSchema,
    getMessagesLatestSchema,
    getMessagesCursorSchema,
    conversationIdSchema,
} from "#schemas/message.schema";

const router = express.Router();

router.use(authMiddleware.authenticate);

router.post(
    "/",
    validateMiddleware.validate(postMessageSchema),
    asyncMiddleware.asyncHandler(
        messageController.postMessage
    )
);

router.get(
    "/",
    validateMiddleware.validate(
        getMessagesLatestSchema,
        "query"
    ),
    asyncMiddleware.asyncHandler(
        messageController.getMessagesLatest
    )
);

router.get(
    "/before/:messageId",
    validateMiddleware.validate(
        getMessagesCursorSchema,
        "params"
    ),
    validateMiddleware.validate(
        conversationIdSchema,
        "query"
    ),
    asyncMiddleware.asyncHandler(
        messageController.getMessagesBefore
    )
);

router.get(
    "/after/:messageId",
    validateMiddleware.validate(
        getMessagesCursorSchema,
        "params"
    ),
    validateMiddleware.validate(
        conversationIdSchema,
        "query"
    ),
    asyncMiddleware.asyncHandler(
        messageController.getMessagesAfter
    )
);

export default router;