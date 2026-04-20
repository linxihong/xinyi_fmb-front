<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
          <path
           :fill="getComponentsColor(colorStatus)"
            d="M12.0344553,0 L12.0344553,32 L0.0344553015,32 L0.0344553015,0 L12.0344553,0 Z M11.0344553,1 L1.0344553,1 L1.0344553,31 L11.0344553,31 L11.0344553,1 Z M5.24049421,27.3428767 L5.24049421,30.5181009 L2.06527003,30.5181009 L2.06527003,27.3428767 L5.24049421,27.3428767 Z M10.1025562,27.3428767 L10.1025562,30.5181009 L6.92733206,30.5181009 L6.92733206,27.3428767 L10.1025562,27.3428767 Z M5.24049421,20.9924283 L5.24049421,24.1676525 L2.06527003,24.1676525 L2.06527003,20.9924283 L5.24049421,20.9924283 Z M10.1025562,20.9924283 L10.1025562,24.1676525 L6.92733206,24.1676525 L6.92733206,20.9924283 L10.1025562,20.9924283 Z M5.24049421,14.6419799 L5.24049421,17.8172041 L2.06527003,17.8172041 L2.06527003,14.6419799 L5.24049421,14.6419799 Z M10.1025562,14.6419799 L10.1025562,17.8172041 L6.92733206,17.8172041 L6.92733206,14.6419799 L10.1025562,14.6419799 Z M5.24049421,8.29153156 L5.24049421,11.4667557 L2.06527003,11.4667557 L2.06527003,8.29153156 L5.24049421,8.29153156 Z M10.1025562,8.29153156 L10.1025562,11.4667557 L6.92733206,11.4667557 L6.92733206,8.29153156 L10.1025562,8.29153156 Z M5.24049421,1.94108319 L5.24049421,5.11630737 L2.06527003,5.11630737 L2.06527003,1.94108319 L5.24049421,1.94108319 Z M10.1025562,1.94108319 L10.1025562,5.11630737 L6.92733206,5.11630737 L6.92733206,1.94108319 L10.1025562,1.94108319 Z"
            id="形状结合" 
            fill-rule="nonzero"
          ></path>
          <path fill="#91D8C2" d="M5.55702945,0.0493066256 L5.55702945,32 M11.0997484,6.67926615 L0,6.67926615 M11.0997484,0.0493066256 L0,0.0493066256 M11.0997484,13.0297145 L0,13.0297145 M11.0997484,19.3801629 L0,19.3801629 M11.0997484,25.7306113 L0,25.7306113 M11.0997484,32 L0,32 M7.70416026e-05,0.0493066256 L7.70416026e-05,32 M11.1136718,0.0493066256 L11.1136718,32" id="形状结合"></path>
      </g>
  </template>
  <script>
  import { getScale } from "../fabLayoutUtils";
  import { getComponentsColor } from '../../../utils/commpentColor.js' 
  export default {
    props: ['height', 'color', 'width', 'scale','mesData'],
    data() {
      return {
        defautWidthPx: 57, // 默认110像素
        defautHeightPx: 162, // 默认322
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
        // console.log(newVal, oldVal,'LiPianCang');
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