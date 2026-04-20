<template>
  <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :style="showhideFun()"
    :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
    <rect x="5" y="5" width="190" :height="getparameterlistHeight"
      style="fill: transparent; stroke: rgba(38, 36, 57); stroke-width: 1; opacity: 0.4; fill: #999999" />

    <rect x="5" y="3" width="15" height="1" style="fill: #979797; stroke: #979797; stroke-width: 1; opacity: 1" />

    <rect x="180" y="3" width="15" height="1" style="fill: #979797; stroke: #979797; stroke-width: 1; opacity: 1" />

    <rect x="5" y="45" width="15" height="1" style="fill: #979797; stroke: #979797; stroke-width: 1; opacity: 1" />

    <rect x="180" y="45" width="15" height="1" style="fill: #979797; stroke: #979797; stroke-width: 1; opacity: 1" />
    <!-- <text x="15" :y="getTextheight()" width="10" font-size="12" fill="#31D4A2" text-anchor="left">
      <tspan v-for="(line, lineIndex) in alarmMessagetHistoryList" :key="lineIndex" :x="60" :font-size="getTextsize()"
        :dy="getListIndexDy(lineIndex)">
        {{ line && line.ALIASNAME }} &nbsp; &nbsp; &nbsp;{{ line && line.PARAMUNITCODE }}
      </tspan>
    </text> -->
  </g>
</template>
<script>
import { getScale } from "../fabLayoutUtils";
import { isEmpty } from "@/utils/common";
import router from "@/router";
export default {
  props: ["height", "color", "width", "scale", "text", "stateid"],
  data() {
    return {
      defautWidthPx: 190,
      defautHeightPx: 40,
      scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
      scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
      alarmMessagetHistoryList: []
    };
  },
  watch: {
    height(newVal, oldVal) {
      this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    },
    width(newVal, oldVal) {
      this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    },
    // parameterlist() {
    //   console.log(this.parameterlist,'1111111111111111');

    //   this.alarmMessagetHistoryList = this.parameterlist
    // }

  },
  methods: {
    getTextheight() {
      // this.alarmMessagetHistoryList.length === 1
      return this.alarmMessagetHistoryList.length === 1 ? "25" : '15'
    },
    getTextsize() {
      return this.alarmMessagetHistoryList.length === 1 ? "15" : '15'
    },
    getListIndexDy(data) {
      // const mapping = {
      //   0: 10,
      //   1: 15,
      //   2: 20,
      //   3: 25,
      //   4: 30,
      //   5: 35,
      //   6: 40,
      // };
      // return 10 + (data - 1) * 5;
      return data === 0 ? 5 : 15; // 往后都是15
    },
    // toCustomExponentialExact(num, coefficient) {
    //   if()
    //   // 36971447919874930000
    //   // 计算指数
    //   let exponent = Math.floor(Math.log10(num));

    //   // 构建最终的字符串
    //   return `${coefficient} x 10^${exponent}`;
    // },
  
 

    // getListIndexY() {
    //   const length = this.alarmMessagetHistoryList.length;
    //   // 根据长度返回不同的值  
    //   if (length === 0 || length === 1 || length === 2) {
    //     return 40;
    //   } else if (length === 3) {
    //     return 60;
    //   } else if (length === 4) {
    //     return 90;
    //   } else if (length === 5) {
    //     return 120;
    //   } else if (length === 6) {
    //     return 160;
    //   } else {
    //     return 100
    //   }
    // },
    getListIndexY() {
      const length = this.alarmMessagetHistoryList.length;

      if (length === 3) {
        return 60;
      }
      if (length >= 20) {
        return 320
      }
      return length === 0 || length === 1 ? 40 : 20 + (length - 1) * 20;
    },
    getScaleFactor(current, defaultValue) {
      return getScale(current, defaultValue);
    },
    truncateString(str, num) {
      if (str.length > num) {
        return str.slice(0, num > 3 ? num - 3 : num) + "...";
      }
      return str;
    },
    showhideFun() {
      // /fabLayout/createFabLayout
      // if(router.currentRoute.value.path.indexOf('/fabLayout/editFabLayout/')> -1)
      // 查看
      return router.currentRoute.value.path === '/fabLayout/fabLayoutDashboard' ||  router.currentRoute.value.path === '/fabLayout/fabLayoutDashboards' ? 'display:none' : 'display: block;'
    }
  },
  computed: {
    displayText: {
      get() {
        return isEmpty(this.stateid) ? '参数未定义' : this.stateid
      },
    },
    // getparameterlistHeight: {
    //   get() {
    //     const heightMap = {
    //       0: 40,
    //       1: 40,
    //       2: 40,
    //       3: 60,
    //       4: 90,
    //       5: 120,
    //       6: 150,
    //       default: 120
    //     };
    //     const height = heightMap[this.alarmMessagetHistoryList.length] || heightMap.default;

    //     return height;
    //   },
    // }
    getparameterlistHeight: {
      get() {
        const length = this.alarmMessagetHistoryList.length;
        const baseHeight = 20;
        const increment = 20;
        if (length >= 20) {
          return 320
        }
        // 直接应用递增规律，无需额外的条件检查
        return length === 0 || length === 1 ? 40 : baseHeight + (length - 1) * increment;
      }
    }
  },
  created() {
    // if(this.parameterlist?.length > 0 ){
    //   this.alarmMessagetHistoryList = this.parameterlist
    // }


  },
  mounted() {
    this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
  },
};
</script>
<style lang="less"></style>