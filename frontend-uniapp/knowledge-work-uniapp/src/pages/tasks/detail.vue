<template>
  <view class="container">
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
    
    <view class="section">
      <view class="section-header">
        <text class="section-title">任务要求</text>
      </view>
      <view class="requirements">
        <view class="requirement-item" v-for="(req, index) in task.requirements" :key="index">
          <text class="bullet">•</text>
          <text class="req-text">{{ req }}</text>
        </view>
      </view>
    </view>
    
    <view class="section">
      <view class="section-header">
        <text class="section-title">学习资料</text>
      </view>
      <view class="materials">
        <view class="material-item" v-for="(material, index) in task.materials" :key="index">
          <text class="material-icon">{{ getMaterialIcon(material.type) }}</text>
          <view class="material-info">
            <text class="material-name">{{ material.name }}</text>
            <text class="material-size">{{ material.size }}</text>
          </view>
        </view>
      </view>
    </view>
    
    <view class="action-bar">
      <button 
        class="action-button" 
        :class="{ 'button-disabled': task.userProgress > 0 }"
        @click="startTask"
        :disabled="task.userProgress > 0"
      >
        {{ task.userProgress > 0 ? '继续任务' : '开始任务' }}
      </button>
    </view>
    
    <view class="task-progress" v-if="task.userProgress > 0">
      <view class="progress-header">
        <text class="progress-title">任务进度</text>
        <text class="progress-percent">{{ task.userProgress }}%</text>
      </view>
      <progress 
        class="progress-bar" 
        :percent="task.userProgress" 
        activeColor="#667eea" 
        backgroundColor="#f0f0f0"
      />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 任务数据
const task = ref({
  id: 1,
  title: 'JavaScript基础语法',
  description: '学习JavaScript变量、函数和控制结构，掌握基本编程概念',
  category: '编程开发',
  difficulty: '初级',
  duration: 30,
  reward: 50,
  participants: 1250,
  userProgress: 0,
  requirements: [
    '了解变量声明和作用域',
    '掌握函数定义和调用',
    '理解条件语句和循环结构',
    '能够使用数组和对象'
  ],
  materials: [
    {
      name: 'JavaScript基础语法.pdf',
      type: 'pdf',
      size: '2.4MB'
    },
    {
      name: '变量和函数示例代码.js',
      type: 'code',
      size: '15KB'
    },
    {
      name: '在线练习平台',
      type: 'link',
      size: '访问链接'
    }
  ]
})

// 方法定义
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

const getMaterialIcon = (type: string) => {
  switch (type) {
    case 'pdf':
      return '📄'
    case 'code':
      return '💻'
    case 'link':
      return '🔗'
    default:
      return '📁'
  }
}

const startTask = () => {
  // 跳转到任务执行页面
  uni.navigateTo({
    url: `/pages/tasks/execute?id=${task.value.id}`
  })
}

// 页面加载时的逻辑
onLoad((options) => {
  // 可以从options中获取任务ID并加载具体任务数据
  if (options && options.id) {
    console.log('加载任务详情，ID:', options.id)
    // 这里可以调用API获取具体任务数据
  }
})
</script>

<style scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.task-category {
  font-size: 24rpx;
  color: #667eea;
  background: rgba(102, 126, 234, 0.1);
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
}

.task-difficulty {
  font-size: 24rpx;
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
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
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  display: block;
}

.task-description {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 30rpx;
  line-height: 1.5;
  display: block;
}

.task-meta {
  display: flex;
  justify-content: space-between;
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
}

.meta-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.meta-icon {
  font-size: 40rpx;
  margin-bottom: 10rpx;
}

.meta-text {
  font-size: 24rpx;
  color: #999;
}

.section {
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
}

.section-header {
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.requirements {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.requirement-item {
  display: flex;
  align-items: flex-start;
  gap: 15rpx;
}

.bullet {
  color: #667eea;
  font-size: 28rpx;
  line-height: 1.5;
}

.req-text {
  font-size: 26rpx;
  color: #666;
  flex: 1;
  line-height: 1.5;
}

.materials {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.material-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 20rpx;
  background: #f9f9f9;
  border-radius: 15rpx;
}

.material-icon {
  font-size: 40rpx;
}

.material-info {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.material-name {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 5rpx;
}

.material-size {
  font-size: 22rpx;
  color: #999;
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20rpx;
  background: white;
  box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.1);
}

.action-button {
  width: 100%;
  height: 80rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 40rpx;
  font-size: 32rpx;
  font-weight: bold;
}

.button-disabled {
  background: #ccc;
  color: #999;
}

.task-progress {
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  margin: 120rpx 0 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15rpx;
}

.progress-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.progress-percent {
  font-size: 28rpx;
  color: #667eea;
}

.progress-bar {
  height: 20rpx;
  border-radius: 10rpx;
}
</style>
