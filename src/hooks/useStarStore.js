import { useState, useCallback } from 'react'
import {
  getTasks, saveTasks,
  getWishes, saveWishes,
  getAccount, saveAccount,
  generateId
} from '../utils/storage'
import { DEFAULT_TASKS, DEFAULT_WISHES } from '../utils/constants'

export function useStarStore() {
  // 初始化状态
  const [tasks, setTasks] = useState(() => getTasks() || DEFAULT_TASKS)
  const [wishes, setWishes] = useState(() => getWishes() || DEFAULT_WISHES)
  const [account, setAccount] = useState(() => getAccount())

  // 手动增加星星
  const addStars = useCallback((amount, reason = '手动奖励') => {
    const newHistoryItem = {
      id: generateId(),
      type: 'earn',
      amount,
      reason,
      createdAt: new Date().toISOString(),
    }

    const newAccount = {
      totalStars: account.totalStars + amount,
      history: [newHistoryItem, ...account.history],
    }

    setAccount(newAccount)
    saveAccount(newAccount)
    return true
  }, [account])

  // 完成任务，获得星星
  const completeTask = useCallback((taskId) => {
    const task = tasks.find(t => t.id === taskId)
    if (!task) return false

    const newHistoryItem = {
      id: generateId(),
      type: 'earn',
      amount: task.stars,
      reason: `完成任务：${task.name}`,
      createdAt: new Date().toISOString(),
      taskId: task.id,
    }

    const newAccount = {
      totalStars: account.totalStars + task.stars,
      history: [newHistoryItem, ...account.history],
    }

    setAccount(newAccount)
    saveAccount(newAccount)
    return true
  }, [tasks, account])

  // 添加新任务
  const addTask = useCallback((task) => {
    const newTask = {
      ...task,
      id: generateId(),
      active: true,
    }
    const newTasks = [...tasks, newTask]
    setTasks(newTasks)
    saveTasks(newTasks)
    return newTask
  }, [tasks])

  // 删除任务
  const deleteTask = useCallback((taskId) => {
    const newTasks = tasks.filter(t => t.id !== taskId)
    setTasks(newTasks)
    saveTasks(newTasks)
  }, [tasks])

  // 切换任务状态
  const toggleTask = useCallback((taskId) => {
    const newTasks = tasks.map(t =>
      t.id === taskId ? { ...t, active: !t.active } : t
    )
    setTasks(newTasks)
    saveTasks(newTasks)
  }, [tasks])

  // 兑换心愿
  const redeemWish = useCallback((wishId) => {
    const wish = wishes.find(w => w.id === wishId)
    if (!wish || wish.redeemed) return { success: false, message: '心愿无效' }
    if (account.totalStars < wish.stars) return { success: false, message: '星星不足' }

    const newHistoryItem = {
      id: generateId(),
      type: 'spend',
      amount: wish.stars,
      reason: `兑换心愿：${wish.name}`,
      createdAt: new Date().toISOString(),
      wishId: wish.id,
    }

    const newAccount = {
      totalStars: account.totalStars - wish.stars,
      history: [newHistoryItem, ...account.history],
    }

    const newWishes = wishes.map(w =>
      w.id === wishId ? { ...w, redeemed: true, redeemedAt: new Date().toISOString() } : w
    )

    setAccount(newAccount)
    saveAccount(newAccount)
    setWishes(newWishes)
    saveWishes(newWishes)
    return { success: true, message: '兑换成功！' }
  }, [wishes, account])

  // 添加心愿
  const addWish = useCallback((wish) => {
    const newWish = {
      ...wish,
      id: generateId(),
      redeemed: false,
    }
    const newWishes = [...wishes, newWish]
    setWishes(newWishes)
    saveWishes(newWishes)
    return newWish
  }, [wishes])

  // 删除心愿
  const deleteWish = useCallback((wishId) => {
    const newWishes = wishes.filter(w => w.id !== wishId)
    setWishes(newWishes)
    saveWishes(newWishes)
  }, [wishes])

  // 获取统计信息
  const getStats = useCallback(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      return date.toDateString()
    })

    const dailyStars = last7Days.map(dateStr => {
      const dayStart = new Date(dateStr)
      const dayEnd = new Date(dateStr)
      dayEnd.setHours(23, 59, 59, 999)

      const earned = account.history
        .filter(h => h.type === 'earn')
        .filter(h => {
          const hDate = new Date(h.createdAt)
          return hDate >= dayStart && hDate <= dayEnd
        })
        .reduce((sum, h) => sum + h.amount, 0)

      return { date: dateStr, stars: earned }
    })

    const totalEarned = account.history
      .filter(h => h.type === 'earn')
      .reduce((sum, h) => sum + h.amount, 0)

    const totalSpent = account.history
      .filter(h => h.type === 'spend')
      .reduce((sum, h) => sum + h.amount, 0)

    return {
      dailyStars: dailyStars.reverse(),
      totalEarned,
      totalSpent,
      totalWishesRedeemed: wishes.filter(w => w.redeemed).length,
    }
  }, [account, wishes])

  return {
    tasks,
    wishes,
    account,
    completeTask,
    addStars,
    addTask,
    deleteTask,
    toggleTask,
    redeemWish,
    addWish,
    deleteWish,
    getStats,
  }
}
