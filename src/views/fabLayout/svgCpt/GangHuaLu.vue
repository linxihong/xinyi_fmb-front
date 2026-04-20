<template>
  <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
        <path
          :fill="getComponentsColor(colorStatus)"
          d="M2.104,2.977 L1.58707125,2.97717119 L1.58707125,2.85828509 L2.104,2.858 L2.10401181,0.804790499 L1.88972126,0.804790499 L1.88972126,0 L39.0637615,0 L39.0637615,0.799101613 L38.8146768,0.799101613 L38.814,2.374 L39.0328007,2.37465855 L39.0328007,4.11230252 L38.948,4.112 L38.9485754,4.52269055 L38.934,4.522 L38.9342911,4.44945204 L38.656,4.449 L38.656,4.551 L38.814,4.551 L38.814,5.334 L39.0007447,5.33448471 L39,5.397 L39.0637615,5.39739484 L39.0637615,5.84132023 L41.0119585,5.84132023 L41.0119585,4.51619531 L43.2285713,4.51619531 L43.228,4.887 L43.2438491,4.88794384 L43.28,5.782 L52.8373095,5.7820486 L52.8373095,2.75812641 L53.9209468,2.75812641 L53.9209468,5.81647217 L56.4844262,5.81647217 L56.4844262,2.75812641 L57.5564462,2.75812641 L57.5564462,5.82967398 L65.2489857,5.82967398 L65.2489857,2.75812641 L66.3110587,2.75812641 L66.3110587,5.84132023 L69.2640715,5.84132023 L69.2640715,2.75812641 L70.3522515,2.75812641 L70.3522515,5.84132023 L76.905,5.841 L76.9050595,4.88794384 L76.956,4.887 L76.9563329,4.47922844 L79.1443557,4.47922844 L79.144,4.887 L79.5750236,4.88794384 L79.575,5.841 L81.3481168,5.84132023 L81.348,6.523 L82.13565,6.52334575 L82.13565,13.4638225 L81.348,13.463 L81.3481168,13.8129042 L39.0637615,13.8129042 L39.0637615,14.5448641 L38.948,14.544 L38.9485754,15 L1.92300622,15 L1.923,14.544 L1.88972126,14.5448641 L1.88972126,13.9759027 L1.923,13.975 L1.923,7.767 L1.58707125,7.76751932 L1.58707125,7.65365791 L1.923,7.653 L1.923,7.209 L1.4107477,7.2095165 L1.4107477,6.18709601 L1.923,6.187 L1.923,5.471 L1.7383549,5.47187253 L1.738,4.551 L1.58707125,4.55169409 L1.58707125,4.44945204 L2.104,4.449 L2.104,4.432 L2.342,4.432 L2.342,4.33 L2.104,4.33 L2.104,4.432 L1.58707125,4.43280798 L1.58707125,4.33056594 L2.104,4.33 L2.104,2.977 L2.342,2.977 L2.342,2.858 L2.104,2.858 L2.104,2.977 Z M2.342,4.449 L2.104,4.449 L2.104,5.334 L2.342,5.334 L2.342,4.449 Z M78.9047399,4.64157665 L77.1177915,4.64157665 L77.117,4.887 L78.904,4.887 L78.9047399,4.64157665 Z M42.9870786,4.64157665 L41.3192602,4.64157665 L41.319,4.887 L42.987,4.887 L42.9870786,4.64157665 Z"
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
      defautWidthPx: 416, // 默认416像素
      defautHeightPx: 78, // 默认78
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
    //   console.log(newVal, oldVal,'GangHuaLu');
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