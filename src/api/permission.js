// src/api/permission.js
import request from '@/api/request'

// 获取用户权限列表
export function getPermissionsByRole(role) {
  return request({
    url: '/permissions',
    method: 'get',
    params: { role }
  })
}