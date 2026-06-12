// 预设任务
export const DEFAULT_TASKS = [
  { id: '1', name: '完成作业', stars: 3, icon: 'BookOpen', category: '学习', active: true },
  { id: '2', name: '收拾房间', stars: 2, icon: 'Home', category: '生活', active: true },
  { id: '3', name: '按时睡觉', stars: 1, icon: 'Moon', category: '生活', active: true },
  { id: '4', name: '帮忙家务', stars: 2, icon: 'Heart', category: '生活', active: true },
  { id: '5', name: '阅读30分钟', stars: 2, icon: 'Book', category: '学习', active: true },
  { id: '6', name: '运动锻炼', stars: 2, icon: 'Dumbbell', category: '运动', active: true },
  { id: '7', name: '刷牙洗脸', stars: 1, icon: 'Smile', category: '生活', active: true },
  { id: '8', name: '整理书包', stars: 1, icon: 'Briefcase', category: '学习', active: true },
  { id: '9', name: '早睡早起', stars: 2, icon: 'Sun', category: '生活', active: true },
  { id: '10', name: '主动问好', stars: 1, icon: 'HandMetal', category: '礼仪', active: true },
]

// 预设心愿
export const DEFAULT_WISHES = [
  { id: '1', name: '看一部电影', stars: 10, description: '选择喜欢的电影观看', redeemed: false },
  { id: '2', name: '买一个小玩具', stars: 30, description: '挑选一个小玩具', redeemed: false },
  { id: '3', name: '吃冰淇淋', stars: 8, description: '选择喜欢的口味', redeemed: false },
  { id: '4', name: '去游乐园', stars: 50, description: '周末去游乐园玩', redeemed: false },
  { id: '5', name: '玩1小时游戏', stars: 15, description: '可以选择任何游戏', redeemed: false },
  { id: '6', name: '去公园玩', stars: 12, description: '到公园放松玩耍', redeemed: false },
]

// 图标映射
export const CATEGORY_COLORS = {
  '学习': 'bg-blue-100 text-blue-600 border-blue-200',
  '生活': 'bg-green-100 text-green-600 border-green-200',
  '运动': 'bg-orange-100 text-orange-600 border-orange-200',
  '礼仪': 'bg-pink-100 text-pink-600 border-pink-200',
}

// 分类图标
export const CATEGORY_ICONS = {
  '学习': 'GraduationCap',
  '生活': 'Home',
  '运动': 'Dumbbell',
  '礼仪': 'Heart',
}

// 头像选项
export const AVATAR_OPTIONS = [
  { id: 'sun', emoji: '☀️', label: '太阳' },
  { id: 'moon', emoji: '🌙', label: '月亮' },
  { id: 'star', emoji: '⭐', label: '星星' },
  { id: 'heart', emoji: '❤️', label: '爱心' },
  { id: 'flower', emoji: '🌸', label: '花朵' },
  { id: 'rocket', emoji: '🚀', label: '火箭' },
  { id: 'rainbow', emoji: '🌈', label: '彩虹' },
  { id: 'cat', emoji: '🐱', label: '小猫' },
  { id: 'dog', emoji: '🐶', label: '小狗' },
  { id: 'dinosaur', emoji: '🦕', label: '恐龙' },
]
