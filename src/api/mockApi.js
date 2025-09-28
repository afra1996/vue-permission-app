// src/api/mockApi.js
export const login = (username, password) => {
    if (username === 'admin' && password === '123456') {
      return Promise.resolve({ token: 'abc123', role: 'admin' })
    } else if (username === 'user' && password === '123456') {
      return Promise.resolve({ token: 'xyz789', role: 'user' })
    } else {
      return Promise.reject(new Error('用户名或密码错误'))
    }
  }