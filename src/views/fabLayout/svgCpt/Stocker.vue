<template>
  <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"
    :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ') rotate(180)'">
    <rect :width="width" :height="getHeight" :fill="getCommponentsColor" fill-opacity="0.1" stroke-opacity="1.0"
      :stroke="getCommponentsColor" />
    <g :transform="getPercentage" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
      <text font-size="20" :fill="textColor" text-anchor="middle" font-family="Verdana">{{ getNumMack }}</text>
    </g>
    <rect :width="width - 3" :height="FullContainer" :fill="getCommponentsColor" fill-opacity="1.0" stroke-opacity="1.0"
      :stroke="getCommponentsColor" x="3" y="3" />
  </g>
</template>
<script>
import { getScale } from "../fabLayoutUtils";
import { countStoreSpace } from "@/api/parameter.js";
import router from "@/router";
export default {
  props: ["height", "color", "width", "scale", "mesData", 'stateid'],
  data() {
    return {
      defautWidthPx: 100, // 默认100像素
      defautHeightPx: 100, // 默认100
      scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
      scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
      getHeight: 100,
      FullContainer: "10",
      highwaterMark: "", //报警线 - 红色
      waterMark: "", // 目前使用率
      textColor: "#ccc",
      intervalId: null
    };
  },
  watch: {
    height(newVal, oldVal) {
      this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    },
    width(newVal, oldVal) {
      this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    },
    mesData(newVal, oldVal) {
      // console.log(newVal, oldVal, "Stocker");
      this.highwaterMark = newVal.HIGHWATERMARK;
      this.waterMark = newVal.WATERMARK;
      this.FullContainer = this.waterMark;
    },
  },
  methods: {
    getScaleFactor(current, defaultValue) {
      return getScale(current, defaultValue);
    },
    getTaskListInformation() {
      if (this.stateid) {
        const lastIndex = this.stateid.lastIndexOf("-");
        const after = this.stateid.slice(lastIndex + 1);
        countStoreSpace(after).then(res => {
          this.FullContainer = res.data.OCCUPIED_Y_PERCENTAGE
        })
      }
    },
    
  },
  computed: {
    showhideFun() {
      return router.currentRoute.value.path === '/fabLayout/fabLayoutDashboard' || router.currentRoute.value.path === '/fabLayout/fabLayoutDashboards'
    },
    getCommponentsColor() {
      if (this.FullContainer >= 80) {
        return "#fa2847";
      } else {
        return "#31D4A2";
      }
    },
    getNumMack() {
      return this.FullContainer ? this.FullContainer + "%" : "10%";
    },
    getPercentage() {
      return `translate(${this.scaleFactorX * 10},105) rotate(180)`
    }
  },
  created() {
    if (this.showhideFun) {
      this.getTaskListInformation()
    }

  },
  mounted() {
    this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    this.intervalId = setInterval(this.getTaskListInformation, 180000);
  },
};
</script>