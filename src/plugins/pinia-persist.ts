import { PiniaPluginContext } from 'pinia'

export function piniaPersist({ store }: PiniaPluginContext) {
    // 初始化时读取本地存储
    const savedState = localStorage.getItem('piniaState')
    if (savedState) {
        store.$patch(JSON.parse(savedState))
    }

    // 监听变化
    store.$subscribe((_, state) => {
        localStorage.setItem('piniaState', JSON.stringify(state))
    }, { deep: true })
}
