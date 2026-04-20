import { defineStore } from 'pinia';
import store from "@/store";

// 利用store()修改其他module的state值活使用方法
const useTableStore = defineStore({
  id: 'table',
  state: () => ({
    tableParam: {
      // rowNum: 2,
      // colNum: 2,
      widthNum: 1, // 选中列所占份数
      recordRowSpan: 0, // 记录当前操作合并几个rowSpan
      recordColSpan: 0, // 记录当前操作合并几个colSpan
      maxRow: 2, // 从表格生成开始，一共增加了多少行
      maxCol: 2, // 从表格生成开始，一共增加了多少列
      insertRowNum: 0, // 记录插入几行
      insertColNum: 0, // 记录插入几列
      deleteRowNum: 0, // 删除行数
      deleteColNum: 0, // 删除列数
    }
  }),
  actions: {
    // 设置table组件dragSize的unActive
    unsetActive(index: number, rect: any) {
      let rectlist = store().canvas.rects
      for (let i = 0, l = rectlist.length; i < l; i++) {
        if (i === index) {
          rectlist[i].active = false
        }
      }
      this.tdInactive(rect)
    },
    // table单元格Inactive
    tdInactive(rect: any) {
      let tableList = rect.attr.value;
      for (let i = 0; i < tableList.length; i++) {
        for (let j = 0; j < tableList[i].length; j++) {
          tableList[i][j].active = false;
        }
      }
    }
  },
});

export default useTableStore;
