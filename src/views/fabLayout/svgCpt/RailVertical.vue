<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
        <g id="器件参考图" transform="translate(-732, -52)">
            <g id="传送带-竖" transform="translate(762.7132, 105.8642) rotate(-270) translate(-762.7132, -105.8642)translate(709.7132, 75.8344)">
                <g id="传送带-直" transform="translate(0.25, 0)">
                    <path d="M105.5,60.0596036 L0,60.0596036 M0,0 L105.5,0" id="形状" stroke="#D6DBE1" fill-opacity="0" fill="#D8D8D8"></path>
                    <path d="M105.25,30.4155797 L105.25,30.9155797 L0.75,30.9155797 L105.25,30.4155797 Z" id="直线" stroke="#C9CED7" stroke-width="0.5" fill="#C9CED7" opacity="0.5"></path>
                    <g id="编组-2" transform="translate(22.25, 0.0298)" fill="#C9CED7" opacity="0.2" stroke="#C9CED7" stroke-width="0.5">
                        <rect id="矩形备份-93" x="0.25" y="0.25" width="1" height="59.5"></rect>
                        <rect id="矩形备份-93" x="20.25" y="0.25" width="1" height="59.5"></rect>
                        <rect id="矩形备份-93" x="40.25" y="0.25" width="1" height="59.5"></rect>
                        <rect id="矩形备份-93" x="60.25" y="0.25" width="1" height="59.5"></rect>
                    </g>
                </g>
                <rect id="矩形" stroke="#979797" fill="#D8D8D8" opacity="0" x="0.5" y="0.529801816" width="105" height="59"></rect>
            </g>
        </g>
    </g>
</template>
<script>
import { getScale } from '../fabLayoutUtils'
export default {

    props: ['height', 'color', 'width', 'scale'],
    data() {
        return {
            defautWidthPx: 60,
            defautHeightPx: 106,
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