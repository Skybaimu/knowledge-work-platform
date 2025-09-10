<template>
  <view class="container">
    <view class="back-button" @click="goBack">
      <text class="back-icon">←</text>
    </view>
    
    <view class="logo-section">
      <image class="logo" src="/static/logo.png" mode="aspectFit"></image>
      <text class="app-name">知识打工平台</text>
      <text class="subtitle">重置密码</text>
    </view>
    
    <view class="form-section">
      <view class="step-indicator">
        <view class="step" :class="{ active: currentStep === 1 }">
          <text class="step-number">1</text>
          <text class="step-label">验证身份</text>
        </view>
        <view class="step-divider"></view>
        <view class="step" :class="{ active: currentStep === 2 }">
          <text class="step-number">2</text>
          <text class="step-label">重置密码</text>
        </view>
        <view class="step-divider"></view>
        <view class="step" :class="{ active: currentStep === 3 }">
          <text class="step-number">3</text>
          <text class="step-label">完成</text>
        </view>
      </view>
      
      <!-- 步骤1: 验证身份 -->
      <view class="step-content" v-if="currentStep === 1">
        <view class="input-group">
          <view class="input-item">
            <text class="input-icon">✉️</text>
            <input 
              class="form-input" 
              placeholder="请输入注册邮箱" 
              v-model="resetForm.email"
              type="text"
            />
          </view>
        </view>
        
        <view class="captcha-section">
          <view class="input-item">
            <text class="input-icon">🔢</text>
            <input 
              class="form-input" 
              placeholder="请输入验证码" 
              v-model="resetForm.captcha"
              type="text"
            />
          </view>
          <button 
            class="captcha-button" 
            :disabled="captchaDisabled"
            @click="sendCaptcha"
          >
            {{ captchaButtonText }}
          </button>
        </view>
        
        <button class="next-button" @click="verifyIdentity">下一步</button>
      </view>
      
      <!-- 步骤2: 重置密码 -->
      <view class="step-content" v-if="currentStep === 2">
        <view class="input-group">
          <view class="input-item">
            <text class="input-icon">🔒</text>
            <input 
              class="form-input" 
              placeholder="请输入新密码" 
              v-model="resetForm.newPassword"
              type="password"
            />
          </view>
          
          <view class="input-item">
            <text class="input-icon">🔒</text>
            <input 
              class="form-input" 
              placeholder="请确认新密码" 
              v-model="resetForm.confirmPassword"
              type="password"
            />
          </view>
        </view>
        
        <view class="password-requirements">
          <text class="requirements-title">密码要求：</text>
          <view class="requirement-item" :class="{ satisfied: passwordLengthValid }">
            <text class="requirement-icon">✓</text>
            <text class="requirement-text">至少6个字符</text>
          </view>
          <view class="requirement-item" :class="{ satisfied: passwordComplexityValid }">
            <text class="requirement-icon">✓</text>
            <text class="requirement-text">包含字母和数字</text>
          </view>
        </view>
        
        <button class="next-button" @click="resetPassword">重置密码</button>
      </view>
      
      <!-- 步骤3: 完成 -->
      <view class="step-content success-content" v-if="currentStep === 3">
        <view class="success-icon">✅</view>
        <text class="success-title">密码重置成功</text>
        <text class="success-message">您的密码已成功重置，请使用新密码登录。</text>
        <button class="login-button" @click="navigateToLogin">立即登录</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 数据定义
const currentStep = ref(1)
const captchaDisabled = ref(false)
const captchaCountdown = ref(0)
const captchaTimer = ref<NodeJS.Timeout | null>(null)

// 重置表单数据
const resetForm = ref({
  email: '',
  captcha: '',
  newPassword: '',
  confirmPassword: ''
})

// 计算属性
const captchaButtonText = computed(() => {
  if (captchaCountdown.value > 0) {
    return `${captchaCountdown.value}秒后重发`
  }
  return '发送验证码'
})

const passwordLengthValid = computed(() => {
  return resetForm.value.newPassword.length >= 6
})

const passwordComplexityValid = computed(() => {
  const hasLetter = /[a-zA-Z]/.test(resetForm.value.newPassword)
  const hasNumber = /\d/.test(resetForm.value.newPassword)
  return hasLetter && hasNumber
})

// 方法定义
const goBack = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  } else {
    uni.navigateBack()
  }
}

const sendCaptcha = () => {
  // 验证邮箱格式
  if (!resetForm.value.email) {
    uni.showToast({
      title: '请输入邮箱',
      icon: 'none'
    })
    return
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(resetForm.value.email)) {
    uni.showToast({
      title: '请输入正确的邮箱格式',
      icon: 'none'
    })
    return
  }
  
  // 模拟发送验证码
  uni.showToast({
    title: '验证码已发送',
    icon: 'success'
  })
  
  // 开始倒计时
  captchaCountdown.value = 60
  captchaDisabled.value = true
  
  captchaTimer.value = setInterval(() => {
    captchaCountdown.value--
    if (captchaCountdown.value <= 0) {
      if (captchaTimer.value) clearInterval(captchaTimer.value)
      captchaDisabled.value = false
    }
  }, 1000)
}

const verifyIdentity = () => {
  // 验证表单
  if (!resetForm.value.email) {
    uni.showToast({
      title: '请输入邮箱',
      icon: 'none'
    })
    return
  }
  
  if (!resetForm.value.captcha) {
    uni.showToast({
      title: '请输入验证码',
      icon: 'none'
    })
    return
  }
  
  // 模拟验证身份
  uni.showLoading({
    title: '验证中...'
  })
  
  setTimeout(() => {
    uni.hideLoading()
    
    // 模拟验证成功
    uni.showToast({
      title: '身份验证成功',
      icon: 'success'
    })
    
    // 进入下一步
    currentStep.value = 2
  }, 1500)
}

const resetPassword = () => {
  // 验证表单
  if (!resetForm.value.newPassword) {
    uni.showToast({
      title: '请输入新密码',
      icon: 'none'
    })
    return
  }
  
  if (!passwordLengthValid.value) {
    uni.showToast({
      title: '密码长度不能少于6位',
      icon: 'none'
    })
    return
  }
  
  if (!passwordComplexityValid.value) {
    uni.showToast({
      title: '密码必须包含字母和数字',
      icon: 'none'
    })
    return
  }
  
  if (resetForm.value.newPassword !== resetForm.value.confirmPassword) {
    uni.showToast({
      title: '两次输入的密码不一致',
      icon: 'none'
    })
    return
  }
  
  // 模拟重置密码
  uni.showLoading({
    title: '重置中...'
  })
  
  setTimeout(() => {
    uni.hideLoading()
    
    // 模拟重置成功
    uni.showToast({
      title: '密码重置成功',
      icon: 'success'
    })
    
    // 进入完成步骤
    currentStep.value = 3
  }, 1500)
}

const navigateToLogin = () => {
  uni.redirectTo({
    url: '/pages/auth/login'
  })
}

// 页面加载时的逻辑
onLoad((options) => {
  // 可以从options中获取参数进行初始化
  console.log('重置密码页面加载', options)
})

// 组件销毁时清除定时器
onUnmounted(() => {
  if (captchaTimer.value) {
    clearInterval(captchaTimer.value)
  }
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
  margin-bottom: 40rpx;
  margin-top: 20rpx;
}

.logo {
  width: 100rpx;
  height: 100rpx;
  margin-bottom: 15rpx;
}

.app-name {
  font-size: 32rpx;
  font-weight: bold;
  color: white;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.form-section {
  background: white;
  border-radius: 30rpx;
  padding: 40rpx;
  box-shadow: 0 20rpx 40rpx rgba(0,0,0,0.2);
}

.step-indicator {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 60rpx;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.step-number {
  width: 50rpx;
  height: 50rpx;
  border-radius: 50%;
  background: #f0f0f0;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.step.active .step-number {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.step-label {
  font-size: 22rpx;
  color: #999;
}

.step.active .step-label {
  color: #333;
  font-weight: bold;
}

.step-divider {
  flex: 1;
  height: 2rpx;
  background: #f0f0f0;
  margin: 0 20rpx;
}

.step-content {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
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

.captcha-section {
  display: flex;
  gap: 20rpx;
}

.captcha-button {
  height: 80rpx;
  background: #667eea;
  color: white;
  border-radius: 20rpx;
  font-size: 24rpx;
  padding: 0 20rpx;
  white-space: nowrap;
}

.captcha-button[disabled] {
  background: #ccc;
  color: #999;
}

.next-button,
.login-button {
  width: 100%;
  height: 80rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 40rpx;
  font-size: 32rpx;
  font-weight: bold;
}

.password-requirements {
  background: #f9f9f9;
  border-radius: 20rpx;
  padding: 30rpx;
}

.requirements-title {
  font-size: 26rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
}

.requirement-item {
  display: flex;
  align-items: center;
  gap: 15rpx;
  margin-bottom: 15rpx;
}

.requirement-item:last-child {
  margin-bottom: 0;
}

.requirement-icon {
  color: #ccc;
}

.requirement-item.satisfied .requirement-icon {
  color: #4CAF50;
}

.requirement-text {
  font-size: 24rpx;
  color: #999;
}

.requirement-item.satisfied .requirement-text {
  color: #333;
}

.success-content {
  text-align: center;
  align-items: center;
}

.success-icon {
  font-size: 80rpx;
  margin-bottom: 30rpx;
}

.success-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.success-message {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 40rpx;
  line-height: 1.5;
}
</style>
