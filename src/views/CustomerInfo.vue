<template>
    <div>
      <h2>客户信息维护</h2>
      <button v-if="isAdmin">新增客户</button>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  import { useUserStore } from '@/store/userStore'
  
  const userStore = useUserStore()
  const isAdmin = computed(() => userStore.role === 'admin')
  </script>