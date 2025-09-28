import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import CustomerInfo from '../views/CustomerInfo.vue'
import CustomerLevel from '../views/CustomerLevel.vue'
import BehaviorAnalysis from '../views/BehaviorAnalysis.vue'
import SocialRelations from '../views/SocialRelations.vue'
import { useUserStore } from '@/store/userStore'

const routes = [
  {
    path: '/login',
    component: Login
  },
  {
    path: '/',
    component: Dashboard,
    meta: { requiresAuth: true },
    children: [
      {
        path: 'info',
        component: CustomerInfo,
        meta: { requiresAdmin: true }
      },
      {
        path: 'level',
        component: CustomerLevel
      },
      {
        path: 'analysis',
        component: BehaviorAnalysis
      },
      {
        path: 'relations',
        component: SocialRelations,
        meta: { requiresAdmin: true }
      },
      // 默认子路由（访问 / 时默认显示的页面）
      // {
      //   path: '',
      //   redirect: 'level' // 可以改为 info 或 analysis，取决于你想默认显示哪个
      // }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})


// 全局前置守卫
router.beforeEach((to, from, next) => {
  console.log('to:', to, 'from:', from, 'next:', next)
  const userStore = useUserStore()
  const isAuthenticated = !!localStorage.getItem('token')

  // 获取最终匹配的路由（通常是叶子节点）
  const matchedMeta = to.matched[to.matched.length - 1]?.meta

  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const requiresAdmin = to.matched.some(record => record.meta.requiresAdmin)

  if (requiresAuth && !isAuthenticated) {
    next('/login') // 未登录跳转登录页
  } else if (requiresAdmin && userStore.role !== 'admin') {
    next('/') // 非管理员不能访问
  } else {
    next() // 放行
  }
})

export default router