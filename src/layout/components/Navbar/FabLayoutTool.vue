<template>
    <div class="fab-layout-navi-tool">
        <div v-if="isVisible" style="display: flex;align-items: center;">
            <svg icon-class="currentFabLayout" width="16px" height="17px" style=" margin: 5px;">
                <rect id="矩形" stroke="#979797" fill="#D8D8D8" opacity="0" x="0.5" y="0.5" width="15" height="15"></rect>
                <g id="dingwei" transform="translate(2.1751, 0)" :fill="colorIcon === 'light' ? '#1c82e8' : '#00CFBE'"
                    fill-rule="nonzero">
                    <path
                        d="M2.74194057,5.82493774 C2.74194057,7.52763005 4.12224542,8.90793489 5.82493773,8.90793489 C7.52763004,8.90793489 8.90793489,7.52763005 8.90793489,5.82493774 C8.90793489,4.12224542 7.52763004,2.74194058 5.82493773,2.74194058 C4.12224542,2.74194058 2.74194057,4.12224542 2.74194057,5.82493774 Z"
                        id="路径"></path>
                    <path
                        d="M5.82493772,0 C2.60791344,0 0,2.60791347 0,5.82493775 C0,9.04196203 2.60791346,11.6498755 5.82493774,11.6498755 C9.04196202,11.6498755 11.6498755,9.04196202 11.6498755,5.82493774 C11.6498755,4.28006819 11.0361784,2.79847249 9.94379071,1.70608476 C8.85140297,0.613697029 7.36980726,0 5.82493772,0 Z M8.85359706,8.85359707 C7.1809147,10.5262794 4.46896076,10.5262794 2.7962784,8.85359707 C1.12359604,7.18091471 1.12359604,4.46896078 2.7962784,2.79627842 C4.46896076,1.12359606 7.1809147,1.12359606 8.85359706,2.79627842 C10.5262794,4.46896078 10.5262794,7.18091471 8.85359706,8.85359707 L8.85359706,8.85359707 Z"
                        id="形状"></path>
                    <path
                        d="M8.3163848,12.3161879 L3.33349066,12.3161879 C3.09222216,12.3159339 2.87461798,12.4612142 2.78235606,12.6841454 C2.69009414,12.9070765 2.74139042,13.1636435 2.91227617,13.3339627 L5.40372324,15.8254098 C5.51539937,15.9371923 5.66692858,16 5.82493773,16 C5.98294688,16 6.13447609,15.9371923 6.24615222,15.8254098 L8.73759929,13.3339627 C8.90848504,13.1636435 8.95978132,12.9070765 8.8675194,12.6841454 C8.77525748,12.4612142 8.5576533,12.3159339 8.3163848,12.3161879 L8.3163848,12.3161879 Z"
                        id="路径"></path>
                </g>
            </svg>
            <div class="position">
                <div><span class="subTitle">{{ $t('label.CurrentPosition') }}</span></div>
                <el-select clearable v-model="currentFabLayout" size="small" style="width: 100px;"
                    @change="onFabLayoutChange">
                    <el-option v-for="item in fabLauoutList" :key="item.value" :label="item.label"
                        :value="item.value" />
                </el-select>
            </div>
            <svg-icon icon-class="separator" width="12px" height="28px"
                style="transform: scaleY(3); margin: 5px;"></svg-icon>

            <!-- <svg icon-class="fabStage" width="16px" height="17px" style=" margin: 5px;">
                <g id="a-shuzihuachanxianRW" transform="translate(0, 0.5542)"
                    :fill="colorIcon === 'light' ? '#1c82e8' : '#00CFBE'" fill-rule="nonzero">
                    <path
                        d="M13.3854352,7.95737123 C13.1580817,7.95737123 12.9307282,8.18472469 12.9307282,8.41207815 L12.9307282,10.5719361 C12.9307282,10.7992895 13.1580817,11.026643 13.3854352,11.026643 L15.5452931,11.026643 C15.7726465,11.026643 16,10.7992895 16,10.5719361 L16,8.52575488 C16,8.18472469 15.7726465,7.95737123 15.5452931,7.95737123 L14.9769094,7.95737123 L14.9769094,1.59147425 C14.9769094,0.682060391 14.294849,0 13.4991119,0 L4.40497336,0 C3.72291297,0 3.04085258,0.227353464 2.58614565,0.795737123 C2.13143872,1.25044405 1.79040853,1.93250444 1.90408526,2.61456483 C1.90408526,3.86500888 2.81349911,5.0017762 4.06394316,5.22912966 L4.06394316,12.277087 L2.13143872,12.277087 C1.56305506,12.277087 1.10834813,12.731794 1.10834813,13.3001776 L1.10834813,13.982238 L0.539964476,13.982238 C0.312611012,13.982238 0.198934281,14.0959147 0.0852575488,14.2095915 C-0.0284191829,14.3232682 -0.0284191829,14.5506217 0.0852575488,14.6642984 C0.198934281,14.7779751 0.312611012,14.8916519 0.539964476,14.8916519 L15.4316163,14.8916519 C15.6589698,14.8916519 15.8863233,14.6642984 15.8863233,14.4369449 C15.8863233,14.2095915 15.6589698,13.982238 15.4316163,13.982238 L10.0888099,13.982238 L10.0888099,13.3001776 C10.0888099,12.731794 9.63410302,12.277087 9.06571936,12.277087 L6.90586146,12.277087 L6.90586146,3.18294849 L13.3854352,3.18294849 C13.6127886,3.18294849 13.7264654,3.18294849 13.9538188,3.06927176 L13.9538188,7.95737123 L13.3854352,7.95737123 Z M3.72291297,3.75133215 C3.38188277,3.52397869 3.15452931,3.06927176 3.15452931,2.61456483 C3.15452931,2.1598579 3.38188277,1.81882771 3.72291297,1.59147425 C4.06394316,1.36412078 4.51865009,1.36412078 4.97335702,1.59147425 C5.31438721,1.81882771 5.54174067,2.27353464 5.54174067,2.61456483 C5.54174067,3.06927176 5.31438721,3.41030195 4.97335702,3.63765542 C4.51865009,3.86500888 4.06394316,3.86500888 3.72291297,3.75133215 L3.72291297,3.75133215 Z M5.76909414,12.277087 L4.97335702,12.277087 L4.97335702,5.22912966 C5.20071048,5.11545293 5.54174067,5.0017762 5.76909414,4.77442274 L5.76909414,12.277087 L5.76909414,12.277087 Z M6.90586146,2.1598579 C6.79218472,1.70515098 6.67850799,1.36412078 6.3374778,1.02309059 L11.9076377,1.02309059 C11.7939609,1.13676732 11.7939609,1.36412078 11.7939609,1.59147425 C11.7939609,1.81882771 11.7939609,2.04618117 11.9076377,2.1598579 L6.90586146,2.1598579 Z"
                        id="形状"></path>
                </g>
            </svg> -->
            <!-- <div class="position">
                <div><span class="subTitle">{{ $t('label.CurrentProductionLine') }}</span></div>
                <el-select clearable v-model="currentFabRegion" size="small" style="width: 100px"
                    @change="onStageChange">
                    <el-option v-for="item in fabRegionList" :key="item.value" :label="item.label"
                        :value="item.value" />
                </el-select>
            </div> -->
            <!-- <svg-icon icon-class="separator" width="12px" height="28px"
                style="transform: scaleY(3); margin: 5px;"></svg-icon> -->
        </div>
    </div>
</template>

<script lang="ts">
export default {
    name: 'naviFablayoutTool'
};
</script>

<script setup lang="ts">
import { onMounted, ref, computed, watch,watchEffect } from 'vue';
import useStore from '@/store';
import { getLayout } from '@/api/fabLayout.js'
import router from "@/router";

const currentFabLayout = ref('') as any;
const fabLauoutList = ref([]) as any;

const currentFabRegion = ref('') as any;
const fabRegionList = ref([]) as any;

// 打开建模监控页面的时候，此控件会出现在导航条的右上角
const isVisible = computed(() =>
    useStore().app.dashboard.visible
);
const colorIcon = computed(() =>
    useStore().app.colorStyle
);

onMounted(() => {

    //监控界面显示哪些内容
    fabRegionList.value = [
        { label: '所有', value: 'all' },
        { label: '前段', value: 'front' },
        { label: '后段', value: 'back' },
    ];
    currentFabRegion.value = useStore().app.dashboard.region;
    // getFLayoutList()
})

watchEffect(() => {  
    // 当isVisible变化或这里访问的任何其他响应式属性变化时，这个函数会重新运行  
    if (isVisible.value) {   
        getFLayoutList();  
    }  
});   
function onFabLayoutChange(event: any) {
    let selectedItem = fabLauoutList.value.filter(function (item: any) {
        return item.value == event;
    })

    if (selectedItem.length > 0) {
        const tabIdIndex = fabLauoutList.value.findIndex(j => j.value === selectedItem[0].value);

        useStore().app.dashboard.activeLayout = tabIdIndex
    }
}

function onStageChange(event: any) {
    useStore().app.dashboard.region = event;
}

function getFLayoutList() {
    // currentFabLayout.value = localStorage.getItem('layoutId');
    // let p = {
    //     queryName: "GetLayout",
    //     versionCode: "V0001",
    //     bindMap: {
    //         LAYOUTNAME: ''
    //     }
    // }
    getLayout().then(res => {
          currentFabLayout.value = res?.data[0].ID || ''
        if (res.data == null || res.data == undefined) {
            fabLauoutList.value = [];
        }
        else {
            fabLauoutList.value = res.data.map((item: any) => {
                return { label: item.LAYOUTNAME, value: item.ID }
            })
        }
    });
}

</script>

<style lang="scss">
.fab-layout-navi-tool {
    .position {
        .subTitle {
            font-size: 12px;
            color: #8F98AD;
        }
    }

    .el-select--small .el-select__wrapper {
        padding: 0px;
        box-shadow: none;
    }
}
</style>