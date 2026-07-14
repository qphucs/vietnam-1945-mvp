# Technical Summary - Vietnam 1945 MVP

## 1. Tổng quan kỹ thuật

Dự án **Vietnam 1945: Path to Independence** được xây dựng theo mô hình frontend và backend tách riêng.

Frontend chịu trách nhiệm hiển thị giao diện web/game, xử lý điều hướng giữa các màn hình và gọi API backend.

Backend chịu trách nhiệm cung cấp dữ liệu demo cho sự kiện lịch sử, NPC, nhiệm vụ, chat và tiến trình học tập.

---

## 2. Kiến trúc tổng thể

```txt
User
 ↓
React Frontend
 ↓ fetch API
Spring Boot Backend
 ↓
In-memory demo data
```
