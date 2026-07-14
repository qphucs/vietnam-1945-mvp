import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getNpcById } from "../services/npcService";
import { sendChatMessage } from "../services/chatService";

function NpcChatPage() {
  const { npcId } = useParams();

  const [npc, setNpc] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(true);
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

    if (!input.trim() || !npc) return;

    const currentInput = input;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: currentInput,
    };

    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInput("");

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
    }
  }

  if (loading) {
    return (
      <main className="page paper-panel">
        <section className="stitch-card">
          <h1 className="stitch-title">Đang tải NPC...</h1>
        </section>
      </main>
    );
  }

  if (error || !npc) {
    return (
      <main className="page paper-panel">
        <section className="stitch-card">
          <h1 className="stitch-title">Không tìm thấy NPC</h1>
          <p>{error}</p>

          <Link className="stitch-btn" to="/timeline">
            Quay lại timeline
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page npc-chat-page paper-panel">
      <section className="chat-layout">
        <aside className="npc-profile stitch-card">
          <div className="npc-large-avatar">{npc.avatar}</div>

          <span className="stitch-label">NPC lịch sử</span>

          <h1 className="stitch-title">{npc.name}</h1>

          <p>{npc.role}</p>

          <div className="actions">
            <Link
              className="stitch-btn secondary"
              to={`/events/${npc.eventId}`}
            >
              Quay lại sự kiện
            </Link>
          </div>
        </aside>

        <section className="chat-panel stitch-card">
          <div className="chat-header">
            <span className="stitch-label">AI Chat Demo</span>
            <h2>Trò chuyện với {npc.name}</h2>
          </div>

          <div className="message-list">
            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.sender === "user"
                    ? "message-bubble user-message"
                    : "message-bubble npc-message"
                }
              >
                {message.text}
              </div>
            ))}
          </div>

          <form className="chat-input-row" onSubmit={handleSendMessage}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Nhập câu hỏi cho NPC..."
            />

            <button className="stitch-btn" type="submit">
              Gửi
            </button>
          </form>
        </section>
      </section>
    </main>
  );
}

export default NpcChatPage;
