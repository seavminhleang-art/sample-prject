import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/layout/AppShell.jsx'
import Dashboard from './components/dashboard/Dashboard.jsx'
import ReportWizard from './components/report/ReportWizard.jsx'
import Browse from './components/browse/Browse.jsx'
import ItemDetail from './components/detail/ItemDetail.jsx'
import SmartMatches from './components/matches/SmartMatches.jsx'
import Notifications from './components/notifications/Notifications.jsx'
import Moderation from './components/moderation/Moderation.jsx'
import HandoverManagement from './components/moderation/HandoverManagement.jsx'
import Admin from './components/admin/Admin.jsx'
import Profile from './components/profile/Profile.jsx'
import ComingSoon from './components/common/ComingSoon.jsx'
import ForumHome from './components/forum/ForumHome.jsx'
import AskQuestion from './components/forum/AskQuestion.jsx'
import QuestionDetail from './components/forum/QuestionDetail.jsx'
import Login from './components/auth/Login.jsx'
import Register from './components/auth/Register.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<AppShell />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/forum" element={<ForumHome />} />
        <Route path="/forum/ask" element={<AskQuestion />} />
        <Route path="/forum/question/:id" element={<QuestionDetail />} />
        <Route path="/report" element={<ReportWizard />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/item/:id" element={<ItemDetail />} />
        <Route path="/matches" element={<SmartMatches />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/moderation" element={<Moderation />} />
        <Route path="/moderation/handover" element={<HandoverManagement />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/users" element={<ComingSoon titleEn="Users" titleKm="អ្នកប្រើប្រាស់" />} />
        <Route path="/admin/categories" element={<ComingSoon titleEn="Categories" titleKm="ប្រភេទ" />} />
        <Route path="/admin/locations" element={<ComingSoon titleEn="Locations" titleKm="ទីតាំង" />} />
        <Route path="/admin/settings" element={<ComingSoon titleEn="System Settings" titleKm="ការកំណត់ប្រព័ន្ធ" />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Dashboard />} />
      </Route>
    </Routes>
  )
}
