import { defineStore } from 'pinia';
import {pxToMm} from "@/utils";
import {nextTick} from "vue";

const useCanvasStore = defineStore({
  id: 'canvas',
  state: () => ({
    id: null,
    configForm: {
      width: 100,
      height: 80,
      name: '',
      desc: '',
      factoryName: '',
      printType: ''
    },
    activeRect: -1,
    rects:[]as any[],
    copiedComs: []as any[]
  }),
  actions: {
    changeConfigWidth(val: any) {
      this.configForm.width = val;
    },
    changeConfigHeight(val: any) {
      this.configForm.height = val;
    },
    //导入json后，重新设置画布和组件
    setCanvas(obj:any) {
      this.configForm = obj.config;
      const tempArr = JSON.parse(JSON.stringify(obj.rects));
      this.rects = [];
      nextTick(()=>{
        this.rects = tempArr;
      })
    },
    clearRect() {
      this.rects = [];
      this.activeRect = -1;
    },
    resetRect() {
      this.rects = [];
      this.activeRect = -1;
      this.configForm = {
        width: 100,
        height: 80,
        name: '',
        desc: '',
        factoryName: '',
        printType: ''
      }
    },
    // 置顶
    setRectTop() {
      this.rects.forEach((item, index) => {
        if (item.zIndex > this.rects[this.activeRect].zIndex) {
          item.zIndex = item.zIndex - 1;
        }
      });
      this.rects[this.activeRect].zIndex = this.rects.length;
    },
    // 置底
    setRectBottom() {
      this.rects.forEach((item, index) => {
        if (item.zIndex < this.rects[this.activeRect].zIndex) {
          item.zIndex = item.zIndex + 1;
        }
      });
      this.rects[this.activeRect].zIndex = 1;
    },
    // 向上一层
    setRectUp() {
      const arr = this.rects;
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].zIndex == arr[this.activeRect].zIndex + 1) {
          arr[i].zIndex = arr[i].zIndex - 1;
          break;
        }
      }
      arr[this.activeRect].zIndex = arr[this.activeRect].zIndex + 1;
    },
    // 向下一层
    setRectDown() {
      const arr = this.rects;
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].zIndex == arr[this.activeRect].zIndex - 1) {
          arr[i].zIndex = arr[i].zIndex + 1;
          break;
        }
      }
      arr[this.activeRect].zIndex = arr[this.activeRect].zIndex - 1;
    },
    delRect() {
      const activeIndex = this.activeRect;
      this.activeRect = -1;

      for (let i = 0, l = this.rects.length; i < l; i++) {
        this.rects[i].active = false
      }
      const zIndex = this.rects[activeIndex].zIndex;
      const tempArr = JSON.parse(JSON.stringify(this.rects));
      this.rects = [];
      tempArr.splice(activeIndex, 1);
      const arr:any = [];
      tempArr.forEach((item:any, i:number) => {
        arr.push(item);
        if (item.zIndex > zIndex) {
          arr[i].zIndex = item.zIndex - 1;
        }
      });

      nextTick(()=>{
        this.rects = arr;
      })
      // this.rects = [...this.rects.filter((item,index) => index !== activeIndex)];
    },
    delMoreRect(chooseGroup: any) {// 一次删除多个元素
      const tempArr = JSON.parse(JSON.stringify(this.rects));
      this.rects = [];
      this.activeRect = -1;
      const arr = [] as any;
      tempArr.forEach((item:any,index: number)=>{
        if(chooseGroup.indexOf(index) < 0) {
          arr.push(item);
        }
      });
      const sortArr = arr.sort(this.compare('zIndex'));// 根据zIndex进行升序排序
      // 将zIndex进行重新赋值
      sortArr.forEach((item:any,index: number)=>{
        item.zIndex = index+1;
      })
      nextTick(()=>{
        this.rects = sortArr;
      })
    },
    compare(property:any){
      return function(a: any,b:any){
        const value1:any = a[property];
        const value2:any = b[property];
        return value1 - value2;  //降序只需要  return value2- value1
      }
    },
    appendComponent(obj:any) {
      this.rects.push(JSON.parse(JSON.stringify(obj)));
        for (let i = 0, l = this.rects.length; i < l; i++) {
          if (i === this.rects.length - 1) {
            this.rects[i].active = true;
            this.activeRect = i;
          } else {
            this.rects[i].active = false;
          }
        }
    },
    // 设置要复制的组件
    setCopiedComs(coms: any) {
      const tempArr = JSON.parse(JSON.stringify(this.rects));
      const arr = (coms && coms.length>0) ?coms.sort():[];
      this.copiedComs = [];
      arr.forEach((item:any)=>{
        const obj = Object.assign({},tempArr[item]);
        this.copiedComs.push(obj);
      });
    },
    // 复制多个组件
    addCopiedComs() {
      const tempArr = JSON.parse(JSON.stringify(this.rects));
      const copiedComs = JSON.parse(JSON.stringify(this.copiedComs));
      this.rects = [];
      copiedComs.forEach((item:any)=>{
        item.zIndex = tempArr.length + 1;
        tempArr.push(item);
      });
      this.rects = tempArr;
    },
    setActive(index: number) {
      for (let i = 0, l = this.rects.length; i < l; i++) {
        if (i === index) {
          this.rects[i].active = true
          this.activeRect = i
        } else {
          this.rects[i].active = false
        }
      }
    },
    setGroupActive(ids: any[]) {
      if (ids.length > 0 && this.rects.length > 0) {
        this.rects.forEach((rect: any, index: number) => {
          rect.active = false;
        })
        ids.forEach((id: any) => {
          this.rects.forEach((rect: any, index: number) => {
            if(id == index) {
              rect.active = true;
              this.activeRect = -2;
            }
          })
        })
      }
    },
    // 设置dragSize的unActive
    unsetActive(index: number) {
      for (let i = 0, l = this.rects.length; i < l; i++) {
        if (i === index) {
          this.rects[i].active = false
        }
      }
    },
    // 分组的unActive
    unsetGroupActive(index: number) {
      for (let i = 0, l = this.rects.length; i < l; i++) {
        this.rects[i].active = false
      }
      this.activeRect = -1;
    },
    // 设置组件的长宽和位置
    changeRectCommom(newRect:any, index:number) {
      // console.log('changeRectCommom');
      // this.rects[this.activeRect].width = pxToMm(newRect.width);
      // this.rects[this.activeRect].height = pxToMm(newRect.height);
      // this.rects[this.activeRect].top = pxToMm(newRect.top);
      // this.rects[this.activeRect].left = pxToMm(newRect.left);
      this.rects[index].width = pxToMm(newRect.width);
      this.rects[index].height = pxToMm(newRect.height);
      this.rects[index].top = pxToMm(newRect.top);
      this.rects[index].left = pxToMm(newRect.left);
    },
    // 修改组件的宽
    changeRectWidth(val: any) {
      this.rects[this.activeRect].width = val;
    },
    // 修改组件的高
    changeRectHeight(val: any) {
      this.rects[this.activeRect].height = val;
    },
    // 修改组件的X坐标
    changeRectLeft(val: any) {
      this.rects[this.activeRect].left = val;
    },
    // 修改组件的Y坐标
    changeRectTop(val: any) {
      this.rects[this.activeRect].top = val;
    },
    // 修改组件的旋转角度
    changeRectRotate(val: any) {
      this.rects[this.activeRect].rotate = val;
    },
  },
});

export default useCanvasStore;
