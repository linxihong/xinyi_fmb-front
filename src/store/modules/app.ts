import { AppState } from './types';
import { localStorage } from '@/utils/storage';
import { defineStore } from 'pinia';
import { getLanguage } from '@/lang/index';
import { allMenuApi, allButtonApi } from "@/api/auth";

const useAppStore = defineStore({
  id: 'app',
  state: (): AppState => ({
    menuMode: localStorage.get('menuMode') ? localStorage.get('menuMode') : 'horizontal',
    sidebar: {
      opened: true,
    },
    language: getLanguage(),
    size: localStorage.get('size') || 'default',
    routes: localStorage.get('menus') ? localStorage.get('menus') : [],
    buttons: [],
    userName:'',
    currentPath: '',
    firstMenu: '',
    secondMenu: [],
    colorStyle: 'dark',
    password_status: false,
    //在右上角区域 监控看板相关的
    dashboard: {
      visible: false,     // 是否可见
      activeLayout: null, // 当前激活/选中的建模
      region: 'all',      // 显示前段 后段 还是所有 front back all
    }
  }),
  actions: {
    changeMenuMode(mode: string) {
      localStorage.set('menuMode', mode);
      this.menuMode = mode;
    },
    toggleSidebar() {
      this.sidebar.opened = !this.sidebar.opened;
    },
    setLanguage(language: string) {
      this.language = language;
      localStorage.set('language', language);
    },
    setFirstMenu(id: any) {
      this.firstMenu = id;
    },
    setSecondMenu(SecondMenu: any) {
      this.secondMenu = SecondMenu;
    },
    getAllMenu() {// 获取所有菜单
      return new Promise(async (resolve, reject) => {
        allMenuApi({
          platform: 1
        })
          .then(res => {
            this.routes = res.data;
            localStorage.set('menus', this.routes);
            this.userName = window.localStorage.getItem('name');
            window.localStorage.getItem
            resolve(res.data);
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    getAllButton(path: any) {// 获取所有菜单
      let routes = localStorage.get('menus');
      let id = this.getPathId(routes, path);
      return new Promise((resolve, reject) => {
        allButtonApi({
          dataId: id
        })
          .then(res => {
            this.buttons = res.data;
            resolve(res.data);
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    getPathId(routes: any, path: any): any {
      if(routes && routes.length > 0){
        for (let i = 0; i < routes.length; i++) {
          let item = routes[i];
          if (path === item.relObj.url) {
            return item.relObj.dataId;
          } else {
            if (item.children && item.children.length > 0) {
              return this.getPathId(item.children, path)
            }
          }
        }
      }
    }
  },
});

export default useAppStore;
