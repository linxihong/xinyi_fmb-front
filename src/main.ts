import { createApp, Directive } from "vue";
import App from "./App.vue";
import router from "@/router";
import { createPinia } from "pinia";

import ElementPlus from "element-plus";
import "element-plus/theme-chalk/index.css";

import "@/permission";
import ConfigTable from "@/components/ConfigTable/index.vue";
import Pagination from "@/components/Pagination/index.vue";
import SvgIcon from "@/components/SvgIcon/index.vue";
import CustomInput from "@/components/Input/index.vue";
import { vHasPerm, vFocus } from "@/directive/index";
// 引入svg注册脚本
import "virtual:svg-icons-register";
// 引入主题文件
import './styles/theme.scss';
import tool from "./utils/watchLocalStorage";
// 国际化
import i18n from "@/lang/index";
import $UCore from './utils/UCore.js'

// 自定义样式
import "@/styles/index.scss";
const app = createApp(App);
// 将随机数挂载到原型, 实现所有组件共享
app.config.globalProperties.$UCore = $UCore

// 导入所有图标并进行全局注册
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

// 全局方法
app.config.globalProperties.$vars = "";

import { ElLoading, ElScrollbar, ElMessage } from "element-plus";
const plugins = [ElLoading];
const components = [ElScrollbar];
plugins.forEach((plugin) => {
  app.use(plugin);
});
components.forEach((component) => {
  app.component(component.name, component);
});
const ElMessageCfg = { duration: 2000, customClass: "globalElMessageStyle" };
app.config.globalProperties.$ElMessage = (msg: any) => {
  return ElMessage({ message: msg, ...ElMessageCfg });
};
app.config.globalProperties.$ElMessage.success = (msg: any) => {
  return ElMessage.success({ message: msg, ...ElMessageCfg });
};
app.config.globalProperties.$ElMessage.warning = (msg: any) => {
  return ElMessage.warning({ message: msg, ...ElMessageCfg });
};
app.config.globalProperties.$ElMessage.info = (msg: any) => {
  return ElMessage.info({ message: msg, ...ElMessageCfg });
};
app.config.globalProperties.$ElMessage.error = (msg: any) => {
  return ElMessage.error({ message: msg, ...ElMessageCfg });
};

// 注册全局组件
app.directive("hasPerm", vHasPerm)
  .directive("hasFocus", vFocus)
  .component("pagination", Pagination)
  .component("ConfigTable", ConfigTable)
  .component("svg-icon", SvgIcon)
  .component("CustomInput", CustomInput)
  .use(createPinia())
  .use(tool)
  .use(router)
  .use(ElementPlus, { size: "small", zIndex: 3000 })
  .use(i18n)
  .mount("#app");
// app.directive('hasPerm',directive['hasPerm'])
