import { TrendingUp, TrendingDown, Gift, BarChart3 } from 'lucide-react'
import HistoryItem from '../components/HistoryItem'
import { formatShortDate } from '../utils/storage'

export default function History({ store }) {
  const { account, getStats } = store
  const stats = getStats()

  // 计算图表最大值
  const maxStars = Math.max(...stats.dailyStars.map(d => d.stars), 1)

  return (
    <div className="min-h-screen p-4">
      {/* 头部 */}
      <h1 className="text-2xl font-bold text-white mb-4">历史记录</h1>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="card">
          <div className="flex items-center gap-2 text-green-500 mb-1">
            <TrendingUp size={18} />
            <span className="text-sm">累计获得</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.totalEarned} ⭐</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-red-500 mb-1">
            <TrendingDown size={18} />
            <span className="text-sm">累计花费</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.totalSpent} ⭐</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-pink-500 mb-1">
            <Gift size={18} />
            <span className="text-sm">已兑换心愿</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.totalWishesRedeemed} 个</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 text-yellow-500 mb-1">
            <BarChart3 size={18} />
            <span className="text-sm">当前星星</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{account.totalStars} ⭐</p>
        </div>
      </div>

      {/* 近7天图表 */}
      <div className="card mb-4">
        <h2 className="font-bold text-gray-800 mb-3">近7天获得星星</h2>
        <div className="flex items-end justify-between gap-1 h-24">
          {stats.dailyStars.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-gradient-to-t from-yellow-400 to-yellow-200 rounded-t transition-all"
                style={{
                  height: `${(day.stars / maxStars) * 100}%`,
                  minHeight: day.stars > 0 ? '4px' : '0',
                }}
              />
              <span className="text-xs text-gray-400 mt-1">{formatShortDate(day.date)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 历史记录列表 */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-3">星星流水</h2>

        {account.history.length > 0 ? (
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {account.history.map(item => (
              <HistoryItem key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <p className="text-gray-400">暂无记录</p>
            <p className="text-sm text-gray-400 mt-1">完成任务或兑换心愿后会显示在这里</p>
          </div>
        )}
      </div>
    </div>
  )
}
