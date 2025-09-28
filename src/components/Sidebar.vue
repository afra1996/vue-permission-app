<template>
  <aside class="sidebar" :class="{ 'sidebar--mobile': isMobile }">
    <div class="sidebar-header">
      <h2 class="sidebar-title">权限管理</h2>
      <!-- 移动端侧边栏开关 -->
      <button v-if="isMobile" class="sidebar-toggle" @click="toggleSidebar">
        <!-- 移动端汉堡菜单 -->
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
    <nav class="sidebar-nav" :class="{ 'sidebar-nav--open': sidebarOpen }">
      <ul class="nav-list">
        <li v-for="item in filteredMenu" :key="item.path" class="nav-item">
          <router-link
            :to="item.path"
            class="nav-link"
            @click="closeSidebarOnMobile"
          >
            {{ item.title }}
          </router-link>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from "vue";
import { useUserStore } from "@/store/userStore";

const userStore = useUserStore();
const isMobile = ref(false);
const sidebarOpen = ref(false);

const menu = [
  { title: "客户信息维护", path: "/info", roles: ["admin"] },
  { title: "客户资产等级", path: "/level", roles: ["admin", "user"] },
  { title: "客户行为分析", path: "/analysis", roles: ["admin", "user"] },
  { title: "客户社会关系", path: "/relations", roles: ["admin"] },
];

const filteredMenu = computed(() => {
  return menu.filter((item) => {
    const hasPermission = checkPermission(item.roles);
    console.log(`菜单【${item.title}】权限检查结果:`, hasPermission);
    return hasPermission;
  });
});

const checkPermission = (requiredRoles) => {
  if (!requiredRoles) return true;
  console.log("userStore.role", userStore.role);
  console.log("typeof userStore.role:", typeof userStore.role);
  return requiredRoles.includes(userStore.role);
};

const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768;
  if (!isMobile.value) {
    sidebarOpen.value = false;
  }
};

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value;
};

const closeSidebarOnMobile = () => {
  if (isMobile.value) {
    sidebarOpen.value = false;
  }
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
.sidebar {
  background: var(--color-background-soft);
  border-right: 1px solid var(--color-border);
  min-height: 100vh;
  width: 250px;
  transition: all 0.3s ease;
}

.sidebar-header {
  padding: 1rem;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sidebar-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
}

.sidebar-toggle {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.sidebar-toggle span {
  width: 20px;
  height: 2px;
  background: var(--color-text);
  margin: 2px 0;
  transition: 0.3s;
}

.sidebar-nav {
  padding: 1rem 0;
}

.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  margin: 0;
}

.nav-link {
  display: block;
  padding: 0.75rem 1.5rem;
  color: var(--color-text);
  text-decoration: none;
  transition: all 0.3s ease;
  border-left: 3px solid transparent;
}

.nav-link:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

.nav-link.router-link-active {
  background: var(--color-background-mute);
  color: var(--color-heading);
  border-left-color: hsla(160, 100%, 37%, 1);
}

/* 移动端样式 */
@media (max-width: 767px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: -250px;
    z-index: 1000;
    width: 250px;
    box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  }

  .sidebar--mobile {
    left: 0;
  }

  .sidebar-toggle {
    display: flex;
  }

  .sidebar-nav {
    display: none;
  }

  .sidebar-nav--open {
    display: block;
  }

  .nav-link {
    padding: 1rem 1.5rem;
    font-size: 1rem;
    min-height: 44px;
    display: flex;
    align-items: center;
  }
}

/* 平板样式 */
@media (min-width: 768px) and (max-width: 1023px) {
  .sidebar {
    width: 200px;
  }

  .sidebar-header {
    padding: 0.75rem;
  }

  .sidebar-title {
    font-size: 1.1rem;
  }
}

/* 桌面端样式 */
@media (min-width: 1024px) {
  .sidebar {
    position: relative;
    left: 0;
    width: 250px;
  }

  .sidebar-toggle {
    display: none;
  }

  .sidebar-nav {
    display: block;
  }
}
</style>
