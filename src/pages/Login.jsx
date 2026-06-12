import { useState } from 'react'
import ProfileSelector from '../components/ProfileSelector'
import ProfileCreator from '../components/ProfileCreator'
import { getProfiles, addProfile, setCurrentUserId, setCurrentUser, deleteProfile } from '../utils/storage'

export default function Login({ onLogin }) {
  const [profiles, setProfiles] = useState(() => getProfiles())
  const [mode, setMode] = useState(profiles.length > 0 ? 'select' : 'create')

  const refreshProfiles = () => {
    const list = getProfiles()
    setProfiles(list)
    return list
  }

  const handleSelect = (userId) => {
    setCurrentUserId(userId)
    setCurrentUser(userId)
    onLogin(userId)
  }

  const handleCreate = ({ nickname, avatarId }) => {
    const profile = addProfile({ nickname, avatarId })
    setCurrentUserId(profile.id)
    setCurrentUser(profile.id)
    onLogin(profile.id)
  }

  const handleDelete = (userId) => {
    deleteProfile(userId)
    const list = refreshProfiles()
    if (list.length === 0) {
      setMode('create')
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <span className="text-6xl block mb-3">⭐</span>
          <h1 className="text-3xl font-bold text-white">星星奖励</h1>
          <p className="text-white/70 mt-1">记录每一次进步</p>
        </div>

        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl">
          {mode === 'select' ? (
            <ProfileSelector
              profiles={profiles}
              onSelect={handleSelect}
              onAdd={() => setMode('create')}
              onDelete={handleDelete}
            />
          ) : (
            <ProfileCreator
              onConfirm={handleCreate}
              onBack={profiles.length > 0 ? () => setMode('select') : null}
            />
          )}
        </div>
      </div>
    </div>
  )
}
