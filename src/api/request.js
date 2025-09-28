import axios from 'axios'

const service=axios.create({
    baseURL:import.meta.env.VITE_APP_BASE_API,
    // baseURL:'/api',
    timeout:5000
})

//请求拦截器
service.interceptors.request.use(
    config=>{
        const token=localStorage.getItem('token')
        if(token){
            config.headers['Authorization']=`Bearer${token}`
        }
        return config
    },
    error=>{
        return Promise.reject(error)
    }
)

//响应拦截器
service.interceptors.response.use(
    response=>{
        return response.data
    },
    error=>{
        const status=error.response?.status
        if(status===401){
            //未授权，跳转登录页
            window.location.href='/login'
        }else{
            console.error('API Error',error)
        }
        return Promise.reject(error)
    }
)

export default service