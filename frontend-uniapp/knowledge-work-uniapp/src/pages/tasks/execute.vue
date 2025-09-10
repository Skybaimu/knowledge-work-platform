<template>
  <view class="container">
    <view class="header">
      <view class="progress-bar">
        <progress 
          :percent="taskProgress" 
          activeColor="#667eea" 
          backgroundColor="#f0f0f0"
          stroke-width="8"
        />
      </view>
      <view class="header-info">
        <text class="task-title">{{ currentTask.title }}</text>
        <text class="task-step">{{ currentStepIndex + 1 }}/{{ taskSteps.length }}</text>
      </view>
    </view>
    
    <view class="content">
      <view class="step-content" v-if="currentStep">
        <text class="step-title">{{ currentStep.title }}</text>
        <text class="step-description">{{ currentStep.description }}</text>
        
        <!-- 内容展示 -->
        <view class="content-display" v-if="currentStep.type === 'content'">
          <rich-text class="content-html" :nodes="currentStep.content"></rich-text>
        </view>
        
        <!-- 选择题 -->
        <view class="quiz-display" v-if="currentStep.type === 'quiz'">
          <view class="quiz-question">{{ currentStep.question }}</view>
          <view 
            class="quiz-option" 
            v-for="(option, index) in currentStep.options" 
            :key="index"
            :class="{ selected: selectedOption === index }"
            @click="selectOption(index)"
          >
            <text class="option-letter">{{ String.fromCharCode(65 + index) }}.</text>
            <text class="option-text">{{ option }}</text>
          </view>
        </view>
        
        <!-- 编程题 -->
        <view class="code-display" v-if="currentStep.type === 'code'">
          <view class="code-editor">
            <textarea 
              class="code-input" 
              v-model="userCode" 
              placeholder="在此编写代码..."
              :auto-height="true"
            />
          </view>
          <view class="code-actions">
            <button class="action-button" @click="runCode">运行代码</button>
            <button class="action-button" @click="submitCode">提交代码</button>
          </view>
          <view class="code-output" v-if="codeOutput">
            <text class="output-label">输出结果：</text>
            <text class="output-content">{{ codeOutput }}</text>
          </view>
        </view>
      </view>
    </view>
    
    <view class="action-bar">
      <button 
        class="nav-button prev-button" 
        :disabled="currentStepIndex === 0"
        @click="prevStep"
      >
        上一步
      </button>
      <button 
        class="nav-button next-button" 
        :disabled="currentStepIndex === taskSteps.length - 1"
        @click="nextStep"
      >
        下一步
      </button>
      <button 
        class="nav-button submit-button" 
        v-if="currentStepIndex === taskSteps.length - 1"
        @click="submitTask"
      >
        提交任务
      </button>
    </view>
    
    <!-- 提交确认弹窗 -->
    <view class="modal" v-if="showSubmitModal">
      <view class="modal-content">
        <text class="modal-title">确认提交</text>
        <text class="modal-message">您确定要提交这个任务吗？提交后将无法修改。</text>
        <view class="modal-actions">
          <button class="modal-button cancel-button" @click="cancelSubmit">取消</button>
          <button class="modal-button confirm-button" @click="confirmSubmit">确认</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

// 数据定义
const currentStepIndex = ref(0)
const selectedOption = ref(-1)
const userCode = ref('')
const codeOutput = ref('')
const showSubmitModal = ref(false)

// 当前任务信息
const currentTask = ref({
  id: 1,
  title: 'JavaScript基础语法',
  description: '学习JavaScript变量、函数和控制结构'
})

// 任务步骤
const taskSteps = ref([
  {
    id: 1,
    title: '变量声明',
    description: '在JavaScript中，我们可以使用var、let和const来声明变量。',
    type: 'content',
    content: '<p>在JavaScript中，有三种声明变量的方式：</p><ul><li><strong>var</strong>：函数作用域，可以重复声明</li><li><strong>let</strong>：块级作用域，不能重复声明</li><li><strong>const</strong>：块级作用域，不能重新赋值</li></ul><pre><code>// 示例代码\nvar name = "张三";\nlet age = 25;\nconst city = "北京";\n</code></pre>'
  },
  {
    id: 2,
    title: '小测验',
    description: '请回答以下关于变量声明的问题',
    type: 'quiz',
    question: '在现代JavaScript开发中，推荐使用哪种方式声明不会重新赋值的变量？',
    options: [
      'var',
      'let',
      'const',
      '以上都可以'
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    title: '编程练习',
    description: '请编写一个函数来计算两个数的和',
    type: 'code',
    template: '// 请在此编写代码\nfunction add(a, b) {\n  \n}'
  }
])

// 计算属性
const currentStep = computed(() => {
  return taskSteps.value[currentStepIndex.value]
})

const taskProgress = computed(() => {
  return ((currentStepIndex.value + 1) / taskSteps.value.length) * 100
})

// 方法定义
const selectOption = (index: number) => {
  selectedOption.value = index
}

const runCode = () => {
  // 模拟代码运行
  codeOutput.value = '代码运行成功！\n结果：3'
  uni.showToast({
    title: '代码运行成功',
    icon: 'success'
  })
}

const submitCode = () => {
  // 模拟代码提交
  uni.showToast({
    title: '代码提交成功',
    icon: 'success'
  })
}

const prevStep = () => {
  if (currentStepIndex.value > 0) {
    currentStepIndex.value--
    selectedOption.value = -1
    userCode.value = ''
    codeOutput.value = ''
  }
}

const nextStep = () => {
  if (currentStepIndex.value < taskSteps.length - 1) {
    // 验证当前步骤是否完成
    if (validateCurrentStep()) {
      currentStepIndex.value++
      selectedOption.value = -1
      userCode.value = ''
      codeOutput.value = ''
    }
  }
}

const validateCurrentStep = () => {
  const step = currentStep.value
  
  if (step.type === 'quiz') {
    if (selectedOption.value === -1) {
      uni.showToast({
        title: '请选择一个答案',
        icon: 'none'
      })
      return false
    }
  } else if (step.type === 'code') {
    if (!userCode.value.trim()) {
      uni.showToast({
        title: '请编写代码',
        icon: 'none'
      })
      return false
    }
  }
  
  return true
}

const submitTask = () => {
  // 显示提交确认弹窗
  showSubmitModal.value = true
}

const cancelSubmit = () => {
  // 取消提交
  showSubmitModal.value = false
}

const confirmSubmit = () => {
  // 确认提交
  showSubmitModal.value = false
  
  // 模拟提交任务
  uni.showToast({
    title: '任务提交成功',
    icon: 'success'
  })
  
  // 延迟跳转到任务完成页面
  setTimeout(() => {
    uni.redirectTo({
      url: '/pages/tasks/complete?id=' + currentTask.value.id
    })
  }, 1500)
}

// 页面加载时的逻辑
onLoad((options) => {
  // 可以从options中获取任务ID并加载具体任务数据
  if (options && options.id) {
    console.log('执行任务，ID:', options.id)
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

.header {
  background: white;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
}

.progress-bar {
  margin-bottom: 20rpx;
}

.header-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.task-step {
  font-size: 24rpx;
  color: #999;
}

.content {
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 120rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
  min-height: 600rpx;
}

.step-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
  display: block;
}

.step-description {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 30rpx;
  line-height: 1.5;
  display: block;
}

.content-html {
  font-size: 26rpx;
  line-height: 1.6;
}

.quiz-question {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
}

.quiz-option {
  display: flex;
  align-items: center;
  padding: 20rpx;
  margin-bottom: 20rpx;
  background: #f9f9f9;
  border-radius: 15rpx;
  border: 2rpx solid #f0f0f0;
}

.quiz-option.selected {
  background: rgba(102, 126, 234, 0.1);
  border-color: #667eea;
}

.option-letter {
  font-weight: bold;
  color: #667eea;
  margin-right: 20rpx;
  width: 40rpx;
}

.option-text {
  font-size: 26rpx;
  color: #333;
  flex: 1;
}

.code-editor {
  margin-bottom: 30rpx;
}

.code-input {
  width: 100%;
  min-height: 200rpx;
  padding: 20rpx;
  background: #f9f9f9;
  border-radius: 15rpx;
  font-family: monospace;
  font-size: 24rpx;
  border: 2rpx solid #f0f0f0;
}

.code-actions {
  display: flex;
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.action-button {
  flex: 1;
  height: 70rpx;
  background: #667eea;
  color: white;
  border-radius: 10rpx;
  font-size: 26rpx;
}

.code-output {
  padding: 20rpx;
  background: #f0f0f0;
  border-radius: 15rpx;
}

.output-label {
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.output-content {
  font-family: monospace;
  font-size: 24rpx;
  color: #666;
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  padding: 20rpx;
  background: white;
  box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.1);
  gap: 20rpx;
}

.nav-button {
  flex: 1;
  height: 80rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  font-weight: bold;
}

.prev-button,
.next-button {
  background: #f0f0f0;
  color: #333;
}

.prev-button[disabled],
.next-button[disabled] {
  background: #f9f9f9;
  color: #ccc;
}

.submit-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 20rpx;
  padding: 40rpx;
  width: 80%;
  max-width: 600rpx;
}

.modal-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
  text-align: center;
}

.modal-message {
  font-size: 28rpx;
  color: #666;
  display: block;
  margin-bottom: 40rpx;
  text-align: center;
  line-height: 1.5;
}

.modal-actions {
  display: flex;
  gap: 20rpx;
}

.modal-button {
  flex: 1;
  height: 70rpx;
  border-radius: 35rpx;
  font-size: 26rpx;
  font-weight: bold;
}

.cancel-button {
  background: #f0f0f0;
  color: #333;
}

.confirm-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
</style>
