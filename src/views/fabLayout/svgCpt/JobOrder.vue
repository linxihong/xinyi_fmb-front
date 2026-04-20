<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"
        :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
        <polygon id="路径" fill="#67AB9A" opacity="0.6" points="16 0 16 16 0 16 0 0"></polygon>
        <g id="编组" fill="#91D8C2">
            <path
                d="M4,0 L0.8,0 L0,0 L0,0.8 L0,15.2 L0,16 L0.8,16 L4,16 L4,15.2 L0.8,15.2 L0.8,0.8 L4,0.8 L4,0 Z M12,15.2 L15.2,15.2 L15.2,0.8 L12,0.8 L12,0 L15.2,0 L16,0 L16,0.8 L16,15.2 L16,16 L15.2,16 L12,16 L12,15.2 Z"
                id="形状" fill-rule="nonzero"></path>
            <rect id="矩形" opacity="0.885419573" x="6" y="6" width="4" height="4"></rect>
            <text x="18" y="10" width="0" font-size="5" fill="#31D4A2" text-anchor="left" v-if="processRate"> {{
                JobOrderName || '优化包' }} {{ ':' }} {{ processRate }}</text>
        </g>
    </g>
</template>
<script>
import { getScale } from "../fabLayoutUtils";
import { getInProductionOrderRequest } from "@/api/parameter.js";
import router from "@/router";
export default {
    props: ["height", "color", "width", "scale", 'LineBody','JobOrderName'],
    data() {
        return {
            defautWidthPx: 18,
            defautHeightPx: 24,
            scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
            scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
            processRate: '',
            intervalId: null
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
        getTaskListInformation() {
            let arrt = [
                {
                    "lineName": this.LineBody || 'NA'
                },
            ]
            getInProductionOrderRequest(arrt).then((res) => {
                if (res.code === '0' && res.data) {
                    let dataList = res.data || [];
                    if (dataList && dataList.length > 0 && dataList[0].orderList && dataList[0].orderList.length > 0) {
                        this.processRate = dataList?.[0].orderList?.[0]?.optimizationNo || '';
                    } else {
                        this.processRate = '';
                    }

                }
            })
        }

    },
    computed: {
        showhideFun() {
            return router.currentRoute.value.path === '/fabLayout/fabLayoutDashboard' || router.currentRoute.value.path === '/fabLayout/fabLayoutDashboards'
        },
    },
    created() {
        if (this.showhideFun) {
            this.getTaskListInformation()
        }
    },
    mounted() {
        this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
        this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
        this.intervalId = setInterval(this.getTaskListInformation, 300000);
    },
    beforeUnmount() {
        // 组件销毁前清除定时器  
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }

    },
    onUnmounted() {
        clearInterval(this.intervalId);
    }
};
</script>
<style lang="less" scoped></style>