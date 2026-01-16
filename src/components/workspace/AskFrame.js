import { useEffect, useRef, useState } from "react";
import {
  createChatSession,
  getChatSessions,
  getChatHistory,
  askQuestion,
  updateChatSession,
} from "../../services/askService";

const AskFrame = () => {
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasUserSpoken, setHasUserSpoken] = useState(false);

  // 👇 NEW: mobile sidebar toggle
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    loadSessions();
  }, []);

  useEffect(() => {
    if (loading) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const loadSessions = async () => {
    try {
      const res = await getChatSessions();
      setSessions(res.sessions || []);
    } catch {
      console.error("Failed to load sessions");
    }
  };

  const generateTitleFromInput = (text) => {
    const cleaned = text
      .replace(/^(how|why|what|does|do|is|are)\s+/i, "")
      .replace(/[?.!]/g, "");

    return cleaned
      .split(" ")
      .slice(0, 5)
      .join(" ")
      .trim();
  };

  const handleNewChat = async () => {
    try {
      const res = await createChatSession();
      const sessionId = res.session_id;

      setActiveSession(sessionId);
      setHasUserSpoken(false);
      setSidebarOpen(false); // 👈 close sidebar on mobile

      setMessages([
        {
          role: "assistant",
          content:
            "This is a new conversation. Ask a question based on your uploaded documents, and I’ll help you explore them.",
          isPlaceholder: true,
        },
      ]);

      await loadSessions();
    } catch {
      console.error("Failed to create new chat");
    }
  };

  const handleSelectSession = async (sessionId) => {
    setActiveSession(sessionId);
    setHasUserSpoken(true);
    setSidebarOpen(false); // 👈 close sidebar on mobile

    try {
      const res = await getChatHistory(sessionId);
      setMessages(res.messages || []);
    } catch {
      console.error("Failed to load chat history");
    }
  };

  const handleSend = async () => {
    if (!input.trim() || loading || !activeSession) return;

    const userText = input.trim();

    setMessages((prev) => prev.filter((m) => !m.isPlaceholder));
    setMessages((prev) => [...prev, { role: "user", content: userText }]);

    setInput("");
    setLoading(true);

    try {
      const res = await askQuestion({
        query: userText,
        session_id: activeSession,
      });

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: res.answer },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }

    if (!hasUserSpoken) {
      const title = generateTitleFromInput(userText);
      try {
        await updateChatSession(activeSession, title);
        await loadSessions();
        setHasUserSpoken(true);
      } catch {
        console.warn("Title update failed");
      }
    }
  };

  return (
    <div className="ask-frame">
      {/* 👇 Mobile sandwich button */}
      <button
        className="ask-menu-btn"
        onClick={() => setSidebarOpen((prev) => !prev)}
      >
        ☰
      </button>

      <aside className={`ask-sidebar ${sidebarOpen ? "open" : ""}`}>
        <button className="new-chat-btn" onClick={handleNewChat}>
          + New Chat
        </button>

        <div className="session-list">
          {sessions.map((s) => (
            <div
              key={s.session_id}
              className={`session-item ${
                activeSession === s.session_id ? "active" : ""
              }`}
              onClick={() => handleSelectSession(s.session_id)}
            >
              {s.title || "Untitled Chat"}
            </div>
          ))}
        </div>
      </aside>

      <div className="ask-chat">
        {!activeSession && messages.length === 0 && !loading ? (
          <div className="ask-empty-state">
            <img
              src="Ask.png"
              alt="Start a new chat"
              className="ask-sticker"
            />
          </div>
        ) : (
          <>
            <div className="chat-messages">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`chat-message ${
                    msg.role === "user" ? "user" : "ai"
                  }`}
                >
                  <div
                    className={`bubble ${
                      msg.isPlaceholder ? "placeholder" : ""
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="chat-message ai">
                  <div className="bubble">Thinking…</div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            <div className="chat-input">
              <input
                type="text"
                placeholder="Ask a question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button onClick={handleSend} disabled={loading}>
                Send
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AskFrame;