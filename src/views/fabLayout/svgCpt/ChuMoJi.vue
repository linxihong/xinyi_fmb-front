<template>
  <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
    <path
     :fill="getComponentsColor(colorStatus)"
      d="M0.475249576,0 L0.475249576,0.710010072 L1.60388557,0.710010072 L1.60388557,0 L2.05701179,0 L2.05701179,0.91702795 L40.1620879,0.91702795 L40.1620879,0.0472126829 L40.4708472,0.0472126829 L40.4708472,0.710010072 L41.7090638,0.710010072 L41.7090638,0.0472126829 L41.9985601,0.0472126829 L41.9985601,0.91702795 L42.1939502,0.91702795 L42.1939502,1.13133034 L42.100194,1.13133034 L42.100194,1.63438978 L41.9985601,1.63438978 L41.998,6.617 L42.0083729,6.61725974 L42.0083729,26.3555724 L41.6994663,26.3555724 L41.699,26.352 L40.1620879,26.3528087 L40.1620879,25.1689161 L39.9064094,25.1689161 L39.906,24.846 L39.749,24.846 L39.7490734,26.3912516 L38.4853019,26.3912516 L38.4853019,29.1765885 L38.3133374,29.1765885 L38.3133374,29.8001963 L38.1497076,29.8001963 L38.1497076,30 L37.8765179,30 L37.8765179,29.8001963 L37.6957167,29.8001963 L37.6957167,29.1765885 L37.5035756,29.1765885 L37.5035756,26.4070034 L30.9609119,26.4070034 L30.9609119,29.1100835 L30.7962768,29.1100835 L30.7962768,29.8001963 L30.6389417,29.8001963 L30.6389417,30 L30.3345856,30 L30.3345856,29.8001963 L30.1898374,29.8001963 L30.1898374,29.1765885 L29.9603181,29.1765885 L29.9603181,26.3528087 L19.53229,26.3528087 L19.53229,25.1689161 L18.9250663,25.1689161 L18.9250663,24.8227781 L18.7299708,24.8227781 L18.7299708,24.3796529 L18.9250663,24.3796529 L18.9250663,24.0712748 L19.53229,24.0712748 L19.53229,22.9332329 L19.1889746,22.9332329 L19.188,22.886 L19.182,21.997 L1.97461448,21.9974243 L1.97461448,26.3912516 L0.0628694118,26.3912516 L0.062,6.049 L0.00704398521,6.04983668 L0.00605476167,5.98898644 L0.00102191366,5.67940022 L0,5.61653911 L0.062,5.616 L0.0628694118,0 L0.475249576,0 Z"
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
      defautWidthPx: 84, // 默认84像素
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
    //   console.log(newVal, oldVal,'ChuMoJi');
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