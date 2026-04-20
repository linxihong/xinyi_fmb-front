<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
        <g id="器件参考图" transform="translate(-592, -74)">
            <g id="转角传送带" transform="translate(592.6956, 74.4272)">
                <g transform="translate(0.25, 0.1836)">
                    <path d="M105.5,60.0596036 L59.9399095,60.0596036 M0,60.0596036 L0,40 C0,17.90861 17.90861,7.95807864e-13 40,7.95807864e-13 L105.5,7.95807864e-13 M7.10542736e-14,101.632743 L8.52651283e-14,40 C9.23705556e-14,17.90861 17.90861,2.61950826e-14 40,3.02532051e-14 L60.0596036,3.39380945e-14 M60.0596036,60.3383855 L60.0596036,101.632743 L60.0596036,101.632743" id="形状结合" stroke="#D6DBE1" fill-opacity="0" fill="#D8D8D8"></path>
                    <rect id="矩形备份-93" stroke="#C9CED7" stroke-width="0.5" fill="#C9CED7" opacity="0.2" x="82.75" y="0.279801816" width="1" height="59.5"></rect>
                    <rect id="矩形备份-94" stroke="#C9CED7" stroke-width="0.5" fill="#C9CED7" opacity="0.2" x="59.7408451" y="0.279801816" width="1" height="59.5"></rect>
                    <path d="M74.5047943,63.4816736 L73.5047943,63.4816736 L74.5047943,63.4816736 Z" id="矩形备份-93" fill="#C9CED7" fill-rule="nonzero" transform="translate(74.0048, 33.4817) rotate(28) translate(-74.0048, -33.4817)"></path>
                    <path d="M85.301259,73.0465067 L84.301259,73.0465067 L85.301259,73.0465067 Z" id="矩形备份-93" fill="#C9CED7" fill-rule="nonzero" transform="translate(84.8013, 43.0465) rotate(55) translate(-84.8013, -43.0465)"></path>
                    <path d="M90.4160542,86.5331131 L89.4160542,86.5331131 L90.4160542,86.5331131 Z" id="矩形备份-93" fill="#C9CED7" fill-rule="nonzero" transform="translate(89.9161, 56.5331) rotate(83) translate(-89.9161, -56.5331)"></path>
                    <path d="M88.6774418,100.851874 L87.6774418,100.851874 L88.6774418,100.851874 Z" id="矩形备份-93" fill="#C9CED7" fill-rule="nonzero" transform="translate(88.1774, 70.8519) rotate(111) translate(-88.1774, -70.8519)"></path>
                    <path d="M80.4837172,112.722533 L79.4837172,112.722533 L80.4837172,112.722533 Z" id="矩形备份-93" fill="#C9CED7" fill-rule="nonzero" transform="translate(79.9837, 82.7225) rotate(138) translate(-79.9837, -82.7225)"></path>
                    <polygon id="矩形备份-95" fill="#C9CED7" opacity="0.2" points="0.246626615 81.6817396 0.368495958 80.6891934 59.9212651 80.6891934 59.7993957 81.6817396"></polygon>
                    <polygon id="矩形备份-96" fill="#C9CED7" opacity="0.2" points="0.246626615 60.6817396 0.368495958 59.6891934 59.9212651 59.6891934 59.7993957 60.6817396"></polygon>
                    <rect id="矩形备份-93" fill="#C9CED7" opacity="0.2" transform="translate(32.2236, 40.9633) rotate(305) translate(-32.2236, -40.9633)" x="31.7236467" y="7.33140376" width="1" height="67.263839"></rect>
                    <rect id="矩形备份-93" fill="#C9CED7" opacity="0.2" transform="translate(44.5335, 30.7326) rotate(332) translate(-44.5335, -30.7326)" x="44.0334744" y="-2.38101042" width="1" height="66.2271346"></rect>
                    <path d="M105.25,29.7138358 L105.25,30.2138358 L45.963205,30.2138358 C41.6139626,30.2138358 37.6764626,31.9767146 34.8262732,34.826904 C31.9760838,37.6770934 30.213205,41.6145934 30.213205,45.9638358 L30.213205,100.854117 L29.713205,100.854117 L29.713205,45.9638358 C29.713205,41.4765222 31.5320482,37.4140222 34.4727198,34.4733506 C37.4133914,31.532679 41.4758914,29.7138358 45.963205,29.7138358 L105.25,29.7138358 Z" id="路径-25" stroke="#C9CED7" stroke-width="0.5" fill="#C9CED7" opacity="0.5"></path>
                </g>
                <rect id="矩形" stroke="#979797" fill="#D8D8D8" opacity="0" x="0.5" y="0.5" width="105" height="101"></rect>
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
            defautWidthPx: 105,
            defautHeightPx: 105,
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