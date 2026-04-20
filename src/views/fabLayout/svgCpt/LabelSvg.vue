<template>
  <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
    <rect :width="width" :height="height" fill="#574C40" fill-opacity="0.8" stroke-opacity="1.0" stroke="transparent" />
    <rect x="0" y="0" width="2" height="1" fill="#FF941C" fill-opacity="1.0" stroke-opacity="1.0" stroke="transparent" />
    <rect :x="width - 2" y="0" width="2" height="1" fill="#FF941C" fill-opacity="1.0" stroke-opacity="1.0" stroke="transparent" />
    <rect x="0" :y="height - 1" width="2" height="1" fill="#FF941C" fill-opacity="1.0" stroke-opacity="1.0" stroke="transparent" />
    <rect :x="width - 2" :y="height - 1" width="2" height="1" fill="#FF941C" fill-opacity="1.0" stroke-opacity="1.0" stroke="transparent" />
    <text :x="width / 2" :y="getLabelSvg()" :font-size="getSwitchColor === 'light' ? '11':'42'" :fill="color" text-anchor="middle">{{ truncateString(text,10) }}</text>
  </g>
</template>
<script>
import { getScale } from "../fabLayoutUtils";
import useStore from "@/store";
export default {
  props: ["height", "color", "width", "scale", "fontSize", "text"],
  data() {
    return {
      defautWidthPx: 45,
      defautHeightPx: 16,
      scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
      scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
    };
  },
  watch: {
    height(newVal, oldVal) {
      this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    },
    width(newVal, oldVal) {
      this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    },
  },
  methods: {
    getScaleFactor(current, defaultValue) {
      return getScale(null, null);
    },
    getLabelSvg(){
      if(this.getSwitchColor === 'light'){
        return this.height/2+3
      }
      return this.height/2+13
    },
    truncateString(str, num) {
      if (str.length > num) {
        return str.slice(0, num > 3 ? num - 3 : num) + "...";
      }
      return str;
    },
  },
  computed: {
    getSwitchColor: {
      get() {

        return useStore().app.colorStyle;
      },
    }
  },
  created() {},
  mounted() {
    this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
  },
};
</script>
<style lang="less" scoped></style>