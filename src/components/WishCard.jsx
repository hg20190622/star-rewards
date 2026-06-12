import { Star, Gift, Sparkles, Trash2 } from 'lucide-react'

export default function WishCard({ wish, currentStars, onRedeem, onDelete }) {
  const canRedeem = currentStars >= wish.stars && !wish.redeemed

  return (
    <div
      className={`card relative overflow-hidden transition-all ${
        wish.redeemed ? 'opacity-60' : 'hover:shadow-xl'
      }`}
    >
      {/* 装饰星星 */}
      <div className="absolute -top-2 -right-2 opacity-10">
        <Star size={64} className="fill-yellow-400" />
      </div>

      <div className="flex items-start gap-3">
        {/* 图标 */}
        <div
          className={`p-3 rounded-xl ${
            wish.redeemed
              ? 'bg-gray-100 text-gray-400'
              : 'bg-gradient-to-br from-pink-100 to-purple-100 text-pink-500'
          }`}
        >
          {wish.redeemed ? <Gift size={24} /> : <Sparkles size={24} />}
        </div>

        {/* 信息 */}
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold truncate ${wish.redeemed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
            {wish.name}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5 truncate">{wish.description}</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center text-yellow-500">
              <Star size={16} className="fill-yellow-400" />
              <span className="font-bold ml-1">{wish.stars}</span>
            </div>
            {!canRedeem && !wish.redeemed && (
              <span className="text-xs text-gray-400">
                还差 {wish.stars - currentStars} ⭐
              </span>
            )}
            {wish.redeemed && (
              <span className="text-xs text-green-500 font-medium">已兑换 ✓</span>
            )}
          </div>
        </div>

        {/* 操作按钮 */}
        {!wish.redeemed && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onDelete && onDelete(wish.id)}
              className="p-2 rounded-full bg-red-100 text-red-500 hover:bg-red-200 transition-all"
            >
              <Trash2 size={18} />
            </button>
            <button
              onClick={() => onRedeem && onRedeem(wish.id)}
              disabled={!canRedeem}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                canRedeem
                  ? 'bg-gradient-to-r from-pink-400 to-purple-500 text-white hover:shadow-lg hover:scale-105'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              兑换
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
