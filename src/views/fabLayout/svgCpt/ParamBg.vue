<template>
        <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"
            :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">

            <rect x="5" y="5" width="830" height="120"
                style="fill:transparent; stroke:rgba(38,36,57); stroke-width: 1;opacity: 1.0;" />

            <rect x="5" y="5" width="30" height="2" style="fill:#979797; stroke:#979797; stroke-width: 1;opacity: 1;" />
            <rect x="5" y="5" width="2" height="30" style="fill:#979797; stroke:#979797; stroke-width: 1;opacity: 1;" />

            <rect x="805" y="5" width="30" height="2"
                style="fill:#979797; stroke:#979797; stroke-width: 1;opacity: 1;" />
            <rect x="835" y="5" width="2" height="30"
                style="fill:#979797; stroke:#979797; stroke-width: 1;opacity: 1;" />

            <rect x="5" y="125" width="30" height="2"
                style="fill:#979797; stroke:#979797; stroke-width: 1;opacity: 1;" />
            <rect x="5" y="95" width="2" height="30"
                style="fill:#979797; stroke:#979797; stroke-width: 1;opacity: 1;" />

            <rect x="805" y="125" width="30" height="2"
                style="fill:#979797; stroke:#979797; stroke-width: 1;opacity: 1;" />
            <rect x="835" y="95" width="2" height="30"
                style="fill:#979797; stroke:#979797; stroke-width: 1;opacity: 1;" />

        </g>
</template>
<script>
import { getScale } from '../fabLayoutUtils'
export default {

    props: ['height', 'color', 'width', 'scale'],
    data() {
        return {
            defautWidthPx: 840,
            defautHeightPx: 130,
            scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
            scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
        }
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
        }
    },
    computed: {
    },
    created() {
    },
    mounted() {
        this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
        this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    }
}
</script>
<style lang="less" scoped></style>