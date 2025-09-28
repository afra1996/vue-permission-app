<template>
  <div class="app-container">
    <Sidebar />
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const isMobile = ref(false);

const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768;
};

onMounted(() => {
  checkScreenSize();
  window.addEventListener("resize", checkScreenSize);
});

onUnmounted(() => {
  window.removeEventListener("resize", checkScreenSize);
});
</script>

<style scoped>
.app-container {
  display: flex;
  min-height: 100vh;
  width: 100%;
}

.main-content {
  flex: 1;
  padding: 1rem;
  overflow-x: hidden;
}

/* 移动端布局 */
@media (max-width: 767px) {
  .app-container {
    flex-direction: column;
  }

  .main-content {
    padding: 0.5rem;
    min-height: calc(100vh - 60px);
  }
}

/* 平板布局 */
@media (min-width: 768px) and (max-width: 1023px) {
  .main-content {
    padding: 1rem;
  }
}

/* 桌面端布局 */
@media (min-width: 1024px) {
  .main-content {
    padding: 2rem;
    max-width: calc(100% - 250px);
  }
}
</style>
