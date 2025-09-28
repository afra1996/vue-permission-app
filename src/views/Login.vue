<template>
    <div class="login-container">
      <h2>登录页</h2>
      <input v-model="username" placeholder="用户名" />
      <input v-model="password" type="password" placeholder="密码" />
      <button @click="handleLogin">登录</button>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useUserStore } from '@/store/userStore'
  import { login } from '@/api/mockApi'
    // import { login } from '@/api/login'
  
  const username = ref('')
  const password = ref('')
  const router = useRouter()
  const userStore = useUserStore()
  
  const handleLogin = async () => {
    try {
    //   const res = await login({
    //     username:username.value, 
    //     password:password.value
    //   })
    const res = await login(
        username.value, password.value
      )
      // 假设后端返回格式为 { token, role }
      localStorage.setItem('token', res.token)
      userStore.setUserInfo(res.role)
      router.push('/')
    } catch (err) {
      alert(err.message || '登录失败')
    }
  }
  </script>