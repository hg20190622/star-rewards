import { Star } from 'lucide-react'

export default function StarDisplay({ total, size = 'large' }) {
  const sizes = {
    small: 'text-2xl',
    medium: 'text-4xl',
    large: 'text-6xl',
  }

  const iconSizes = {
    small: 24,
    medium: 36,
    large: 56,
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <Star
          size={iconSizes[size]}
          className="text-yellow-400 fill-yellow-400 animate-pulse-star drop-shadow-lg"
          style={{
            filter: 'drop-shadow(0 0 12px rgba(255, 215, 0, 0.8))'
          }}
        />
        <Star
          size={iconSizes[size]}
          className="text-yellow-400 fill-yellow-400 absolute top-0 left-0 opacity-50 animate-ping"
        />
      </div>
      <span className={`font-bold text-yellow-400 star-glow mt-2 ${sizes[size]}`}>
        {total}
      </span>
    </div>
  )
}
