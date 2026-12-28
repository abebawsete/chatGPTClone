// import React from "react";

// import styles from "./ChatMessage.module.css";

// import { User, Bot } from "lucide-react";

// import Markdown from "react-markdown";

// const ChatMessage = ({ role, content }) => {
//   return (
//     <div className={`${styles.message} ${styles[role]}`}>
//       <div className={`${styles.avatar} ${styles[role]}`}>
//         {role === "user" ? (
//           <User size={20} color="white" />
//         ) : (
//           <Bot size={20} color="white" />
//         )}
//       </div>

//       <div className={styles.content}>
//         {role === "user" ? (
//           content
//         ) : (
//           <div>
//             <Markdown>{content}</Markdown>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ChatMessage;

import React, { useState } from "react";
import styles from "./ChatMessage.module.css";
import { User, Bot, Copy, Check } from "lucide-react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const CodeBlock = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy code:", error);
    }
  };

  return (
    <div className={styles.codeBlock}>
      <div className={styles.codeHeader}>
        <span>{language || "code"}</span>
        <button onClick={handleCopy} className={styles.copyButton}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "Copied!" : "Copy code"}
        </button>
      </div>

      <SyntaxHighlighter
        language={language || "text"}
        style={oneDark}
        PreTag="div"
        customStyle={{ margin: 0, borderRadius: 0 }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

const ChatMessage = ({ role, content }) => {
  return (
    <div className={`${styles.message} ${styles[role]}`}>
      <div className={`${styles.avatar} ${styles[role]}`}>
        {role === "user" ? (
          <User size={20} color="white" />
        ) : (
          <Bot size={20} color="white" />
        )}
      </div>

      <div className={styles.content}>
        {role === "user" ? (
          content
        ) : (
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
              pre({ children }) {
                return <>{children}</>;
              },
              code({ className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || "");
                const code = String(children).replace(/\n$/, "");
                const isBlock =
                  Boolean(match) || String(children).includes("\n");

                if (!isBlock) {
                  return (
                    <code className={styles.inlineCode} {...props}>
                      {children}
                    </code>
                  );
                }

                return <CodeBlock language={match?.[1]} code={code} />;
              },
            }}
          >
            {content || ""}
          </Markdown>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;

