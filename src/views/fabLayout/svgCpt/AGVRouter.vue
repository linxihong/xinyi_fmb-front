<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" opacity="0.885419573"
        :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
        <path fill-opacity="0.3" fill="#91D8C2"
            d="M0,0 L12,0 L12,3.02790527 L0,3.02790527 L0,0 Z M72,0 L84,0 L84,3.02790527 L72,3.02790527 L72,0 Z M36,0 L48,0 L48,3.02790527 L36,3.02790527 L36,0 Z M18,0 L30,0 L30,3.02790527 L18,3.02790527 L18,0 Z M90,0 L102,0 L102,3.02790527 L90,3.02790527 L90,0 Z M54,0 L66,0 L66,3.02790527 L54,3.02790527 L54,0 Z"
            id="形状结合"></path>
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
    created() { },
    mounted() {
        this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
        this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    },
};
</script>
<style lang="less" scoped></style>