import db from "../../db/db.config.js";
import { generateAIResponse } from "./gemini.service.js";
import { countTokens } from "../utils/token-counter.js";

export const createChatResponse = async (question, conversationId) => {
  let currentConversationId = conversationId;

  // Find or create a conversation
  if (!currentConversationId) {
    const [sessions] = await db.execute(
      `SELECT id FROM chat_sessions
       ORDER BY updated_at DESC
       LIMIT 1`,
    );

    if (sessions.length > 0) {
      currentConversationId = sessions[0].id;
    } else {
      const [result] = await db.execute(
        `INSERT INTO chat_sessions (title) VALUES (?)`,
        [question.slice(0, 60)],
      );

      currentConversationId = result.insertId;
    }
  }
  // Verify conversation exists
  const [session] = await db.execute(
    "SELECT id FROM chat_sessions WHERE id = ?",
    [currentConversationId],
  );

  if (!session.length) {
    const error = new Error("Conversation not found");
    error.status = 404;
    throw error;
  }

  // Get previous conversation history
  const [previousMessages] = await db.execute(
    `SELECT role, content
     FROM messages
     WHERE conversation_id = ?
     ORDER BY created_at DESC, id DESC
     LIMIT 20`,
    [currentConversationId],
  );

  const history = previousMessages.reverse();

  // Count user question tokens
  const userTokenCount = countTokens(question);

  // Save user question and token count
  const [userResult] = await db.execute(
    `INSERT INTO messages
     (conversation_id, role, content, token_count)
     VALUES (?, 'user', ?, ?)`,
    [currentConversationId, question, userTokenCount],
  );

  history.push({
    role: "user",
    content: question,
  });

  // Generate AI response
  const answer = await generateAIResponse(history);

  // Count assistant answer tokens
  const assistantTokenCount = countTokens(answer);

  // Save assistant response and token count
  const [assistantResult] = await db.execute(
    `INSERT INTO messages
     (conversation_id, role, content, token_count)
     VALUES (?, 'assistant', ?, ?)`,
    [currentConversationId, answer, assistantTokenCount],
  );

  // Update conversation timestamp
  await db.execute(
    `UPDATE chat_sessions
     SET updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [currentConversationId],
  );

  return {
    conversationId: currentConversationId,
    userConversation: {
      id: userResult.insertId,
      content: question,
      role: "user",
      token_count: userTokenCount,
    },
    assistantConversation: {
      id: assistantResult.insertId,
      content: answer,
      role: "assistant",
      token_count: assistantTokenCount,
    },
  };
};