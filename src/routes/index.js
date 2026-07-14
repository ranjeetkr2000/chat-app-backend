import express from "express";
import auth from "./auth.route.js";
// import user from "./user.route.js";
// import conversation from "./conversation.route.js";
// import message from "./message.route.js";

const router = express.Router();

router.use("/auth", auth);
// router.use("/users", user);
// router.use("/conversations", conversation);
// router.use("/messages", message);

export default router;