import { useState } from 'react'
import { Sparkles, ChevronRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import StarDisplay from '../components/StarDisplay'
import TaskCard from '../components/TaskCard'

export default function Home({ store }) {
  const [animating, setAnimating] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [starAmount, setStarAmount] = useState(1)
  const [starReason, setStarReason] = useState('')
  const { tasks, account, completeTask, addStars } = store

  const activeTasks = tasks.filter(t => t.active).slice(0, 4)

  const handleComplete = (taskId) => {
    completeTask(taskId)
    setAnimating(true)
    setTimeout(() => setAnimating(false), 500)
  }

  const handleAddStars = () => {
    const amount = parseInt(starAmount) || 0
    if (amount > 0) {
      addStars(amount, starReason || '手动奖励')
      setShowAddModal(false)
      setStarAmount(1)
      setStarReason('')
      setAnimating(true)
      setTimeout(() => setAnimating(false), 500)
    }
  }

  return (
    <div className="min-h-screen p-4">
      {/* 头部 */}
      <div className="text-center pt-6 pb-4">
        <h1 className="text-2xl font-bold text-white mb-1">星星奖励</h1>
        <p className="text-white/70 text-sm">记录每一次进步 ⭐</p>
      </div>

      {/* 星星展示 */}
      <div className={`card text-center py-8 mb-6 relative ${animating ? 'animate-bounce' : ''}`}>
        <button
          onClick={() => setShowAddModal(true)}
          className="absolute top-4 right-4 w-8 h-8 bg-purple-500 hover:bg-purple-600 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
        >
          <Plus size={18} />
        </button>
        <StarDisplay total={account.totalStars} />
        <p className="text-gray-500 mt-2 text-sm">当前星星</p>
      </div>

      {/* 添加星星弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
            <h3 className="text-lg font-bold text-gray-800 mb-4">手动增加星星</h3>

            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-1">星星数量</label>
              <input
                type="number"
                min="1"
                value={starAmount}
                onChange={(e) => {
                  const val = e.target.value
                  if (val === '') {
                    setStarAmount('')
                  } else {
                    const num = parseInt(val)
                    if (num > 0) setStarAmount(num)
                  }
                }}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-1">原因（可选）</label>
              <input
                type="text"
                value={starReason}
                onChange={(e) => setStarReason(e.target.value)}
                placeholder="例如：表现优秀"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleAddStars}
                className="flex-1 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 快捷任务 */}
      <div className="card mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <Sparkles className="text-yellow-500" size={20} />
            快捷任务
          </h2>
          <Link
            to="/tasks"
            className="text-sm text-purple-500 flex items-center hover:text-purple-700"
          >
            查看全部 <ChevronRight size={16} />
          </Link>
        </div>

        <div className="space-y-3">
          {activeTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={handleComplete}
              showActions={false}
            />
          ))}
        </div>

        {activeTasks.length === 0 && (
          <p className="text-center text-gray-400 py-4">暂无任务，去添加一个吧~</p>
        )}
      </div>

      {/* 心愿提示 */}
      <Link to="/wishes" className="card block">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-gray-800">心愿墙</h3>
            <p className="text-sm text-gray-500">用星星兑换心仪的礼物</p>
          </div>
          <ChevronRight className="text-gray-400" size={24} />
        </div>
      </Link>
    </div>
  )
}
