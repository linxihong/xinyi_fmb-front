<template>
  <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"
    :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
    <defs>
      <linearGradient x1="0.199876512%" y1="99.9001736%" x2="99.9998387%" y2="99.9001736%" id="linearGradient-1">
        <stop stop-color="#2FFFD0" stop-opacity="0.15" offset="0%"></stop>
        <stop stop-color="#5EFFE1" stop-opacity="0.45" offset="100%"></stop>
      </linearGradient>
    </defs>
    <polygon fill="url(#linearGradient-1)" points="48.047 0 48.047 16 0.047 16 0.047 0"></polygon>
    <polygon fill="#A0F6FF"
      points="2 1.04225166 2 1.8189894e-12 0 1.8189894e-12 4.54747351e-13 1.04225166 -4.54747351e-13 2.4 1 2.4 1 1.04225166">
    </polygon>
    <polygon fill="#A0F6FF"
      points="48.047 2.4 47.047 2.4 47.047 0.8624 45.57425 0.8624 45.57425 1.8189894e-12 48.047 1.8189894e-12 48.047 0.8624">
    </polygon>
    <polygon fill="#A0F6FF"
      points="48.047 13.83 47.047 13.83 47.047 15.1086369 45.57425 15.1086369 45.57425 16 48.047 16 48.047 15.1086369">
    </polygon>
    <polygon fill="#A0F6FF" points="2 16 2 15.1086369 1 15.1086369 1 13.83 0 13.83 0 15.1086369 0 16"></polygon>
    <foreignObject style="width:47px;height:16px">
      <body xmlns="http://www.w3.org/1999/xhtml">
        <div style="" class="rectangular">
          <span style="color:#31D4A2;">{{lineName}}{{ lineName ? '-' : ''}}{{ paramaliasname || '参数' }}</span>
          <span style="color:#fff;">{{ paramaliasValue || '--' }}</span>
        </div>
      </body>
    </foreignObject>
  </g>
</template>
<script>
import { getScale } from "../fabLayoutUtils";
import { isEmpty } from "@/utils/common";
import { getQuotaParameter } from "@/api/parameter.js";
import router from "@/router";
export default {
  props: ["height", "color", "width", "scale", "text", "stateid", 'paramaliasname', 'IndexParameters','lineName'],
  data() {
    return {
      defautWidthPx: 34,
      defautHeightPx: 10,
      scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
      scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
      alarmMessagetHistoryList: [],
      paramaliasValue: '',
      intervalId: null,
    };
  },
  watch: {
    height(newVal, oldVal) {
      this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    },
    width(newVal, oldVal) {
      this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    },
    //   parameterlist() {
    //     this.alarmMessagetHistoryList = this.parameterlist
    //   }

  },
  methods: {
    getTaskListInformation() {
      let arrt = [
        {
          "lineName": this.IndexParameters?.lineName || '',
          'parameterName': this.IndexParameters?.parameterName || ''
        },
      ]
      getQuotaParameter(arrt).then((res) => {
        if (res.code === '0' && res?.data?.length > 0) {
          let dataList = res.data || [];
          this.paramaliasValue = dataList?.[0].parameterValue || ''
        }
      })
    },
    getListIndexDy(data) {
      const mapping = {
        0: 10,
        1: 15,
        2: 20
      };
      // 使用三元运算符  
      return mapping[data] !== undefined ? mapping[data] : (data * 20);
    },
    getleftText() {
      return '30'
    },

    getScaleFactor(current, defaultValue) {
      return getScale(current, defaultValue);
    },
    truncateString(str, num) {
      if (str?.length > num) {
        return str.slice(0, num > 3 ? num - 3 : num) + "...";
      }
      return str;
    },
  },
  computed: {
    displayText: {
      get() {
        return isEmpty(this.stateid) ? '参数未定义' : this.stateid
      },
    },
    showhideFun() {
      return router.currentRoute.value.path === '/fabLayout/fabLayoutDashboard' || router.currentRoute.value.path === '/fabLayout/fabLayoutDashboards'
    },
  },
  created() {
    if (this.showhideFun) {
      this.getTaskListInformation()
    }

  },
  mounted() {
    this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    this.intervalId = setInterval(this.getTaskListInformation, 1800000);
  },
};
</script>
<style lang="less" scoped>
.rectangular {
  font-family: Verdana;
  font-size: 4px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  /* 垂直居中 */
  flex-wrap: wrap;
  /* 允许内容换行 */
  width: 100%;
  /* 或者设置特定的宽度 */
  box-sizing: border-box;
  /* 确保宽度包括padding和border */
  // padding: 5px;
  /* 可选：增加内边距 */

  span:nth-child(1){
    display: flex;
    height: 15px;
    justify-content: space-around;
    text-align: center;
    align-items: center;
    white-space: normal;
    word-wrap: break-word;
    flex: 8;
    /* 使得两个span在flex容器内平分空间 */
  }
  span:nth-child(2){
    display: flex;
    height: 15px;
    justify-content: space-around;
    text-align: center;
    align-items: center;
    white-space: normal;
    word-wrap: break-word;
    flex: 2;
    /* 使得两个span在flex容器内平分空间 */
  }
}
// svg {
//   display: block; 
//   margin: auto; /* 水平居中 */
// }
</style>