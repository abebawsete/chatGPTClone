
-- Create database
CREATE DATABASE IF NOT EXISTS `chat-gpt-clone`;

-- Select database
USE `chat-gpt-clone`;
--//for remote abebawyk_chatGPTClone

-- Store individual chat sessions
CREATE TABLE IF NOT EXISTS chat_sessions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL DEFAULT 'New Chat',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- Store user and assistant messages
CREATE TABLE IF NOT EXISTS messages (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    conversation_id BIGINT UNSIGNED NOT NULL,
    role ENUM('user', 'assistant') NOT NULL,
    content TEXT NOT NULL,
    token_count INT UNSIGNED NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_messages_chat_sessions
        FOREIGN KEY (conversation_id)
        REFERENCES chat_sessions(id)
        ON DELETE CASCADE,

    INDEX idx_conversation_created (
        conversation_id,
        created_at,
        id
    )
);