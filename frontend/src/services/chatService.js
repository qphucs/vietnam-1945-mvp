import { API_BASE_URL } from "../config/apiConfig";

export async function sendChatMessage(npcId, message) {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      npcId: Number(npcId),
      message,
    }),
  });

  if (!response.ok) {
    throw new Error("Không thể gửi tin nhắn đến NPC");
  }

  return response.json();
}
