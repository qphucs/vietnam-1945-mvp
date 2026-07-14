import { API_BASE_URL } from "../config/apiConfig";

export async function getQuests() {
  const response = await fetch(`${API_BASE_URL}/quests`);

  if (!response.ok) {
    throw new Error("Không thể tải danh sách nhiệm vụ");
  }

  return response.json();
}

export async function getQuestsByEventId(eventId) {
  const response = await fetch(`${API_BASE_URL}/events/${eventId}/quests`);

  if (!response.ok) {
    throw new Error("Không thể tải nhiệm vụ theo sự kiện");
  }

  return response.json();
}

export async function getQuestById(id) {
  const response = await fetch(`${API_BASE_URL}/quests/${id}`);

  if (!response.ok) {
    throw new Error("Không thể tải chi tiết nhiệm vụ");
  }

  return response.json();
}
