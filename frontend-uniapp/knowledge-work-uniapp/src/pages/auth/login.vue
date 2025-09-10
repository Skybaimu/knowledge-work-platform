<template>
  <view class="container">
    <view class="logo-section">
      <image class="logo" src="/static/logo.png" mode="aspectFit"></image>
      <text class="app-name">知识打工平台</text>
    </view>
    
    <view class="form-section">
      <view class="input-group">
        <view class="input-item">
          <text class="input-icon">👤</text>
          <input 
            class="form-input" 
            placeholder="请输入用户名或邮箱" 
            v-model="loginForm.username"
            type="text"
          />
        </view>
        
        <view class="input-item">
          <text class="input-icon">🔒</text>
          <input 
            class="form-input" 
            placeholder="请输入密码" 
            v-model="loginForm.password"
            type="password"
          />
        </view>
      </view>
      
      <view class="form-options">
        <view class="remember-me">
          <checkbox 
            class="checkbox" 
            :checked="loginForm.rememberMe" 
            @click="toggleRememberMe"
          />
          <text class="option-text">记住我</text>
        </view>
        <text class="forgot-password" @click="navigateToReset">忘记密码？</text>
      </view>
      
      <button class="login-button" @click="handleLogin">登录</button>
      
      <view class="divider">
        <text class="divider-text">或</text>
      </view>
      
      <view class="social-login">
        <view class="social-item" @click="loginWithWechat">
          <text class="social-icon">💬</text>
          <text class="social-text">微信登录</text>
        </view>
        <view class="social-item" @click="loginWithQQ">
          <text class="social-icon">🐧</text>
          <text class="social-text">QQ登录</text>
        </view>
      </view>
    </view>
    
    <view class="signup-section">
      <text class="signup-text">还没有账号？</text>
      <text class="signup-link" @click="navigateToSignup">立即注册</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 登录表单数据
const loginForm = ref({
  username: '',
  password: '',
  rememberMe: false
})

// 方法定义
const toggleRememberMe = () => {
  loginForm.value.rememberMe = !loginForm.value.rememberMe
}

const handleLogin = () => {
  // 表单验证
  if (!loginForm.value.username) {
    uni.showToast({
      title: '请输入用户名或邮箱',
      icon: 'none'
    })
    return
  }
  
  if (!loginForm.value.password) {
    uni.showToast({
      title: '请输入密码',
      icon: 'none'
    })
    return
  }
  
  // 模拟登录请求
  uni.showLoading({
    title: '登录中...'
  })
  
  // 这里应该调用实际的登录API
  setTimeout(() => {
    uni.hideLoading()
    
    // 模拟登录成功
    uni.showToast({
      title: '登录成功',
      icon: 'success'
    })
    
    // 跳转到首页
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/index'
      })
    }, 1500)
  }, 2000)
}

const navigateToReset = () => {
  uni.navigateTo({
    url: '/pages/auth/reset'
  })
}

const navigateToSignup = () => {
  uni.navigateTo({
    url: '/pages/auth/signup'
  })
}

const loginWithWechat = () => {
  uni.showToast({
    title: '微信登录功能开发中',
    icon: 'none'
  })
}

const loginWithQQ = () => {
  uni.showToast({
    title: 'QQ登录功能开发中',
    icon: 'none'
  })
}

// 页面加载时的逻辑
onLoad((options) => {
  // 可以从options中获取参数进行初始化
  console.log('登录页面加载', options)
})
</script>

<style scoped>
.container {
  padding: 40rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.logo-section {
  text-align: center;
  margin-bottom: 80rpx;
  margin-top: 100rpx;
}

.logo {
  width: 160rpx;
  height: 160rpx;
  margin-bottom: 30rpx;
}

.app-name {
  font-size: 48rpx;
  font-weight: bold;
  color: white;
}

.form-section {
  background: white;
  border-radius: 30rpx;
  padding: 40rpx;
  box-shadow: 0 20rpx 40rpx rgba(0,0,0,0.2);
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
  margin-bottom: 30rpx;
}

.input-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  background: #f9f9f9;
  border-radius: 20rpx;
}

.input-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
  color: #667eea;
}

.form-input {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40rpx;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 10rpx;
}

.checkbox {
  transform: scale(0.8);
}

.option-text {
  font-size: 24rpx;
  color: #666;
}

.forgot-password {
  font-size: 24rpx;
  color: #667eea;
}

.login-button {
  width: 100%;
  height: 80rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 40rpx;
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 40rpx;
}

.divider {
  position: relative;
  text-align: center;
  margin-bottom: 40rpx;
}

.divider-text {
  position: relative;
  background: white;
  padding: 0 20rpx;
  color: #999;
  font-size: 24rpx;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2rpx;
  background: #f0f0f0;
  z-index: -1;
}

.social-login {
  display: flex;
  justify-content: space-around;
}

.social-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
}

.social-icon {
  font-size: 48rpx;
}

.social-text {
  font-size: 24rpx;
  color: #666;
}

.signup-section {
  text-align: center;
  margin-top: 40rpx;
}

.signup-text {
  color: rgba(255, 255, 255, 0.8);
  font-size: 28rpx;
  margin-right: 20rpx;
}

.signup-link {
  color: white;
  font-size: 28rpx;
  font-weight: bold;
  text-decoration: underline;
}
</style>
