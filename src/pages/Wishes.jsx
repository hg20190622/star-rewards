import { useState } from 'react'
import { Plus, X, Sparkles } from 'lucide-react'
import StarDisplay from '../components/StarDisplay'
import WishCard from '../components/WishCard'

export default function Wishes({ store }) {
  const { wishes, account, redeemWish, addWish, deleteWish } = store
  const [showAdd, setShowAdd] = useState(false)
  const [newWish, setNewWish] = useState({
    name: '',
    stars: 10,
    description: '',
  })
  const [message, setMessage] = useState('')

  const handleRedeem = (wishId) => {
    const result = redeemWish(wishId)
    if (result.success) {
      setMessage('🎉 兑换成功！恭喜你获得心愿奖励！')
      setTimeout(() => setMessage(''), 3000)
    } else {
      setMessage(result.message)
      setTimeout(() => setMessage(''), 2000)
    }
  }

  const handleAdd = () => {
    if (!newWish.name.trim()) return
    addWish(newWish)
    setNewWish({ name: '', stars: 10, description: '' })
    setShowAdd(false)
  }

  const activeWishes = wishes.filter(w => !w.redeemed)
  const redeemedWishes = wishes.filter(w => w.redeemed)

  return (
    <div className="min-h-screen p-4">
      {/* 头部 */}
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold text-white mb-2">心愿墙</h1>
        <div className="card inline-flex items-center gap-3 px-6 py-3">
          <StarDisplay total={account.totalStars} size="small" />
          <span className="text-gray-500 text-sm">可用星星</span>
        </div>
      </div>

      {/* 消息提示 */}
      {message && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-white px-6 py-3 rounded-full shadow-lg text-center z-50 animate-bounce">
          {message}
        </div>
      )}

      {/* 添加按钮 */}
      <button
        onClick={() => setShowAdd(true)}
        className="btn-primary w-full mb-4 flex items-center justify-center gap-2"
      >
        <Plus size={18} />
        添加新心愿
      </button>

      {/* 心愿列表 */}
      <div className="space-y-3">
        <h2 className="text-white font-medium flex items-center gap-2">
          <Sparkles size={18} />
          待兑换 ({activeWishes.length})
        </h2>

        {activeWishes.map(wish => (
          <WishCard
            key={wish.id}
            wish={wish}
            currentStars={account.totalStars}
            onRedeem={handleRedeem}
            onDelete={deleteWish}
          />
        ))}

        {activeWishes.length === 0 && (
          <div className="card text-center py-6">
            <p className="text-gray-400">还没有心愿，快添加一个吧~</p>
          </div>
        )}
      </div>

      {/* 已兑换 */}
      {redeemedWishes.length > 0 && (
        <div className="mt-6 space-y-3">
          <h2 className="text-white/70 font-medium">已兑换 ({redeemedWishes.length})</h2>
          {redeemedWishes.map(wish => (
            <WishCard key={wish.id} wish={wish} currentStars={account.totalStars} />
          ))}
        </div>
      )}

      {/* 添加心愿弹窗 */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">添加心愿</h2>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              {/* 心愿名称 */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">心愿名称</label>
                <input
                  type="text"
                  value={newWish.name}
                  onChange={e => setNewWish({ ...newWish, name: e.target.value })}
                  placeholder="例如：买一个小玩具"
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-pink-400 focus:outline-none"
                />
              </div>

              {/* 描述 */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">描述</label>
                <input
                  type="text"
                  value={newWish.description}
                  onChange={e => setNewWish({ ...newWish, description: e.target.value })}
                  placeholder="简单描述一下这个心愿"
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-pink-400 focus:outline-none"
                />
              </div>

              {/* 所需星星 */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">所需星星</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={newWish.stars}
                    onChange={e => setNewWish({ ...newWish, stars: parseInt(e.target.value) })}
                    className="flex-1 accent-pink-500"
                  />
                  <span className="text-xl font-bold text-pink-500 w-12 text-right">{newWish.stars}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleAdd}
              disabled={!newWish.name.trim()}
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
