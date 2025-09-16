import axios from "axios";

const api = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL,
  timeout: 10000,
});

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 400) {
      // 打印完整错误响应（调试用）
      console.log("原始错误响应:", error.response.data);

      // 尝试提取验证错误
      if (error.response.data?.errors) {
        const firstError = Object.values(error.response.data.errors)[0]?.[0];
        if (firstError) return Promise.reject(new Error(firstError));
      }

      // 返回原始错误消息
      return Promise.reject(new Error(error.response.data?.title || error.response.data?.Message || "请求参数错误"));
    }
    
    // 其他状态码的错误处理
    if (error.response?.data) {
      console.log("错误响应:", error.response.data);
      
      // 处理字符串类型的错误响应
      if (typeof error.response.data === 'string') {
        // 提取第一个冒号后的内容，并在第一个"at"处截断
        const errorString = error.response.data;
        const colonIndex = errorString.indexOf(':');
        let errorMessage = errorString;
        
        if (colonIndex !== -1) {
          errorMessage = errorString.substring(colonIndex + 1).trim();
          // 找到第一个"at"的位置并截断
          const atIndex = errorMessage.indexOf(' at ');
          if (atIndex !== -1) {
            errorMessage = errorMessage.substring(0, atIndex).trim();
          }
        }
        
        return Promise.reject(new Error(errorMessage));
      }
      
      // 处理对象类型的错误响应
      const errorData = error.response.data;
      if (errorData.message) {
        return Promise.reject(new Error(errorData.message));
      } else if (errorData.title) {
        return Promise.reject(new Error(errorData.title));
      } else if (errorData.Message) {
        return Promise.reject(new Error(errorData.Message));
      }
    }

    // 处理网络错误等其他错误
    if (error.message.includes('Network Error')) {
      return Promise.reject(new Error("网络连接失败"));
    }
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error("请求超时"));
    }
    
    return Promise.reject(error);
  }
);

export default api;