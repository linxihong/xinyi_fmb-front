<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
        <path :fill="getComponentsColor(colorStatus)" d="M56.1207751,40 L88.7588949,27.3592659 L88.7588949,18.9544367 L110.57559,18.9544367 L110.57559,17.870156 L110.085138,17.870156 L110.085138,5.80566311 L110.57559,5.80566311 L110.57559,4.79615553 L88.7588949,4.79615553 L88.7588949,3.26774125 L77.9974956,3.26774125 L77.9974956,0 L73.1732906,0 L73.1732906,3.15055207 C47.0919268,3.07242594 34.0512449,3.07242594 34.0512449,3.15055207 C34.0512449,3.22867819 34.0512449,2.98270659 34.0512449,2.41263728 L29.9545809,2.41263728 L29.9545809,0 L25.0066616,0 L25.0066616,2.41263728 L21.5306353,2.41263728 L21.5306353,5.07934318 L1.33445676,5.07934318 L1.33445676,4.79615553 L-1.13686838e-13,4.79615553 L-1.13686838e-13,5.80566311 L0.474889938,5.80566311 L0.474889938,17.8617773 L-1.13686838e-13,17.8617773 L-1.13686838e-13,18.7257923 L1.33445676,18.7257923 L1.33445676,18.3406856 L21.5306353,18.3406856 L21.5306353,28.0196285 L33.2163269,37.0468146 L39.6406179,28.7358139 L33.4353985,23.7017024 L33.4353985,20.3179368 L64.2305751,20.3179368 L64.2305751,24.4066886 L51.8510771,29.1756934 L56.1207751,40 Z" id="路径-185"></path>
    </g>
</template>
<script>
import { getScale } from '../fabLayoutUtils'
import { getComponentsColor } from '../../../utils/commpentColor.js'
export default {

    props: ['height', 'color', 'width', 'scale',"mesData"],
    data() {
        return {
            defautWidthPx: 32, // 默认92像素
            defautHeightPx: 30,// 默认60
            scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
            scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
            colorStatus: '',
            getComponentsColor
        }
    },
    watch: {
        height(newVal, oldVal) {
            this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
        },
        width(newVal, oldVal) {
            this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
        },
        mesData(newVal, oldVal) {
            //   console.log(newVal, oldVal,'WanGangLu');
            this.colorStatus = newVal.MACHINESTATENAME || ''

        }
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