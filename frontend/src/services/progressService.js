import { API_BASE_URL } from "../config/apiConfig";

export async function getProgress() {
  const response = await fetch(`${API_BASE_URL}/progress`);

  if (!response.ok) {
    throw new Error("Không thể tải tiến trình học tập");
  }

  return response.json();
}

export async function completeQuest({ questId, eventId, rewardPoint }) {
  const response = await fetch(`${API_BASE_URL}/progress/complete-quest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      questId: Number(questId),
      eventId: Number(eventId),
      rewardPoint: Number(rewardPoint),
    }),
  });

  if (!response.ok) {
    throw new Error("Không thể hoàn thành nhiệm vụ");
  }

  return response.json();
}
