import { useState } from 'react'
import { AVATAR_OPTIONS } from '../utils/constants'

export default function ProfileCreator({ onConfirm, onBack }) {
  const [nickname, setNickname] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState(null)

  const canConfirm = nickname.trim().length > 0 && selectedAvatar

  const handleConfirm = () => {
    if (!canConfirm) return
    onConfirm({ nickname: nickname.trim(), avatarId: selectedAvatar })
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">创建你的角色</h2>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-3">选择头像</label>
        <div className="grid grid-cols-5 gap-3">
          {AVATAR_OPTIONS.map(avatar => (
            <button
              key={avatar.id}
              onClick={() => setSelectedAvatar(avatar.id)}
              className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${
                selectedAvatar === avatar.id
                  ? 'bg-purple-100 ring-2 ring-purple-400 scale-110'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <span className="text-3xl">{avatar.emoji}</span>
              <span className="text-xs text-gray-500">{avatar.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">你的昵称</label>
        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value.slice(0, 8))}
          placeholder="输入昵称，最多8个字"
          maxLength={8}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-center text-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      <div className="flex gap-3">
        {onBack && (
          <button
            onClick={onBack}
            className="flex-1 py-3 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
          >
            返回
          </button>
        )}
        <button
          onClick={handleConfirm}
          disabled={!canConfirm}
          className={`flex-1 py-3 rounded-xl text-white font-medium transition-all ${
            canConfirm
              ? 'bg-purple-500 hover:bg-purple-600 active:scale-95'
              : 'bg-gray-200 cursor-not-allowed'
          }`}
        >
          开始
        </button>
      </div>
    </div>
  )
}
