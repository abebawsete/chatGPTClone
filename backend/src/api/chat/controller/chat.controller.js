import db from "../../../../db/db.config.js";
import { createChatResponse } from "../../../services/chat.service.js";

// POST: Send a question
export const createConversationController = async (req, res, next) => {
  try {
    const { question, conversationId } = req.body;

    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      });
    }

    const result = await createChatResponse(
      question.trim(),
      conversationId || null,
    );

    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// GET: Retrieve messages
export const getConversationController = async (req, res, next) => {
  try {
    let { conversationId } = req.query;

    if (!conversationId) {
      const [sessions] = await db.execute(
        `SELECT id FROM chat_sessions
         ORDER BY updated_at DESC
         LIMIT 1`,
      );

      if (!sessions.length) {
        return res.json({
          success: true,
          data: [],
        });
      }

      conversationId = sessions[0].id;
    }

    const [messages] = await db.execute(
      `SELECT
        id,
        content,
        role,
        created_at
       FROM messages
       WHERE conversation_id = ?
       ORDER BY created_at ASC, id ASC`,
      [conversationId],
    );

    res.json({
      success: true,
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};

// GET: List all chat sessions
export const getChatSessionsController = async (req, res, next) => {
  try {
    const [sessions] = await db.execute(
      `SELECT id, title, created_at, updated_at
       FROM chat_sessions
       ORDER BY updated_at DESC`,
    );

    res.json({
      success: true,
      data: sessions,
    });
  } catch (error) {
    next(error);
  }
};

// POST: Create a new chat
export const createChatSessionController = async (req, res, next) => {
  try {
    const [result] = await db.execute(
      `INSERT INTO chat_sessions (title)
       VALUES ('New Chat')`,
    );

    res.status(201).json({
      success: true,
      data: {
        id: result.insertId,
        title: "New Chat",
      },
    });
  } catch (error) {
    next(error);
  }
};

// PATCH: Rename a chat
export const renameChatSessionController = async (req, res, next) => {
  try {
    const { title } = req.body;
    const { id } = req.params;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    const [result] = await db.execute(
      `UPDATE chat_sessions
       SET title = ?
       WHERE id = ?`,
      [title.trim(), id],
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    res.json({
      success: true,
      message: "Conversation renamed successfully",
    });
  } catch (error) {
    next(error);
  }
};

// DELETE: Delete a chat
export const deleteChatSessionController = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [result] = await db.execute(
      "DELETE FROM chat_sessions WHERE id = ?",
      [id],
    );

    if (!result.affectedRows) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    res.json({
      success: true,
      message: "Conversation deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
