<template>
    <div class="dashboard-container">
        <h1>欢迎来到后台首页</h1>
        <Sidebar />
        <div class="main-content">
            <router-view />
        </div>
    </div>
</template>
  
<script setup>
import Sidebar from '@/components/Sidebar.vue'
</script>
  
<style scoped>
  /* .dashboard-container {
    display: flex;
  } */
  .main-content {
    flex: 1;
    padding: 20px;
  }
</style>