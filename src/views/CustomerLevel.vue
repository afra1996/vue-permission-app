<template>
    <div>
      <h2>客户资产等级</h2>
      <button v-permission="'report:export'">导出报表</button>
      <button v-permission="'customer:edit'">编辑资产</button>
    </div>
  </template>
  
  <script setup>
  import { hasPermission } from '@/directives/permission'
  import { useUserStore } from '@/store/userStore'
  
  const store = useUserStore()
  </script>
  