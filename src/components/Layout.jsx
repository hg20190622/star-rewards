import { NavLink } from 'react-router-dom'
import { Home, ListTodo, Gift, History, LogOut } from 'lucide-react'

export default function Layout({ children, profile, onSwitchUser }) {
  const navItems = [
    { to: '/', icon: Home, label: '首页' },
    { to: '/tasks', icon: ListTodo, label: '任务' },
    { to: '/wishes', icon: Gift, label: '心愿' },
    { to: '/history', icon: History, label: '记录' },
  ]

  return (
    <div className="min-h-screen pb-20">
      {/* 用户信息栏 */}
      {profile && (
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{profile.avatarEmoji}</span>
            <span className="text-white font-medium text-sm">{profile.nickname}</span>
          </div>
          <button
            onClick={onSwitchUser}
            className="text-white/70 text-xs flex items-center gap-1 hover:text-white transition-colors"
          >
            <LogOut size={14} />
            切换
          </button>
        </div>
      )}

      {children}

      {/* 底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg shadow-lg border-t border-gray-100">
        <div className="max-w-lg mx-auto flex justify-around items-center h-16">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                  isActive
                    ? 'text-yellow-500 bg-yellow-50'
                    : 'text-gray-400 hover:text-gray-600'
                }`
              }
            >
              <Icon size={24} />
              <span className="text-xs font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
