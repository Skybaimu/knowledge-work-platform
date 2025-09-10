<template>
  <view class="container">
    <view class="back-button" @click="goBack">
      <text class="back-icon">←</text>
    </view>
    
    <view class="logo-section">
      <image class="logo" src="/static/logo.png" mode="aspectFit"></image>
      <text class="app-name">知识打工平台</text>
      <text class="subtitle">创建新账号</text>
    </view>
    
    <view class="form-section">
      <view class="input-group">
        <view class="input-item">
          <text class="input-icon">👤</text>
          <input 
            class="form-input" 
            placeholder="请输入用户名" 
            v-model="signupForm.username"
            type="text"
          />
        </view>
        
        <view class="input-item">
          <text class="input-icon">✉️</text>
          <input 
            class="form-input" 
            placeholder="请输入邮箱" 
            v-model="signupForm.email"
            type="text"
          />
        </view>
        
        <view class="input-item">
          <text class="input-icon">🔒</text>
          <input 
            class="form-input" 
            placeholder="请输入密码" 
            v-model="signupForm.password"
            type="password"
          />
        </view>
        
        <view class="input-item">
          <text class="input-icon">🔒</text>
          <input 
            class="form-input" 
            placeholder="请确认密码" 
            v-model="signupForm.confirmPassword"
            type="password"
          />
        </view>
      </view>
      
      <view class="agreement">
        <checkbox 
          class="checkbox" 
          :checked="signupForm.agree" 
          @click="toggleAgreement"
        />
        <text class="agreement-text">我已阅读并同意</text>
        <text class="agreement-link" @click="showTerms">用户协议</text>
        <text class="agreement-text">和</text>
        <text class="agreement-link" @click="showPrivacy">隐私政策</text>
      </view>
      
      <button 
        class="signup-button" 
        :disabled="!signupForm.agree"
        @click="handleSignup"
      >
        注册
      </button>
    </view>
    
    <view class="login-section">
      <text class="login-text">已有账号？</text>
      <text class="login-link" @click="navigateToLogin">立即登录</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 注册表单数据
const signupForm = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  agree: false
})

// 方法定义
const goBack = () => {
  uni.navigateBack()
}

const toggleAgreement = () => {
  signupForm.value.agree = !signupForm.value.agree
}

const showTerms = () => {
  uni.showToast({
    title: '用户协议页面开发中',
    icon: 'none'
  })
}

const showPrivacy = () => {
  uni.showToast({
    title: '隐私政策页面开发中',
    icon: 'none'
  })
}

const handleSignup = () => {
  // 表单验证
  if (!signupForm.value.username) {
    uni.showToast({
      title: '请输入用户名',
      icon: 'none'
    })
    return
  }
  
  if (!signupForm.value.email) {
    uni.showToast({
      title: '请输入邮箱',
      icon: 'none'
    })
    return
  }
  
  // 邮箱格式验证
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(signupForm.value.email)) {
    uni.showToast({
      title: '请输入正确的邮箱格式',
      icon: 'none'
    })
    return
  }
  
  if (!signupForm.value.password) {
    uni.showToast({
      title: '请输入密码',
      icon: 'none'
    })
    return
  }
  
  if (signupForm.value.password.length < 6) {
    uni.showToast({
      title: '密码长度不能少于6位',
      icon: 'none'
    })
    return
  }
  
  if (signupForm.value.password !== signupForm.value.confirmPassword) {
    uni.showToast({
      title: '两次输入的密码不一致',
      icon: 'none'
    })
    return
  }
  
  if (!signupForm.value.agree) {
    uni.showToast({
      title: '请同意用户协议和隐私政策',
      icon: 'none'
    })
    return
  }
  
  // 模拟注册请求
  uni.showLoading({
    title: '注册中...'
  })
  
  // 这里应该调用实际的注册API
  setTimeout(() => {
    uni.hideLoading()
    
    // 模拟注册成功
    uni.showToast({
      title: '注册成功',
      icon: 'success'
    })
    
    // 跳转到登录页面
    setTimeout(() => {
      uni.redirectTo({
        url: '/pages/auth/login'
      })
    }, 1500)
  }, 2000)
}

const navigateToLogin = () => {
  uni.navigateTo({
    url: '/pages/auth/login'
  })
}

// 页面加载时的逻辑
onLoad((options) => {
  // 可以从options中获取参数进行初始化
  console.log('注册页面加载', options)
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

.back-button {
  margin-bottom: 20rpx;
}

.back-icon {
  color: white;
  font-size: 40rpx;
}

.logo-section {
  text-align: center;
  margin-bottom: 60rpx;
  margin-top: 40rpx;
}

.logo {
  width: 120rpx;
  height: 120rpx;
  margin-bottom: 20rpx;
}

.app-name {
  font-size: 36rpx;
  font-weight: bold;
  color: white;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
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

.agreement {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10rpx;
  margin-bottom: 40rpx;
}

.checkbox {
  transform: scale(0.8);
}

.agreement-text {
  font-size: 24rpx;
  color: #666;
}

.agreement-link {
  font-size: 24rpx;
  color: #667eea;
  text-decoration: underline;
}

.signup-button {
  width: 100%;
  height: 80rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 40rpx;
  font-size: 32rpx;
  font-weight: bold;
}

.signup-button[disabled] {
  background: #ccc;
  color: #999;
}

.login-section {
  text-align: center;
  margin-top: 40rpx;
}

.login-text {
  color: rgba(255, 255, 255, 0.8);
  font-size: 28rpx;
  margin-right: 20rpx;
}

.login-link {
  color: white;
  font-size: 28rpx;
  font-weight: bold;
  text-decoration: underline;
}
</style>
