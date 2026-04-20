<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"
        :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
        <rect id="矩形" :fill="getComponentsColor(colorStatus)" opacity="0.9" x="206.741641" y="0" width="135.053763" height="40"></rect>
        <polygon id="路径-186" :fill="getComponentsColor(colorStatus)"
            points="0 27.5958004 8.08901939 27.5958004 8.08901939 30.2951627 154.785278 30.2951627 154.785278 32.5071235 178.471703 32.5071235 178.471703 35.0119426 180.631724 35.0119426 180.631724 37.2043011 341.254198 37.2043011 341.254198 35.0119426 342.80646 35.0119426 342.80646 32.4000507 366.309876 32.4000507 366.309876 30.2951627 512.4782 30.2951627 512.4782 27.5958004 521.638364 27.5958004 521.638364 12.7422064 512.4782 12.7422064 512.4782 10.1002219 363.778018 10.1002219 363.778018 13.9226565 342.80646 13.9226565 342.80646 5.40786268 341.254198 5.40786268 341.254198 2.79569892 180.024559 2.79569892 180.024559 5.40786268 178.471703 5.40786268 178.471703 12.7422064 157.801287 12.7422064 157.801287 10.1002219 8.08901939 10.1002219 8.08901939 12.7422064 0 12.7422064">
        </polygon>
    </g>
</template>
<script>
import { getScale } from '../fabLayoutUtils'
import { getComponentsColor } from '../../../utils/commpentColor.js'
export default {

    props: ['height', 'color', 'width', 'scale','mesData'],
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
            //   console.log(newVal, oldVal,'JunzhiLu');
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