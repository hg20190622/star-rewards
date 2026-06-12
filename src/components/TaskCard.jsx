import { Star, Check, Trash2, Power } from 'lucide-react'
import * as Icons from 'lucide-react'
import { CATEGORY_COLORS } from '../utils/constants'

export default function TaskCard({ task, onComplete, onDelete, onToggle, showActions = true }) {
  const IconComponent = Icons[task.icon] || Icons.Star
  const categoryColor = CATEGORY_COLORS[task.category] || 'bg-gray-100 text-gray-600 border-gray-200'

  return (
    <div
      className={`card flex items-center gap-3 transition-all ${
        !task.active ? 'opacity-50' : 'hover:shadow-xl'
      }`}
    >
      {/* 图标 */}
      <div className={`p-3 rounded-xl ${categoryColor} border`}>
        <IconComponent size={24} />
      </div>

      {/* 信息 */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-800 truncate">{task.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColor} border`}>
            {task.category}
          </span>
          <div className="flex items-center text-yellow-500">
            <Star size={14} className="fill-yellow-400" />
            <span className="text-sm font-medium ml-0.5">{task.stars}</span>
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      {showActions && (
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggle && onToggle(task.id)}
            className={`p-2 rounded-full transition-all ${
              task.active
                ? 'bg-green-100 text-green-600 hover:bg-green-200'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
            }`}
            title={task.active ? '禁用' : '启用'}
          >
            <Power size={18} />
          </button>
          <button
            onClick={() => onDelete && onDelete(task.id)}
            className="p-2 rounded-full bg-red-100 text-red-500 hover:bg-red-200 transition-all"
            title="删除"
          >
            <Trash2 size={18} />
          </button>
          <button
            onClick={() => onComplete && onComplete(task.id)}
            disabled={!task.active}
            className={`p-3 rounded-full transition-all ${
              task.active
                ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white hover:shadow-lg hover:scale-110'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
            title="完成任务"
          >
            <Check size={20} strokeWidth={3} />
          </button>
        </div>
      )}
    </div>
  )
}
