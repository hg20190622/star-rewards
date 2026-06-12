import { useState } from 'react'
import { X } from 'lucide-react'
import { AVATAR_OPTIONS } from '../utils/constants'

export default function ProfileSelector({ profiles, onSelect, onAdd, onDelete }) {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const handleDelete = (e, profileId) => {
    e.stopPropagation()
    if (confirmDeleteId === profileId) {
      onDelete(profileId)
      setConfirmDeleteId(null)
    } else {
      setConfirmDeleteId(profileId)
      setTimeout(() => setConfirmDeleteId(null), 3000)
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">选择你的角色</h2>
      <p className="text-gray-500 text-sm text-center mb-6">点击头像开始</p>

      <div className="grid grid-cols-3 gap-4">
        {profiles.map(profile => (
          <button
            key={profile.id}
            onClick={() => onSelect(profile.id)}
            className="relative card p-4 flex flex-col items-center gap-2 hover:shadow-lg hover:scale-105 transition-all active:scale-95"
          >
            <button
              onClick={(e) => handleDelete(e, profile.id)}
              className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs transition-all ${
                confirmDeleteId === profile.id
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-200 text-gray-400 hover:bg-red-100 hover:text-red-400'
              }`}
            >
              <X size={12} />
            </button>
            <span className="text-4xl">{profile.avatarEmoji}</span>
            <span className="text-sm font-medium text-gray-700 truncate w-full text-center">
              {profile.nickname}
            </span>
            {confirmDeleteId === profile.id && (
              <span className="text-xs text-red-500">再点删除</span>
            )}
          </button>
        ))}

        <button
          onClick={onAdd}
          className="card p-4 flex flex-col items-center gap-2 justify-center border-2 border-dashed border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all"
        >
          <span className="text-3xl text-gray-300">+</span>
          <span className="text-sm text-gray-400">新角色</span>
        </button>
      </div>
    </div>
  )
}
