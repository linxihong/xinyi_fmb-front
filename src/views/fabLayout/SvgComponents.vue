
<template>
  <!--动态组件-->
  <component  ref="conRef" :is="type" :height="height" :color="color" :stateid="stateid" :width="width" :scale="scale" :bdwidth="bdwidth" :font-size="fontSize" :text="svgText" @findObjInArrCamera="findObjInArrCamera" @findObjInArrStocker="findObjInArrStocker" @findObjInArrOptimizationNo="findObjInArrOptimizationNo" :mesData="mesData"  :parameterlist="parameterlist" :LineBody="LineBody" :paramaliasname="paramaliasname" :id="id" :IndexParameters="IndexParameters" :JobOrderName="JobOrderName" :lineName="lineName"> </component>
</template>
<script>
import ShangPianTai from "./svgCpt/ShangPianTai.vue"; // 上片台
import DaBiaoJi from "./svgCpt/DaBiaoJi.vue"; // 打标机
import QieGeJi from "./svgCpt/QieGeJi.vue"; // 切割机
import BaiPianTai from "./svgCpt/BaiPianTai.vue";
import MoBianJi from "./svgCpt/MoBianJi.vue";
import QingXiJi from "./svgCpt/QingXiJi.vue";
import LiPianJi from "./svgCpt/LiPianJi.vue";
import GangHuaLu from "./svgCpt/GangHuaLu.vue";
import LiPianCang from "./svgCpt/LiPianCang.vue";
import ChuMoJi from "./svgCpt/ChuMoJi.vue";
import HePianJi from "./svgCpt/HePianJi.vue";
import DaJiaoJi from "./svgCpt/DaJiaoJi.vue";
import ZheWanJi from "./svgCpt/ZheWanJi.vue";
import RailVertical from "./svgCpt/RailVertical.vue";
import RailHorizontal from "./svgCpt/RailHorizontal.vue";
import RailCorner from "./svgCpt/RailCorner.vue";
import RailAGV from "./svgCpt/RailAGV.vue";
import Stocker from "./svgCpt/Stocker.vue";
import Vehicle from "./svgCpt/Vehicle.vue";
import Port from "./svgCpt/Port.vue";
import LabelSvg from "./svgCpt/LabelSvg.vue";
import ParamBg from "./svgCpt/ParamBg.vue";
import ParamValue from "./svgCpt/ParamValue.vue";
import FanZhuanTai from "./svgCpt/FanZhuanTai.vue";
import YuanPianChuangSuoCang from "./svgCpt/YuanPianChuangSuoCang.vue";
import ZiDongXiaPianTai from "./svgCpt/ZiDongXiaPianTai.vue";
import XiaPianTai from "./svgCpt/XiaPianTai.vue";
import LiPianShangPianTai from "./svgCpt/LiPianShangPianTai.vue";
import AGVRouter from "./svgCpt/AGVRouter.vue";
import GaoYaFu from "./svgCpt/GaoYaFu.vue";
import JiaCengHePianJi from "./svgCpt/JiaCengHePianJi.vue";
import JunzhiLu from "./svgCpt/JunzhiLu.vue";
import PingYaJi from "./svgCpt/PingYaJi.vue";
import WanGangLu from "./svgCpt/WanGangLu.vue";
import XiaPianJi from "./svgCpt/XiaPianJi.vue";
import JobOrder from "./svgCpt/JobOrder.vue";
import IndexParameter from "./svgCpt/IndexParameter.vue";
import LiTiCang from "./svgCpt/LiTiCang.vue";
// import tableSvg from "./svgCpt/tableSvg.vue";
import { isEmpty, isNotEmpty } from "@/utils/common";
// import { ElMessage, ElMessageBox } from "element-plus";

export default {
  emits: ["findObjInArrCamera", "findObjInArrStocker",'findObjInArrRailAGV','findObjInArrOptimizationNo'],
  components: {
    ShangPianTai,
    DaBiaoJi,
    QieGeJi,
    BaiPianTai,
    MoBianJi,
    QingXiJi,
    LiPianJi,
    GangHuaLu,
    LiPianCang,
    ChuMoJi,
    HePianJi,
    DaJiaoJi,
    ZheWanJi,
    RailVertical,
    RailHorizontal,
    RailCorner,
    RailAGV,
    Stocker,
    Vehicle,
    Port,
    LabelSvg,
    ParamBg,
    ParamValue,
    FanZhuanTai,
    YuanPianChuangSuoCang,
    ZiDongXiaPianTai,
    XiaPianTai,
    LiPianShangPianTai,
    AGVRouter,
    GaoYaFu,
    JiaCengHePianJi,
    JunzhiLu,
    PingYaJi,
    WanGangLu,
    XiaPianJi,
    JobOrder,
    IndexParameter,
    LiTiCang
    // tableSvg
  },
  watch: {
    mesData(newVal, oldVal) {
      console.log("received new mes message", newVal);
    },
  },
  mounted() {
    let _that = this;
    // isEdit
    _that.$refs.conRef.$el.removeEventListener("click", _that.contextMenuEvent);
    _that.$refs.conRef.$el.addEventListener("click", _that.contextMenuEvent);
    // window.addEventListener("click", (e) => {
    //   if (_that.type === "JobOrder" &&  _that.svgText === '任务单' &&  e.target?.parentNode?.id === '任务单') {
    //     _that.contextMenuEvent(e);
    //   }
    // });
    // 为mouseenter事件添加事件监听器
    // 添加 mouseenter 事件监听器
    // _that.$refs.conRef.$el.addEventListener("mouseenter", function (e) {
    //   if (!_that.shouldHandleEvent(_that)) {
    //     return;
    //   }

    //   let target = e.target;
    //   if (target.children && target.children.length > 0) {
    //     target.children[0].setAttribute("fill", "#fce6c5");
    //   }
    // });

    // 添加 mouseleave 事件监听器
    // _that.$refs.conRef.$el.addEventListener("mouseleave", function (e) {
    //   if (!_that.shouldHandleEvent(_that)) {
    //     return;
    //   }

    //   let target = e.target;
    //   if (target.children && target.children.length > 0) {
    //     target.children[0].setAttribute("fill", "#91D8C2");
    //   }
    // });
    document.addEventListener("click", this.hideMenu);
  },
  methods: {
    // shouldHandleEvent(_that) {
    //   return !['BaiPianTai',"Stocker", "RailHorizontal", "LabelSvg", "Port", "ParamValue", "RailVertical", "ParamBg", "RailAGV"].includes(_that.type);
    // },
    hideMenu() {
      let id = "svg-com-contextmenu";
      let existContextMenu = document.getElementById(id);
      if (isNotEmpty(existContextMenu)) {
        existContextMenu.parentNode.removeChild(existContextMenu);
      }
    },
    createMenu(options) {
      // let id = "svg-com-contextmenu";
      // const ul = document.createElement("ul");
      // ul.id = id;
      // ul.classList.add("custom-context-menu");
      // const { menus } = options;
      // if (menus && menus.length > 0) {
      //   for (let menu of menus) {
      //     const li = document.createElement("li");
      //     li.textContent = menu.name;
      //     li.onclick = menu.onClick;
      //     ul.appendChild(li);
      //   }
      // }
      // let existContextMenu = document.getElementById(id);
      // if (isNotEmpty(existContextMenu)) {
      //   existContextMenu.parentNode.removeChild(existContextMenu);
      // }
      // const body = document.querySelector("body");
      // body.appendChild(ul);
      // return ul;
    },
    // 鼠标左键事件
    contextMenuEvent(event) {
      let _that = this;
      // if(_that.type === 'Vehicle'){
      //   _that.$emit("findObjInArrRailAGV", true, _that.stateid);
      // }
      if (['BaiPianTai',"RailHorizontal", "LabelSvg", "Port", "ParamValue", "RailVertical", "ParamBg", "RailAGV"].includes(_that.type)) {
        return false;
      }
      if(_that.type === 'JobOrder'){
          _that.$emit("findObjInArrOptimizationNo", true, _that.LineBody,_that.JobOrderName)
      }
      // 绑定了设备编码才能弹框
      if (_that.stateid) {
        // 是暂存仓
        if (_that.type === "Stocker") {
          _that.$emit("findObjInArrStocker", true, _that.stateid);
        } else{
          _that.$emit("findObjInArrCamera", true, _that.stateid,_that.type);
        }
      }
      event.preventDefault();
      event.stopPropagation();
    },
  },
  // beforeUnmount() {
  //   // 清理事件监听器
  //   this.$refs.conRef.removeEventListener('click', this.contextMenuEvent);
  // },
  props: [
    "height",
    "color",
    "width",
    "type",
    "fontSize",
    "tableData",
    "svgText",
    "bdwidth",
    "scale",
    'paramaliasname',
    'IndexParameters',
    "stateid",
    "findObjInArrCamera",
    "findObjInArrStocker",
    'findObjInArrOptimizationNo',
    'parameterlist',
    'LineBody',
    'lineName',
    'JobOrderName',
    'id',
    "mesData", // 保存mes通过webSocket传递来的消息
  ],
};
</script>

<style lang="less">
.el-message-box__wrapper {
  max-height: calc(100% - 50px); /* 假设底部有50px的内边距 */
  overflow-y: auto;
}
.custom-context-menu {
  position: fixed;
  border: 1px solid #ccc;
  list-style: none;
  padding: 4px 0;
  border-radius: 4px;
  background: #040404;
  color: #fff;
  z-index: 999;
  // box-shadow: 0px 2px 6px 2px #ddd;

  &.hidden {
    display: none;
  }

  li {
    padding: 4px 12px 4px 12px;
    border-bottom: 1px solid #f0f2f5;
    user-select: none;
    transition: all 0.1s;

    &:last-child {
      border-bottom: none;
    }

    &:hover {
      cursor: pointer;
      background-color: #141415;
      color: #fff;
    }

    &:active {
      background-color: #f0f2f7;
    }
  }
}
</style>