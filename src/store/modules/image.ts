import { defineStore } from 'pinia';
import store from "@/store";

// 利用store()修改其他module的state值活使用方法
const useImageStore = defineStore({
  id: 'image',
  state: () => ({

  }),
  actions: {

  },
});

export default useImageStore;
