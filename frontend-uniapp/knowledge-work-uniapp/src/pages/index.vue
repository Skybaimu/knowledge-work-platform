<template>
  <view class="container">
    <view class="header">
      <text class="title">知识打工平台</text>
      <text class="subtitle">通过学习任务赚取收益</text>
    </view>
    
    <view class="stats-card">
      <view class="stat-item">
        <text class="stat-value">¥0.00</text>
        <text class="stat-label">今日收益</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">0</text>
        <text class="stat-label">完成任务</text>
      </view>
      <view class="stat-item">
        <text class="stat-value">0</text>
        <text class="stat-label">学习积分</text>
      </view>
    </view>
    
    <view class="section">
      <view class="section-header">
        <text class="section-title">推荐任务</text>
        <text class="section-link">查看全部</text>
      </view>
      <view class="task-list">
        <view class="task-card" v-for="task in recommendedTasks" :key="task.id">
          <view class="task-header">
            <text class="task-title">{{ task.title }}</text>
            <text class="task-reward">+{{ task.reward }}积分</text>
          </view>
          <text class="task-description">{{ task.description }}</text>
          <view class="task-meta">
            <text class="task-difficulty">{{ task.difficulty }}</text>
            <text class="task-duration">{{ task.duration }}分钟</text>
          </view>
        </view>
      </view>
    </view>
    
    <view class="section">
      <view class="section-header">
        <text class="section-title">知识分类</text>
      </view>
      <view class="category-list">
        <view class="category-item" v-for="category in categories" :key="category.id">
          <view class="category-icon">
            <text class="icon">{{ category.icon }}</text>
          </view>
          <text class="category-name">{{ category.name }}</text>
        </view>
      </view>
    </view>
    
    <view class="navigation">
      <view class="nav-item active">
        <text class="nav-icon">🏠</text>
        <text class="nav-label">首页</text>
      </view>
      <view class="nav-item">
        <text class="nav-icon">📋</text>
        <text class="nav-label">任务</text>
      </view>
      <view class="nav-item">
        <text class="nav-icon">🏆</text>
        <text class="nav-label">成就</text>
      </view>
      <view class="nav-item">
        <text class="nav-icon">👤</text>
        <text class="nav-label">我的</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 推荐任务数据
const recommendedTasks = ref([
  {
    id: 1,
    title: 'JavaScript基础语法',
    description: '学习JavaScript变量、函数和控制结构',
    reward: 50,
    difficulty: '初级',
    duration: 30
  },
  {
    id: 2,
    title: 'Vue组件设计',
    description: '掌握Vue组件的创建和通信机制',
    reward: 80,
    difficulty: '中级',
    duration: 45
  },
  {
    id: 3,
    title: '数据库设计原则',
    description: '了解关系型数据库设计规范',
    reward: 100,
    difficulty: '高级',
    duration: 60
  }
])

// 知识分类数据
const categories = ref([
  {
    id: 1,
    name: '编程开发',
    icon: '💻'
  },
  {
    id: 2,
    name: '数据分析',
    icon: '📊'
  },
  {
    id: 3,
    name: '人工智能',
    icon: '🤖'
  },
  {
    id: 4,
    name: '产品设计',
    icon: '🎨'
  }
])
</script>

<style scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.header {
  text-align: center;
  padding: 40rpx 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20rpx;
  margin-bottom: 30rpx;
  color: white;
}

.title {
  font-size: 48rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 28rpx;
  opacity: 0.9;
}

.stats-card {
  display: flex;
  justify-content: space-between;
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
  margin-bottom: 30rpx;
}

.stat-item {
  text-align: center;
  flex: 1;
}

.stat-value {
  font-size: 36rpx;
  font-weight: bold;
  display: block;
  color: #333;
}

.stat-label {
  font-size: 24rpx;
  color: #666;
  margin-top: 10rpx;
}

.section {
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.section-link {
  color: #667eea;
  font-size: 28rpx;
}

.task-card {
  padding: 20rpx;
  border: 2rpx solid #eee;
  border-radius: 15rpx;
  margin-bottom: 20rpx;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10rpx;
}

.task-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.task-reward {
  font-size: 24rpx;
  color: #667eea;
  background: rgba(102, 126, 234, 0.1);
  padding: 5rpx 15rpx;
  border-radius: 10rpx;
}

.task-description {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 15rpx;
  line-height: 1.4;
}

.task-meta {
  display: flex;
  gap: 20rpx;
}

.task-difficulty,
.task-duration {
  font-size: 22rpx;
  color: #999;
  background: #f5f5f5;
  padding: 5rpx 15rpx;
  border-radius: 10rpx;
}

.category-list {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.category-item {
  width: 22%;
  text-align: center;
  margin-bottom: 30rpx;
}

.category-icon {
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15rpx;
}

.icon {
  font-size: 48rpx;
  color: white;
}

.category-name {
  font-size: 24rpx;
  color: #333;
}

.navigation {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  background: white;
  padding: 20rpx 0;
  box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.1);
}

.nav-item {
  text-align: center;
  flex: 1;
}

.nav-item.active {
  color: #667eea;
}

.nav-icon {
  font-size: 40rpx;
  display: block;
  margin-bottom: 5rpx;
}

.nav-label {
  font-size: 20rpx;
}
</style>
