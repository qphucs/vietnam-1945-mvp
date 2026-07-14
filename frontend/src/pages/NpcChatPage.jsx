import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { historicalEvents, npcs } from "../data/mockData";

function NpcChatPage() {
  const { npcId } = useParams();
  const currentNpcId = Number(npcId);

  const npc = npcs.find((item) => item.id === currentNpcId);
  const event = npc
    ? historicalEvents.find((item) => item.id === npc.eventId)
    : null;

  const [messages, setMessages] = useState([
    {
      sender: "npc",
      content:
        "Chào em. Hãy hỏi ta về bối cảnh, nhân vật hoặc ý nghĩa của sự kiện lịch sử này.",
    },
  ]);

  const [input, setInput] = useState("");

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      content: input,
    };

    const npcReply = {
      sender: "npc",
      content:
        "Đây là câu trả lời mẫu của MVP. Sau này phần này sẽ được kết nối Gemini API để NPC phản hồi thông minh hơn theo đúng dữ liệu lịch sử.",
    };

    setMessages((prev) => [...prev, userMessage, npcReply]);
    setInput("");
  };

  const handleSuggestion = (text) => {
    setInput(text);
  };

  if (!npc) {
    return (
      <main className="page paper-panel">
        <section className="stitch-card">
          <span className="stitch-label">Lỗi NPC</span>
          <h1 className="stitch-title">Không tìm thấy NPC</h1>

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
    <main className="page chat-page paper-panel">
      <section className="chat-layout">
        <aside className="chat-profile stitch-card">
          <span className="stitch-label">NPC lịch sử</span>

          <div className="chat-avatar pixel-border">{npc.avatar}</div>

          <h1 className="stitch-title">{npc.name}</h1>

          <p>
            <strong>Vai trò:</strong> {npc.role}
          </p>

          {event && (
            <p>
              <strong>Sự kiện:</strong> {event.title}
            </p>
          )}

          <p>{npc.description}</p>

          <div className="actions vertical-actions">
            {event && (
              <Link className="stitch-btn secondary" to={`/map/${event.id}`}>
                Quay lại bản đồ
              </Link>
            )}

            <Link className="stitch-btn secondary" to="/timeline">
              Timeline
            </Link>
          </div>
        </aside>

        <div className="chat-main stitch-card">
          <div className="chat-header">
            <div>
              <span className="stitch-label">AI Chat Demo</span>
              <h2 className="stitch-title">Trò chuyện cùng {npc.name}</h2>
            </div>

            {event && (
              <Link className="stitch-btn" to={`/quests/${event.id}`}>
                Nhiệm vụ
              </Link>
            )}
          </div>

          <div className="suggestion-row">
            <button
              type="button"
              onClick={() => handleSuggestion("Sự kiện này có ý nghĩa gì?")}
            >
              Sự kiện này có ý nghĩa gì?
            </button>

            <button
              type="button"
              onClick={() => handleSuggestion("Ai là nhân vật quan trọng?")}
            >
              Ai là nhân vật quan trọng?
            </button>

            <button
              type="button"
              onClick={() => handleSuggestion("Em cần hoàn thành nhiệm vụ gì?")}
            >
              Em cần làm gì?
            </button>
          </div>

          <div className="chat-box">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`message-bubble ${
                  message.sender === "npc" ? "npc-message" : "user-message"
                }`}
              >
                <strong>{message.sender === "npc" ? npc.name : "Bạn"}</strong>
                <p>{message.content}</p>
              </div>
            ))}
          </div>

          <div className="chat-input-row">
            <input
              type="text"
              placeholder="Nhập câu hỏi về sự kiện lịch sử..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage();
                }
              }}
            />

            <button className="stitch-btn" onClick={handleSendMessage}>
              Gửi
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default NpcChatPage;
