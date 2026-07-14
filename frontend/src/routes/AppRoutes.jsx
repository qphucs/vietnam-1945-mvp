import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import LoginPage from "../pages/LoginPage";
import HomePage from "../pages/HomePage";
import TimelinePage from "../pages/TimelinePage";
import EventDetailPage from "../pages/EventDetailPage";
import MapPage from "../pages/MapPage";
import QuestBoardPage from "../pages/QuestBoardPage";
import NpcChatPage from "../pages/NpcChatPage";
import ProgressPage from "../pages/ProgressPage";
import EndingPage from "../pages/EndingPage";
import SettingsPage from "../pages/SettingsPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />
        <Route path="/map/:eventId" element={<MapPage />} />
        <Route path="/quests/:eventId" element={<QuestBoardPage />} />
        <Route path="/quests" element={<QuestBoardPage />} />
        <Route path="/chat/:npcId" element={<NpcChatPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/ending" element={<EndingPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
