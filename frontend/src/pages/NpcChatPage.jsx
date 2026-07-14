import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getNpcById } from "../services/npcService";
import { sendChatMessage } from "../services/chatService";
import "../styles/chat.css";

function NpcChatPage() {
  const { npcId } = useParams();

  const [npc, setNpc] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchNpc() {
      try {
        const data = await getNpcById(npcId);

        setNpc(data);
        setMessages([
          {
            id: 1,
            sender: "npc",
            text: data.introduction,
          },
        ]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchNpc();
  }, [npcId]);

  async function handleSendMessage(event) {
    event.preventDefault();

    if (!input.trim() || !npc || sending) return;

    const currentInput = input;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: currentInput,
    };

    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInput("");
    setSending(true);

    try {
      const data = await sendChatMessage(npc.id, currentInput);

      const npcReply = {
        id: Date.now() + 1,
        sender: "npc",
        text: data.reply,
      };

      setMessages((prevMessages) => [...prevMessages, npcReply]);
    } catch (err) {
      const errorReply = {
        id: Date.now() + 1,
        sender: "npc",
        text: "Hiện tại NPC chưa thể phản hồi. Hãy kiểm tra backend có đang chạy không.",
      };

      setMessages((prevMessages) => [...prevMessages, errorReply]);
    } finally {
      setSending(false);
    }
  }

  function handleQuickQuestion(question) {
    setInput(question);
  }

  if (loading) {
    return (
      <main className="page npc-chat-page paper-panel">
        <section className="stitch-card">
          <h1 className="stitch-title">Đang tải NPC...</h1>
        </section>
      </main>
    );
  }

  if (error || !npc) {
    return (
      <main className="page npc-chat-page paper-panel">
        <section className="stitch-card">
          <span className="stitch-label">Lỗi dữ liệu</span>
          <h1 className="stitch-title">Không tìm thấy NPC</h1>
          <p>{error}</p>

          <div className="actions">
            <Link className="stitch-btn" to="/timeline">
              Quay lại timeline
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page npc-chat-page paper-panel">
      <section className="npc-chat-layout">
        <aside className="npc-chat-profile stitch-card">
          <span className="stitch-label">Historical NPC</span>

          <div className="npc-portrait-frame pixel-border">
            <div className="npc-portrait-avatar">{npc.avatar}</div>
          </div>

          <h1 className="npc-chat-name">{npc.name}</h1>

          <p className="npc-chat-role">{npc.role}</p>

          <div className="npc-info-box pixel-border">
            <strong>Vai trò trong hành trình</strong>
            <p>
              NPC cung cấp bối cảnh lịch sử, gợi ý nhiệm vụ và giúp người học
              hiểu sâu hơn về sự kiện.
            </p>
          </div>

          <div className="npc-profile-actions">
            <Link
              className="stitch-btn secondary"
              to={`/events/${npc.eventId}`}
            >
              Quay lại sự kiện
            </Link>

            <Link
              className="stitch-btn secondary"
              to={`/quests/${npc.eventId}`}
            >
              Mở nhiệm vụ
            </Link>
          </div>
        </aside>

        <section className="npc-dialogue-panel stitch-card">
          <div className="dialogue-header">
            <div>
              <span className="stitch-label">AI Chat Demo</span>
              <h2>Trò chuyện với {npc.name}</h2>
            </div>

            <div className="dialogue-status pixel-border">
              Backend Connected
            </div>
          </div>

          <div className="quick-question-row">
            <button
              type="button"
              onClick={() =>
                handleQuickQuestion("Vì sao sự kiện này quan trọng?")
              }
            >
              Vì sao sự kiện này quan trọng?
            </button>

            <button
              type="button"
              onClick={() => handleQuickQuestion("Người dân lúc đó đã làm gì?")}
            >
              Người dân lúc đó đã làm gì?
            </button>

            <button
              type="button"
              onClick={() =>
                handleQuickQuestion("Bài học lịch sử rút ra là gì?")
              }
            >
              Bài học lịch sử là gì?
            </button>
          </div>

          <div className="dialogue-screen pixel-border">
            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.sender === "user"
                    ? "dialogue-message user-dialogue"
                    : "dialogue-message npc-dialogue"
                }
              >
                <div className="dialogue-speaker">
                  {message.sender === "user" ? "Người học" : npc.name}
                </div>

                <p>{message.text}</p>
              </div>
            ))}

            {sending && (
              <div className="dialogue-message npc-dialogue typing-message">
                <div className="dialogue-speaker">{npc.name}</div>
                <p>Đang suy nghĩ...</p>
              </div>
            )}
          </div>

          <form className="dialogue-input-row" onSubmit={handleSendMessage}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Nhập câu hỏi cho NPC lịch sử..."
            />

            <button className="stitch-btn" type="submit" disabled={sending}>
              {sending ? "Đang gửi..." : "Gửi"}
            </button>
          </form>
        </section>
      </section>
    </main>
  );
}

export default NpcChatPage;
