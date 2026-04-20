<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"
        :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">

        <path
            d="M23.322685,20 L23.322685,20.5 L0,20.5 L0,20 L23.322685,20 Z M23.322685,8.52651283e-14 L23.322685,0.5 L9.05941988e-14,0.5 L9.05941988e-14,1.06914477e-13 L23.322685,8.52651283e-14 Z"
            id="形状" fill="#D6DBE1"></path>
        <path
            d="M3.12363289,0.25992408 L3.12324645,10.2949241 L8.68924645,10.2949241 L8.6899836,0.25992408 L9.1899836,0.25992408 L9.18924645,10.2949241 L14.7562464,10.2949241 L14.7563343,0.25992408 L15.2563343,0.25992408 L15.2562464,10.2949241 L20.8222464,10.2949241 L20.822685,0.25992408 L21.322685,0.25992408 L21.3222464,10.2949241 L23.822685,10.2952144 L23.822685,10.8080349 L21.3222464,10.8079241 L21.322685,20.2400759 L20.822685,20.2400759 L20.8222464,10.8079241 L15.2562464,10.8079241 L15.2563343,20.2400759 L14.7563343,20.2400759 L14.7562464,10.8079241 L9.18924645,10.8079241 L9.1899836,20.2400759 L8.6899836,20.2400759 L8.68924645,10.8079241 L3.12324645,10.8079241 L3.12363289,20.2400759 L2.62363289,20.2400759 L2.62324645,10.8079241 L0.168246445,10.8080349 L0.168246445,10.2952144 L2.62324645,10.2949241 L2.62363289,0.25992408 L3.12363289,0.25992408 Z M2.62327601,10.5449241 L0.418246445,10.5449241 L0.418246445,10.5579241 L2.62323516,10.5579241 L2.8732362,10.5579128 L8.93922691,10.5579241 L23.5722464,10.5579241 L23.5722464,10.5449241 L21.3222174,10.5449241 L21.0712464,10.5439241 L15.0062443,10.5449241 L2.87323682,10.5449241 L2.62327601,10.5449241 Z"
            id="形状结合" fill="#C9CED7" opacity="0.548558553"></path>

    </g>
</template>
<script>
import { getScale } from '../fabLayoutUtils'
export default {

    props: ['height', 'color', 'width', 'scale'],
    data() {
        return {
            defautWidthPx: 72,
            defautHeightPx: 40,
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