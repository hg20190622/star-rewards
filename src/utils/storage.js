import { AVATAR_OPTIONS } from './constants'

const PROFILE_KEY = 'star_rewards_profiles'
const CURRENT_USER_KEY = 'star_rewards_current_user'

let _currentUserId = null

export function setCurrentUser(userId) {
  _currentUserId = userId
}

export function getCurrentUser() {
  return _currentUserId
}

// 基础读写
function getData(key, defaultValue) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : defaultValue
  } catch {
    return defaultValue
  }
}

function setData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

// 用户数据键
function userKey(type) {
  if (!_currentUserId) throw new Error('未设置当前用户')
  return `star_rewards_${_currentUserId}_${type}`
}

// 任务相关
export function getTasks() {
  if (!_currentUserId) return null
  return getData(userKey('tasks'), null)
}

export function saveTasks(tasks) {
  if (!_currentUserId) return false
  return setData(userKey('tasks'), tasks)
}

// 心愿相关
export function getWishes() {
  if (!_currentUserId) return null
  return getData(userKey('wishes'), null)
}

export function saveWishes(wishes) {
  if (!_currentUserId) return false
  return setData(userKey('wishes'), wishes)
}

// 账户相关
export function getAccount() {
  if (!_currentUserId) return { totalStars: 0, history: [] }
  return getData(userKey('account'), { totalStars: 0, history: [] })
}

export function saveAccount(account) {
  if (!_currentUserId) return false
  return setData(userKey('account'), account)
}

// Profile CRUD
export function getProfiles() {
  return getData(PROFILE_KEY, [])
}

export function saveProfiles(profiles) {
  return setData(PROFILE_KEY, profiles)
}

export function getCurrentUserId() {
  return getData(CURRENT_USER_KEY, null)
}

export function setCurrentUserId(userId) {
  _currentUserId = userId
  return setData(CURRENT_USER_KEY, userId)
}

export function clearCurrentUser() {
  _currentUserId = null
  localStorage.removeItem(CURRENT_USER_KEY)
}

export function addProfile({ nickname, avatarId }) {
  const profiles = getProfiles()
  const avatar = AVATAR_OPTIONS.find(a => a.id === avatarId)
  const newProfile = {
    id: generateId(),
    nickname,
    avatarId,
    avatarEmoji: avatar ? avatar.emoji : '⭐',
    createdAt: new Date().toISOString(),
  }
  profiles.push(newProfile)
  saveProfiles(profiles)
  return newProfile
}

export function deleteProfile(userId) {
  const profiles = getProfiles()
  saveProfiles(profiles.filter(p => p.id !== userId))
  deleteUserData(userId)
  if (_currentUserId === userId) {
    clearCurrentUser()
  }
}

export function getProfileById(userId) {
  const profiles = getProfiles()
  return profiles.find(p => p.id === userId) || null
}

function deleteUserData(userId) {
  const prefix = `star_rewards_${userId}_`
  const keysToRemove = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && key.startsWith(prefix)) {
      keysToRemove.push(key)
    }
  }
  keysToRemove.forEach(key => localStorage.removeItem(key))
}

// 生成唯一ID
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// 格式化日期
export function formatDate(dateString) {
  const date = new Date(dateString)
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours().toString().padStart(2, '0')
  const minute = date.getMinutes().toString().padStart(2, '0')
  return `${month}月${day}日 ${hour}:${minute}`
}

// 格式化简短日期
export function formatShortDate(dateString) {
  const date = new Date(dateString)
  return `${date.getMonth() + 1}/${date.getDate()}`
}
