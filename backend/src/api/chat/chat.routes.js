import express from "express";

import {
  createConversationController,
  getConversationController,
  getChatSessionsController,
  createChatSessionController,
  renameChatSessionController,
  deleteChatSessionController,
} from "./controller/chat.controller.js";

const chatRouter = express.Router();

// Messages
chatRouter.post("/conversation", createConversationController);
chatRouter.get("/conversation", getConversationController);

// Chat session management
chatRouter.get("/conversations", getChatSessionsController);
chatRouter.post("/conversations", createChatSessionController);
chatRouter.patch("/conversations/:id", renameChatSessionController);
chatRouter.delete("/conversations/:id", deleteChatSessionController);

export default chatRouter;
