// import { defineStore } from 'pinia'

// export const useUserStore = defineStore('user', {
//   state: () => ({
//     role: '',
//     permissions: []
//   }),
//   actions: {
//     setUserInfo(role) {
//       this.role = role
//       this.permissions = role === 'admin' 
//         ? ['customer:edit', 'customer:delete', 'report:export']
//         : ['report:view']
//     }
//   }
//     //权限来自接口获取，动态控制
//     //   actions: {
//     //     async setUserInfo(role) {
//     //       this.role = role
//     //       const res = await fetch(`/api/permissions?role=${role}`)
//     //       const data = await res.json()
//     //       this.permissions = data
//     //     }
//     //   }
// })


// src/store/userStore.js
import { defineStore } from 'pinia'
import { getPermissionsByRole } from '@/api/permission'

// 缓存权限，避免重复请求
const permissionCache = {}

export const useUserStore = defineStore('user', {
  state: () => ({
    role: '',
    permissions: []
  }),
  actions: {
    async setUserInfo(role) {
      this.role = role

      // 1️⃣ 先检查缓存中是否有权限数据
      if (permissionCache[role]) {
        this.permissions = permissionCache[role]
        return
      }

      try {
        // 2️⃣ 调用接口获取权限
        const res = await getPermissionsByRole(role)

        // 3️⃣ 设置权限并缓存
        this.permissions = res.data || []

        // 4️⃣ 加入缓存，下次直接使用
        permissionCache[role] = this.permissions
      } catch (error) {
        console.error('获取权限失败:', error)
        // 5️⃣ 接口出错时设置默认权限
        this.permissions = role === 'admin' 
          ? ['customer:edit', 'customer:delete', 'report:export']
          : ['report:view']
      }
    }
  }
})