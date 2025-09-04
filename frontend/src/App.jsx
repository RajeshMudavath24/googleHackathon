import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import ExpenseTracker from './pages/ExpenseTracker'
import AIInsights from './pages/AIInsights'
import Profile from './pages/Profile'
import ChatPage from './pages/ChatPage'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Landing page doesn't need navbar/sidebar */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          
          {/* Protected routes with layout */}
          <Route path="/dashboard" element={
            <div className="flex">
              <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
              <div className="flex-1">
                <Navbar onMenuClick={toggleSidebar} />
                <main className="p-6">
                  <Dashboard />
                </main>
              </div>
            </div>
          } />
          
          <Route path="/expenses" element={
            <div className="flex">
              <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
              <div className="flex-1">
                <Navbar onMenuClick={toggleSidebar} />
                <main className="p-6">
                  <ExpenseTracker />
                </main>
              </div>
            </div>
          } />
          
          <Route path="/ai-insights" element={
            <div className="flex">
              <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
              <div className="flex-1">
                <Navbar onMenuClick={toggleSidebar} />
                <main className="p-6">
                  <AIInsights />
                </main>
              </div>
            </div>
          } />
          
          <Route path="/profile" element={
            <div className="flex">
              <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
              <div className="flex-1">
                <Navbar onMenuClick={toggleSidebar} />
                <main className="p-6">
                  <Profile />
                </main>
              </div>
            </div>
          } />
          
          <Route path="/chat" element={
            <div className="flex">
              <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
              <div className="flex-1">
                <Navbar onMenuClick={toggleSidebar} />
                <main className="h-screen">
                  <ChatPage />
                </main>
              </div>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  )
}

export default App
