<template>
  <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
    <path
      fill="#91D8C2"
      d="M2,-5.68434189e-14 C3.1045695,-5.7046325e-14 4,0.8954305 4,2 L4.00012559,2.27961236 C4.16044882,2.25311919 4.32506086,2.23933763 4.49289175,2.23933763 L11.5071082,2.23933763 C11.6752852,2.23933763 11.84023,2.25317608 12.000866,2.27977639 L12,2 C12,0.8954305 12.8954305,-5.67081481e-14 14,-5.68434189e-14 C15.1045695,-5.7046325e-14 16,0.8954305 16,2 L16,22 C16,23.1045695 15.1045695,24 14,24 C12.8954305,24 12,23.1045695 12,22 L12.000866,21.7202236 C11.84023,21.7468239 11.6752852,21.7606624 11.5071082,21.7606624 L4.49289175,21.7606624 C4.32506086,21.7606624 4.16044882,21.7468808 4.00012559,21.7203876 L4,22 C4,23.1045695 3.1045695,24 2,24 C0.8954305,24 6.76353751e-17,23.1045695 0,22 L0,2 C-1.3527075e-16,0.8954305 0.8954305,-5.67081481e-14 2,-5.68434189e-14 Z"
      id="形状结合"
    ></path>
  </g>
</template>
<script>
import { getScale } from "../fabLayoutUtils";
export default {
  props: ["height", "color", "width", "scale"],
  data() {
    return {
      defautWidthPx: 16, // 默认16像素
      defautHeightPx: 24, // 默认24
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