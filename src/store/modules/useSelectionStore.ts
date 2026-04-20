import { defineStore } from 'pinia'  
  
export const useSelectionStore = defineStore('selection', {  
  state: () => ({  
    multipleSelection: [] // 初始化为空数组  
  }),  
  actions: {  
    // 用来更新multipleSelection的方法  
    setMultipleSelection(val) {  
      this.multipleSelection = val;  
    },  
    // 你可以添加其他action，比如删除特定ID的对象  
    removeById(id) {  
      this.multipleSelection = this.multipleSelection.filter(item => item.id !== id);  
    }  
  },  
  getters: {  
    // 你可以添加getters来返回计算后的数据  
    getSelectedItems: (state) => state.multipleSelection  
  }  
});