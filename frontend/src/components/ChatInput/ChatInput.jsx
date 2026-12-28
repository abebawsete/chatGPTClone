import React from "react";

import styles from "./ChatInput.module.css";
import { ArrowUp, Mic, Plus } from "lucide-react";
import { useState } from "react";

const ChatInput = ({ handleSubmit }) => {
  const [input, setInput] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    handleSubmit(input);
    setInput("");
  };
  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={submitHandler}>
        <div className={styles.icon}>
          <Plus size={20} />
        </div>
        <input
          type="text"
          className={styles.input}
          placeholder="Ask anything"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          //   disabled={isLoading}
        />
        {input?.trim() ? (
          <button
            type="submit"
            className={styles.submitBtn}
            // disabled={isLoading}
          >
            <ArrowUp size={20} />
          </button>
        ) : (
          <>
            <div className={styles.icon}>
              <Mic size={20} />
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default ChatInput;
