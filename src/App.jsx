import { useState } from 'react'
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Tasks from './pages/Tasks'
import Wishes from './pages/Wishes'
import History from './pages/History'
import Login from './pages/Login'
import { useStarStore } from './hooks/useStarStore'
import { getCurrentUser, setCurrentUserId, setCurrentUser, getCurrentUserId, clearCurrentUser, getProfileById } from './utils/storage'

function AppShell({ userId, onLogout }) {
  const store = useStarStore()
  const profile = getProfileById(userId)

  return (
    <Layout profile={profile} onSwitchUser={onLogout}>
      <Routes>
        <Route path="/" element={<Home store={store} />} />
        <Route path="/tasks" element={<Tasks store={store} />} />
        <Route path="/wishes" element={<Wishes store={store} />} />
        <Route path="/history" element={<History store={store} />} />
      </Routes>
    </Layout>
  )
}

function App() {
  const [currentUserId, setCurrentUserIdState] = useState(() => {
    const savedId = getCurrentUserId()
    if (savedId) {
      setCurrentUser(savedId)
      return savedId
    }
    return null
  })

  const handleLogin = (userId) => {
    setCurrentUserIdState(userId)
  }

  const handleLogout = () => {
    clearCurrentUser()
    setCurrentUserIdState(null)
  }

  return (
    <HashRouter>
      <Routes>
        <Route
          path="/login"
          element={
            currentUserId
              ? <Navigate to="/" replace />
              : <Login onLogin={handleLogin} />
          }
        />
        <Route
          path="/*"
          element={
            currentUserId
              ? <AppShell key={currentUserId} userId={currentUserId} onLogout={handleLogout} />
              : <Navigate to="/login" replace />
          }
        />
      </Routes>
    </HashRouter>
  )
}

export default App
