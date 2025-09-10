<template>
  <view class="container">
    <view class="profile-header">
      <view class="avatar-section">
        <image class="avatar" src="/static/avatar.png" mode="aspectFill"></image>
        <view class="avatar-edit">
          <text class="edit-icon">✏️</text>
        </view>
      </view>
      <view class="user-info">
        <text class="username">张三</text>
        <text class="user-id">ID: 123456789</text>
        <view class="user-stats">
          <view class="stat-item">
            <text class="stat-value">125</text>
            <text class="stat-label">完成任务</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">¥2,850</text>
            <text class="stat-label">总收益</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">2,450</text>
            <text class="stat-label">学习积分</text>
          </view>
        </view>
      </view>
    </view>
    
    <view class="section">
      <view class="section-header">
        <text class="section-title">我的成就</text>
      </view>
      <view class="achievements">
        <view class="achievement-item" v-for="(achievement, index) in achievements" :key="index">
          <view class="achievement-icon" :class="achievement.earned ? 'earned' : 'locked'">
            <text>{{ achievement.icon }}</text>
          </view>
          <view class="achievement-info">
            <text class="achievement-name">{{ achievement.name }}</text>
            <text class="achievement-desc">{{ achievement.description }}</text>
          </view>
        </view>
      </view>
    </view>
    
    <view class="section">
      <view class="section-header">
        <text class="section-title">我的钱包</text>
      </view>
      <view class="wallet-info">
        <view class="balance-section">
          <text class="balance-label">账户余额</text>
          <text class="balance-amount">¥1,250.00</text>
        </view>
        <view class="wallet-actions">
          <button class="wallet-button withdraw-button">提现</button>
          <button class="wallet-button record-button">收支记录</button>
        </view>
      </view>
    </view>
    
    <view class="section">
      <view class="section-header">
        <text class="section-title">设置</text>
      </view>
      <view class="settings-list">
        <view class="setting-item" @click="navigateTo('profile-edit')">
          <text class="setting-icon">👤</text>
          <text class="setting-label">个人信息</text>
          <text class="setting-arrow">›</text>
        </view>
        <view class="setting-item" @click="navigateTo('security')">
          <text class="setting-icon">🔒</text>
          <text class="setting-label">账号安全</text>
          <text class="setting-arrow">›</text>
        </view>
        <view class="setting-item" @click="navigateTo('notifications')">
          <text class="setting-icon">🔔</text>
          <text class="setting-label">通知设置</text>
          <text class="setting-arrow">›</text>
        </view>
        <view class="setting-item" @click="navigateTo('help')">
          <text class="setting-icon">❓</text>
          <text class="setting-label">帮助与反馈</text>
          <text class="setting-arrow">›</text>
        </view>
      </view>
    </view>
    
    <view class="logout-section">
      <button class="logout-button" @click="logout">退出登录</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 成就数据
const achievements = ref([
  {
    id: 1,
    name: '初学者',
    description: '完成第一个学习任务',
    icon: '👶',
    earned: true
  },
  {
    id: 2,
    name: '勤奋学习者',
    description: '连续学习7天',
    icon: '📚',
    earned: true
  },
  {
    id: 3,
    name: '专家',
    description: '完成50个高级任务',
    icon: '🎓',
    earned: false
  },
  {
    id: 4,
    name: '财富达人',
    description: '累计收益超过1000元',
    icon: '💰',
    earned: false
  }
])

// 方法定义
const navigateTo = (page: string) => {
  switch (page) {
    case 'profile-edit':
      uni.navigateTo({ url: '/pages/profile/edit' })
      break
    case 'security':
      uni.navigateTo({ url: '/pages/profile/security' })
      break
    case 'notifications':
      uni.navigateTo({ url: '/pages/profile/notifications' })
      break
    case 'help':
      uni.navigateTo({ url: '/pages/profile/help' })
      break
  }
}

const logout = () => {
  // 显示确认弹窗
  uni.showModal({
    title: '确认退出',
    content: '您确定要退出登录吗？',
    success: function (res) {
      if (res.confirm) {
        // 执行退出登录逻辑
        uni.reLaunch({
          url: '/pages/auth/login'
        })
      }
    }
  })
}
</script>

<style scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.profile-header {
  background: white;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
  text-align: center;
}

.avatar-section {
  position: relative;
  display: inline-block;
  margin-bottom: 30rpx;
}

.avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  border: 6rpx solid #667eea;
}

.avatar-edit {
  position: absolute;
  right: 0;
  bottom: 10rpx;
  background: white;
  border-radius: 50%;
  padding: 10rpx;
  box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.2);
}

.edit-icon {
  font-size: 24rpx;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.username {
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
}

.user-id {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 30rpx;
}

.user-stats {
  display: flex;
  justify-content: space-around;
  width: 100%;
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.stat-label {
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
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.achievements {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30rpx;
}

.achievement-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.achievement-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
}

.achievement-icon.earned {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.achievement-icon.locked {
  background: #f0f0f0;
  color: #ccc;
}

.achievement-info {
  display: flex;
  flex-direction: column;
}

.achievement-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 5rpx;
}

.achievement-desc {
  font-size: 22rpx;
  color: #999;
}

.wallet-info {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.balance-section {
  text-align: center;
}

.balance-label {
  font-size: 28rpx;
  color: #999;
  display: block;
  margin-bottom: 10rpx;
}

.balance-amount {
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.wallet-actions {
  display: flex;
  gap: 20rpx;
}

.wallet-button {
  flex: 1;
  height: 70rpx;
  border-radius: 35rpx;
  font-size: 26rpx;
  font-weight: bold;
}

.withdraw-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.record-button {
  background: #f0f0f0;
  color: #333;
}

.settings-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.setting-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  background: #f9f9f9;
  border-radius: 15rpx;
}

.setting-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
  width: 50rpx;
}

.setting-label {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

.setting-arrow {
  font-size: 36rpx;
  color: #ccc;
}

.logout-section {
  padding: 20rpx;
}

.logout-button {
  width: 100%;
  height: 80rpx;
  background: #ff4757;
  color: white;
  border-radius: 40rpx;
  font-size: 32rpx;
  font-weight: bold;
}
</style>
