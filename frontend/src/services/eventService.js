import { API_BASE_URL } from "../config/apiConfig";

export async function getEvents() {
  const response = await fetch(`${API_BASE_URL}/events`);

  if (!response.ok) {
    throw new Error("Không thể tải danh sách sự kiện");
  }

  return response.json();
}

export async function getEventById(id) {
  const response = await fetch(`${API_BASE_URL}/events/${id}`);

  if (!response.ok) {
    throw new Error("Không thể tải chi tiết sự kiện");
  }

  return response.json();
}
