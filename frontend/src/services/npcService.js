import { API_BASE_URL } from "../config/apiConfig";

export async function getNpcsByEventId(eventId) {
  const response = await fetch(`${API_BASE_URL}/events/${eventId}/npcs`);

  if (!response.ok) {
    throw new Error("Không thể tải danh sách NPC");
  }

  return response.json();
}

export async function getNpcById(id) {
  const response = await fetch(`${API_BASE_URL}/npcs/${id}`);

  if (!response.ok) {
    throw new Error("Không thể tải thông tin NPC");
  }

  return response.json();
}
