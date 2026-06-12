import { useState } from 'react'
import { Plus, X, Star, BookOpen, Home, Dumbbell, Heart, Moon, Sun, Smile, Briefcase, HandMetal } from 'lucide-react'
import TaskCard from '../components/TaskCard'

const ICONS = [
  { name: 'BookOpen', label: '书本' },
  { name: 'Home', label: '家' },
  { name: 'Dumbbell', label: '运动' },
  { name: 'Heart', label: '爱心' },
  { name: 'Moon', label: '月亮' },
  { name: 'Sun', label: '太阳' },
  { name: 'Smile', label: '笑脸' },
  { name: 'Briefcase', label: '书包' },
  { name: 'HandMetal', label: '问好' },
]

const CATEGORIES = ['学习', '生活', '运动', '礼仪']

export default function Tasks({ store }) {
  const { tasks, completeTask, addTask, deleteTask, toggleTask } = store
  const [showAdd, setShowAdd] = useState(false)
  const [newTask, setNewTask] = useState({
    name: '',
    stars: 1,
    icon: 'Star',
    category: '生活',
  })

  const handleAdd = () => {
    if (!newTask.name.trim()) return
    addTask(newTask)
    setNewTask({ name: '', stars: 1, icon: 'Star', category: '生活' })
    setShowAdd(false)
  }

  return (
    <div className="min-h-screen p-4">
      {/* 头部 */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-white">任务列表</h1>
        <button
          onClick={() => setShowAdd(true)}
          className="btn-primary flex items-center gap-1"
        >
          <Plus size={18} />
          添加任务
        </button>
      </div>

      {/* 任务列表 */}
      <div className="space-y-3">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onComplete={completeTask}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />
        ))}
      </div>

      {tasks.length === 0 && (
        <div className="card text-center py-8">
          <p className="text-gray-400">还没有任务，快添加一个吧~</p>
        </div>
      )}

      {/* 添加任务弹窗 */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">添加新任务</h2>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              {/* 任务名称 */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">任务名称</label>
                <input
                  type="text"
                  value={newTask.name}
                  onChange={e => setNewTask({ ...newTask, name: e.target.value })}
                  placeholder="例如：完成作业"
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-purple-400 focus:outline-none"
                />
              </div>

              {/* 星星数量 */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">奖励星星</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map(num => (
                    <button
                      key={num}
                      onClick={() => setNewTask({ ...newTask, stars: num })}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        newTask.stars === num
                          ? 'bg-yellow-400 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* 分类 */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">分类</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setNewTask({ ...newTask, category: cat })}
                      className={`px-3 py-1 rounded-full text-sm transition-all ${
                        newTask.category === cat
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* 图标 */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">图标</label>
                <div className="flex flex-wrap gap-2">
                  {ICONS.map(({ name, label }) => {
                    const Icon = name === 'Star' ? Star : eval(name)
                    return (
                      <button
                        key={name}
                        onClick={() => setNewTask({ ...newTask, icon: name })}
                        className={`p-2 rounded-xl transition-all ${
                          newTask.icon === name
                            ? 'bg-purple-100 border-2 border-purple-400'
                            : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                        }`}
                        title={label}
                      >
                        <Icon size={20} className="text-gray-600" />
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={handleAdd}
              disabled={!newTask.name.trim()}
              className="w-full btn-primary mt-6 py-3"
            >
              确认添加
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
