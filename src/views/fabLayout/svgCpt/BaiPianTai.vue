<template>
  <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
    <!-- <g id="掰片台-画板组件" transform="translate(140.8496, 342.499)"> -->
    <path
      :fill="getComponentsColor(colorStatus)"
      d="M5.25,11.384 L5.25,13.7156064 L11.75,13.715 L11.75,17.91 L5.25,17.9109939 L5.25,24.4371521 L11.75,24.437 L11.75,25.997 L0,25.998 L0,11.384 L5.25,11.384 Z M50.75,11.384 L50.75,25.998 L39,25.997 L39,11.384 L50.75,11.384 Z M18.125,11.384 L18.125,13.2494523 L24.625,13.249 L24.625,25.997 L13.25,25.997 L13.25,11.384 L18.125,11.384 Z M37.5,11.384 L37.5,25.997 L26.125,25.997 L26.125,24.437 L33.875,24.4371521 L33.875,17.9109939 L26.125,17.91 L26.125,13.249 L33.875,13.2494523 L33.875,11.384 L37.5,11.384 Z M11.75,-3.78586051e-14 L11.75,7.189 L5.25,7.18944817 L5.25,9.986 L0,9.986 L0,0.001 L11.75,-3.78586051e-14 Z M24.625,-3.78586051e-14 L24.625,6.723 L18.125,6.723294 L18.125,9.986 L13.25,9.986 L13.25,-3.78586051e-14 L24.625,-3.78586051e-14 Z M50.75,0.001 L50.75,9.986 L39,9.986 L39,-3.78586051e-14 L50.75,0.001 Z M37.5,-3.78586051e-14 L37.5,9.986 L33.875,9.986 L33.875,6.723294 L26.125,6.723 L26.125,-3.78586051e-14 L37.5,-3.78586051e-14 Z"
      id="形状结合"
    ></path>
  </g>
</template>
<script>
import { getScale } from "../fabLayoutUtils";
import { getComponentsColor } from '../../../utils/commpentColor.js' 
export default {
  props: ['height', 'color', 'width', 'scale','mesData'],
  data() {
    return {
      defautWidthPx: 104, // 默认104像素
      defautHeightPx: 60, // 默认60
      scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
      scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
      colorStatus : '',
      getComponentsColor
    };
  },
  watch: {
    height(newVal, oldVal) {
      this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    },
    width(newVal, oldVal) {
      this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    },
    mesData(newVal, oldVal){
      // console.log(newVal, oldVal,'BaiPianTai');
      this.colorStatus = newVal.MACHINESTATENAME || ''
       
    }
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