import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatDate } from '../utils/storage'

export default function HistoryItem({ item }) {
  const isEarn = item.type === 'earn'

  return (
    <div className="flex items-center gap-3 p-3 bg-white/50 rounded-xl">
      {/* 图标 */}
      <div
        className={`p-2 rounded-full ${
          isEarn ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'
        }`}
      >
        {isEarn ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
      </div>

      {/* 信息 */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-800 truncate">{item.reason}</p>
        <p className="text-xs text-gray-400">{formatDate(item.createdAt)}</p>
      </div>

      {/* 数量 */}
      <span
        className={`font-bold ${
          isEarn ? 'text-green-500' : 'text-red-500'
        }`}
      >
        {isEarn ? '+' : '-'}{item.amount} ⭐
      </span>
    </div>
  )
}
