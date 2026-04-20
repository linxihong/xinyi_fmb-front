<template>
  <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
    <g id="AGV轨道-画板组件" transform="rotate(-270)">
      <path d="M32,13.47254 L32,14.47254 L6.31088724e-30,14.47254 L6.31088724e-30,13.47254 L32,13.47254 Z M32,0 L32,1 L-5.68434189e-14,1 L-5.68434189e-14,0 L32,0 Z" id="形状" fill="#AB8922"></path>
      <path
        d="M22.4745781,0.289491562 L22.4745781,14.1830485 L21.4745781,14.1830485 L21.4745781,0.289491562 L22.4745781,0.289491562 Z M29.2108481,0.289491562 L29.2108481,14.1830485 L28.2108481,14.1830485 L28.2108481,0.289491562 L29.2108481,0.289491562 Z M8.5810212,0.289491562 L8.5810212,14.1830485 L7.5810212,14.1830485 L7.5810212,0.289491562 L8.5810212,0.289491562 Z M1.84475119,0.289491562 L1.84475119,14.1830485 L0.844751191,14.1830485 L0.844751191,0.289491562 L1.84475119,0.289491562 Z M15.3172912,0.289491562 L15.3172912,14.1830485 L14.3172912,14.1830485 L14.3172912,0.289491562 L15.3172912,0.289491562 Z"
        id="形状结合备份-80"
        fill-opacity="0.5"
        fill="#979797"
      ></path>
    </g>
  </g>
</template>
<script>
import { getScale } from "../fabLayoutUtils";
export default {
  props: ["height", "color", "width", "scale"],
  data() {
    return {
      defautWidthPx: 16,
      defautHeightPx: 34,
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
      return getScale(current, defaultValue);
    },
  },
  computed: {},
  created() {},
  mounted() {
    this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
  },
};
</script>
<style lang="less" scoped></style>