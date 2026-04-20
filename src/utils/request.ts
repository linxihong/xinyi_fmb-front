import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { ElMessage, ElMessageBox, ElLoading } from "element-plus";
// import { localStorage } from '@/utils/storage';
import router from "@/router";
import useStore from "@/store";
import { clearLocalStorageExcept } from '../utils/localStorageUtil';

let loading = undefined as any;
function startLoading() {
  loading = ElLoading.service({
    lock: true,
    text: "数据加载中，请耐心等候",
    background: "rgba(0, 0, 0, 0.7)",
  });
}
function endLoading() {
  loading?.close();
}
// 创建 axios 实例
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,//环境上用'/api',本地用import.meta.env.VITE_APP_BASE_URL
  timeout: 1000000,
  headers: { "Content-Type": "application/json;charset=utf-8" },
});

// 请求拦截器
service.interceptors.request.use(
  (config: any) => {

    if (!config.headers) {
      throw new Error(`Expected 'config' and 'config.headers' not to be undefined`);
    }
    config.headers.ut = localStorage.getItem("ut");
    if (config.url === "/button/perm/list") {
      console.log("qingq")
      return config;
    } else {
      // startLoading();
      return config;
    }
  },
  (error: any) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const { code, msg } = response.data;
    if (code === "0") {
      // endLoading();
      return response.data;
    }
    if (code === "00000") {
      // endLoading();
      // if(window.localStorage.account === 'admin'){
      //   window.localStorage.clear();
      //   window.location.href = `${window.location.origin}/zimcs/login`;
      // }
      return response.data;
    }
    if (code === "99999") {
      const itemToKeep = ['plug_in', 'language', 'ThemeColor']
      const languageText = useStore().app.language === "zh-cn" ? "当前页面已失效，请重新登录" : 'The current page is invalid, please login again'
      ElMessageBox.confirm(languageText, useStore().app.language === "zh-cn" ? '提示' : 'Tips', {
        confirmButtonText: useStore().app.language === "zh-cn" ? '确定' : 'save',
        cancelButtonText: useStore().app.language === "zh-cn" ? '取消' : 'cancel',
        type: "warning",
      }).then(() => {

        clearLocalStorageExcept(itemToKeep)
        // endLoading();
        router.push(`/login`);
      });
    } else {
      // 响应数据为二进制流处理(Excel导出)
      if (response.data instanceof ArrayBuffer) {
        // endLoading();
        return response;
      }
      // 响应数据为pdf
      if (response.data instanceof Blob) {
        // endLoading();
        return response;
      }
      if (msg === "40001") {
        ElMessage({
          message: useStore().app.language === "zh-cn" ? '用户密码错误，请检测是竹云账号还是系统账号登录？' : 'User password is wrong, please check whether it is Zhuyun account or system account login',
          type: "error",
        });
        useStore().app.password_status = true
        return
      }
      ElMessage({
        message: msg || "系统出错",
        type: "error",
      });
      // endLoading();
      return Promise.reject(new Error(msg || "Error"));
    }
  },
  (error: any) => {
    console.log(error, "Error:");
    return error.response.data;
  }
);

// 导出 axios 实例
export default service;
