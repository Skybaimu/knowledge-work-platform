<template>
  <view class="container">
    <view class="header">
      <view class="search-bar">
        <input 
          class="search-input" 
          placeholder="搜索任务..." 
          v-model="searchQuery"
          @input="handleSearch"
        />
        <text class="search-icon">🔍</text>
      </view>
      
      <view class="filter-bar">
        <scroll-view class="filter-scroll" scroll-x>
          <view 
            class="filter-item" 
            :class="{ active: activeFilter === 'all' }"
            @click="setFilter('all')"
          >
            全部
          </view>
          <view 
            class="filter-item" 
            :class="{ active: activeFilter === 'beginner' }"
            @click="setFilter('beginner')"
          >
            初级
          </view>
          <view 
            class="filter-item" 
            :class="{ active: activeFilter === 'intermediate' }"
            @click="setFilter('intermediate')"
          >
            中级
          </view>
          <view 
            class="filter-item" 
            :class="{ active: activeFilter === 'advanced' }"
            @click="setFilter('advanced')"
          >
            高级
          </view>
          <view 
            class="filter-item" 
            :class="{ active: activeFilter === 'new' }"
            @click="setFilter('new')"
          >
            最新
          </view>
        </scroll-view>
      </view>
    </view>
    
    <view class="task-list">
      <view 
        class="task-card" 
        v-for="task in filteredTasks" 
        :key="task.id"
        @click="navigateToTaskDetail(task.id)"
      >
        <view class="task-header">
          <text class="task-category">{{ task.category }}</text>
          <text class="task-difficulty" :class="getDifficultyClass(task.difficulty)">
            {{ task.difficulty }}
          </text>
        </view>
        
        <text class="task-title">{{ task.title }}</text>
        <text class="task-description">{{ task.description }}</text>
        
        <view class="task-meta">
          <view class="meta-item">
            <text class="meta-icon">⏱️</text>
            <text class="meta-text">{{ task.duration }}分钟</text>
          </view>
          <view class="meta-item">
            <text class="meta-icon">💰</text>
            <text class="meta-text">{{ task.reward }}积分</text>
          </view>
          <view class="meta-item">
            <text class="meta-icon">👥</text>
            <text class="meta-text">{{ task.participants }}人参与</text>
          </view>
        </view>
        
        <view class="task-progress" v-if="task.userProgress > 0">
          <progress 
            class="progress-bar" 
            :percent="task.userProgress" 
            activeColor="#667eea" 
            backgroundColor="#f0f0f0"
          />
          <text class="progress-text">{{ task.userProgress }}% 完成</text>
        </view>
      </view>
    </view>
    
    <view class="empty-state" v-if="filteredTasks.length === 0">
      <text class="empty-icon">📋</text>
      <text class="empty-text">暂无匹配的任务</text>
      <text class="empty-subtext">请尝试其他搜索条件</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 数据定义
const searchQuery = ref('')
const activeFilter = ref('all')

// 任务数据
const tasks = ref([
  {
    id: 1,
    title: 'JavaScript基础语法',
    description: '学习JavaScript变量、函数和控制结构，掌握基本编程概念',
    category: '编程开发',
    difficulty: '初级',
    duration: 30,
    reward: 50,
    participants: 1250,
    userProgress: 0
  },
  {
    id: 2,
    title: 'Vue组件设计',
    description: '掌握Vue组件的创建和通信机制，学习组件化开发思想',
    category: '前端开发',
    difficulty: '中级',
    duration: 45,
    reward: 80,
    participants: 890,
    userProgress: 65
  },
  {
    id: 3,
    title: '数据库设计原则',
    description: '了解关系型数据库设计规范，学习范式和索引优化',
    category: '数据库',
    difficulty: '高级',
    duration: 60,
    reward: 100,
    participants: 420,
    userProgress: 0
  },
  {
    id: 4,
    title: 'Python数据分析',
    description: '使用Pandas和NumPy进行数据清洗和分析',
    category: '数据分析',
    difficulty: '中级',
    duration: 50,
    reward: 90,
    participants: 750,
    userProgress: 30
  },
  {
    id: 5,
    title: 'React状态管理',
    description: '学习Redux和Context API的状态管理方案',
    category: '前端开发',
    difficulty: '高级',
    duration: 55,
    reward: 95,
    participants: 680,
    userProgress: 0
  }
])

// 计算属性：过滤后的任务列表
const filteredTasks = computed(() => {
  let result = tasks.value
  
  // 按搜索关键词过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(task => 
      task.title.toLowerCase().includes(query) || 
      task.description.toLowerCase().includes(query) ||
      task.category.toLowerCase().includes(query)
    )
  }
  
  // 按难度过滤
  if (activeFilter.value !== 'all') {
    if (activeFilter.value === 'beginner') {
      result = result.filter(task => task.difficulty === '初级')
    } else if (activeFilter.value === 'intermediate') {
      result = result.filter(task => task.difficulty === '中级')
    } else if (activeFilter.value === 'advanced') {
      result = result.filter(task => task.difficulty === '高级')
    } else if (activeFilter.value === 'new') {
      // 按ID倒序排列表示最新任务
      result = [...result].sort((a, b) => b.id - a.id)
    }
  }
  
  return result
})

// 方法定义
const handleSearch = () => {
  // 搜索逻辑已在计算属性中处理
}

const setFilter = (filter: string) => {
  activeFilter.value = filter
}

const getDifficultyClass = (difficulty: string) => {
  switch (difficulty) {
    case '初级':
      return 'difficulty-beginner'
    case '中级':
      return 'difficulty-intermediate'
    case '高级':
      return 'difficulty-advanced'
    default:
      return ''
  }
}

const navigateToTaskDetail = (taskId: number) => {
  uni.navigateTo({
    url: `/pages/tasks/detail?id=${taskId}`
  })
}

// 页面加载时的逻辑
onLoad((options) => {
  // 可以从options中获取参数进行初始化
  console.log('任务列表页面加载', options)
})
</script>

<style scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.header {
  background: white;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
}

.search-bar {
  position: relative;
  margin-bottom: 20rpx;
}

.search-input {
  width: 100%;
  height: 80rpx;
  padding: 0 30rpx 0 80rpx;
  background: #f5f5f5;
  border-radius: 40rpx;
  font-size: 28rpx;
}

.search-icon {
  position: absolute;
  left: 30rpx;
  top: 50%;
  transform: translateY(-50%);
  font-size: 32rpx;
}

.filter-bar {
  padding: 10rpx 0;
}

.filter-scroll {
  white-space: nowrap;
  width: 100%;
}

.filter-item {
  display: inline-block;
  padding: 15rpx 30rpx;
  margin-right: 20rpx;
  background: #f0f0f0;
  border-radius: 30rpx;
  font-size: 24rpx;
  color: #666;
}

.filter-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.task-card {
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15rpx;
}

.task-category {
  font-size: 22rpx;
  color: #667eea;
  background: rgba(102, 126, 234, 0.1);
  padding: 5rpx 15rpx;
  border-radius: 10rpx;
}

.task-difficulty {
  font-size: 22rpx;
  padding: 5rpx 15rpx;
  border-radius: 10rpx;
}

.task-difficulty.difficulty-beginner {
  background: rgba(76, 175, 80, 0.1);
  color: #4CAF50;
}

.task-difficulty.difficulty-intermediate {
  background: rgba(255, 152, 0, 0.1);
  color: #FF9800;
}

.task-difficulty.difficulty-advanced {
  background: rgba(244, 67, 54, 0.1);
  color: #F44336;
}

.task-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
  display: block;
}

.task-description {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 20rpx;
  line-height: 1.4;
  display: block;
}

.task-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 10rpx;
}

.meta-icon {
  font-size: 24rpx;
}

.meta-text {
  font-size: 22rpx;
  color: #999;
}

.task-progress {
  margin-top: 20rpx;
}

.progress-bar {
  margin-bottom: 10rpx;
}

.progress-text {
  font-size: 22rpx;
  color: #667eea;
  text-align: right;
}

.empty-state {
  text-align: center;
  padding: 100rpx 0;
}

.empty-icon {
  font-size: 80rpx;
  display: block;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #333;
  margin-bottom: 10rpx;
  display: block;
}

.empty-subtext {
  font-size: 26rpx;
  color: #999;
  display: block;
}
</style>
