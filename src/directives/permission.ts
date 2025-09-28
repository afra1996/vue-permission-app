import { useUserStore } from '@/store/userStore'

export const hasPermission = {
  //el 是被绑定的 DOM 元素（如 <button>,binding 是指令的绑定对象，其中 binding.value 就是你传入的权限字符串
  mounted(el, binding) {  
    const store = useUserStore()
    const { value } = binding
    const permissions = store.permissions
    
    if (value && !permissions.includes(value)) {
      el.parentNode && el.parentNode.removeChild(el)
    }
  }
}
