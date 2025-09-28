// src/api/login.js
import request from '@/api/request'

export function login(data) {
  return request.post('/login', data)
}

// // 示例：获取用户信息
// export function getUserInfo() {
//   return request.get('/user/info')
// }