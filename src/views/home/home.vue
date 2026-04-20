<template>
  <div class="" ref="mainDiv">
    <el-row :gutter="20">
      <el-col v-for="(item, index) in cardItem" :key="item" :span="5" :style="{flex:'0 0 20%','padding-left': index == 0?'10px':'0px'}">
        <el-card :body-style="{ 'background-size': '100%','background-image':item.url,'background-repeat':'no-repeat'}" shadow="always" >
          <el-row>
            <el-col :span="12">
<!--              <el-avatar :size="50" fit="fill" src="/src/assets/images/u722.svg" />-->
              <!-- <img src="/src/assets/images/u722.svg" style="width: 10vh;height: 9vh;"> -->
            </el-col>
            <el-col :span="12">
              <div style="width:100%;color:#6E9FFF;font-size:2vw;font-weight:bold">{{ item.number }}</div>
              <div style="width:100%;color:#333;font-size: 1vw;">{{ item.title }}</div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
    </el-row>
    <div style="margin-top:10px;">
      <el-row :gutter="20">
        <el-col :span="7" style="padding-right: 5px;">
          <el-card shadow="always" style="height: 35vh;">
            <template #header>
              <div class="card-header" style="font-size: 14px;font-weight: bold;">
                <span >当前产出进度(%)</span>
              </div>
            </template>
            <div ref="main" style="width: 100%; height: 25vh;"></div>
          </el-card>
        </el-col>
        <el-col :span="10" style="padding-right: 5px;padding-left: 5px;">
          <el-card shadow="always" style="height: 35vh;">
            <template #header>
              <div class="card-header" style="font-size: 14px;font-weight: bold;">
                <span>各车间WIP对比图</span>
              </div>
            </template>
            <div ref="wipChart" style="width: 100%; height: 25vh;"></div>
          </el-card>
        </el-col>
        <el-col :span="7" style="padding-left: 5px;">
          <el-card shadow="always" style="height: 35vh;">
            <template #header>
              <div class="card-header" style="font-size: 14px;font-weight: bold;">
                <span>各车间良品率</span>
              </div>
            </template>
            <div ref="lineChart" style="width: 100%; height: 25vh;"></div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <div style="margin-top:12px">
      <el-row :gutter="20">
        <el-col :span="7" style="padding-right: 5px;">
          <el-card shadow="always" style="height: 35vh;">
            <template #header>
              <div class="card-header" style="font-size: 14px;font-weight: bold;">
                <span>当月不良CodeTOP10</span>
              </div>
            </template>
            <div ref="pieChart" style="width: 100%; height: 25vh;"></div>
          </el-card>
        </el-col>
        <el-col :span="10" style="padding-right: 5px;padding-left: 5px;">
          <el-card shadow="always" style="height: 35vh;">
            <template #header>
              <div class="card-header" style="font-size: 14px;font-weight: bold;">
                <span>各车间WIP明细</span>
              </div>
            </template>
            <div>
              <el-table :border="true" :data="wipDetailData.data" style="width: 100%;height: 25vh;">
                <el-table-column label="序号" type="index" width="50" />
                <template v-for="(col, index) in wipDetailColumn" :key="index">
                  <el-table-column v-if="!col.hide" :label="col.header" :prop="col.field" show-overflow-tooltip>
                    <template #default="scope">
                      <span>{{ scope.row[col.field] }}</span>
                    </template>
                  </el-table-column>
                </template>
                <template v-slot:empty>
                  <svg-icon icon-class="noData" width="160px" height="160px" />
                </template>
              </el-table>
            </div>
          </el-card>
        </el-col>
        <el-col :span="7" style="padding-left: 5px;">
          <el-card shadow="always" style="height: 35vh;">
            <template #header>
              <div class="card-header" style="font-size: 14px;font-weight: bold;">
                <span>各车间MRB报废比</span>
              </div>
            </template>
            <div ref="funnelChart" style="width: 100%; height: 25vh;"></div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: "home",
};
</script>
<script lang="ts" setup>
import { onMounted, reactive, toRefs, ref } from 'vue';
import { useResizeObserver } from '@vueuse/core';
import { getLanguage } from "@/lang";
import * as echarts from "echarts";
import { getLevelBar, getBar, getLine, getPieChart, getFunnel } from '@/utils/chart';

const state = reactive({
  mainDiv: ref(null),
  cardItem: reactive([{
    title: '本月计划数',
    number: '3200',
    url: 'url("/src/assets/images/计划数.png")'
  }, {
    title: '本月投入批次',
    number: '2860',
    url: 'url("/src/assets/images/投入批次.png")'
  }, {
    title: '本月产出数',
    number: '2659',
    url: 'url("/src/assets/images/产出数.png")'
  }, {
    title: '本月入库数',
    number: '2630',
    url: 'url("/src/assets/images/入库数.png")'
  }, {
    title: '本月返工数',
    number: '35',
    url: 'url("/src/assets/images/返工数.png")'
  }]),
  main: ref(),
  wipChart: ref(),
  lineChart: ref(),
  pieChart: ref(),
  funnelChart: ref(),
  chartdata: reactive({
    xdata: [] as any,
    ydata: [] as any,
    sdata: [] as any
  }),
  wipDetailData: reactive({
    data: [] as any
  }),
  wipDetailColumn: ref([]) as any
})

const { mainDiv, cardItem, main, wipChart, lineChart, pieChart, funnelChart, chartdata, wipDetailData, wipDetailColumn } = toRefs(state);

onMounted(() => {
  setLanguage()
  init()
})
function init() {
  // 基于准备好的dom，初始化echarts实例
  let myChart = echarts.init(main.value);
  let myWipChart = echarts.init(wipChart.value);
  let myLineChart = echarts.init(lineChart.value);
  let myPieChart = echarts.init(pieChart.value);
  let myFunnelChart = echarts.init(funnelChart.value);
  // 指定图表的配置项和数据
  state.chartdata.ydata = ['MO2023095001', 'MO2023095002', 'MO2023095003', 'MO2023095004', 'MO2023095005', 'MO2023095006'];
  state.chartdata.sdata = [15, 20, 36, 20, 30, 25];
  let option = getLevelBar(state.chartdata);
  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option);
  state.chartdata.xdata = ['内层线路', '压合', '钻孔', '外层线路', '阻焊', '字符', '化金', 'ET测试', 'FQC'];
  state.chartdata.sdata = [100, 200, 300, 250, 300, 400, 350, 200, 300];
  myWipChart.setOption(getBar(state.chartdata));
  state.chartdata.xdata = ['内层线路', '压合', '钻孔', '外层线路', '阻焊', '字符', '化金', 'ET测试', 'FQC'];
  state.chartdata.sdata = [0.5, 0.6, 0.9, 1.0, 0.8, 0.7, 0.9, 0.8, 0.6];
  myLineChart.setOption(getLine(state.chartdata));
  state.chartdata.sdata = [
    { value: 300, name: '焊膏溢出' },
    { value: 535, name: '焊盘虚焊' },
    { value: 580, name: '焊盘腐蚀' },
    { value: 484, name: '钻孔误差' },
    { value: 300, name: '焊接短路' },
    { value: 2100, name: '钻孔残留' }
  ]
  myPieChart.setOption(getPieChart(state.chartdata));
  state.chartdata.xdata = ['阻焊', '钻孔', '线路', '字符', '压合'];
  state.chartdata.sdata = [
    { value: 60, name: '阻焊' },
    { value: 20, name: '钻孔' },
    { value: 80, name: '线路' },
    { value: 40, name: '字符' },
    { value: 100, name: '压合' },
  ]
  myFunnelChart.setOption(getFunnel(state.chartdata));
  useResizeObserver(state.mainDiv, (entries) => {
    myChart.resize();
    myWipChart.resize();
    myPieChart.resize();
    myLineChart.resize();
    myFunnelChart.resize();
  })
}

function setLanguage() {
  if (getLanguage() == "en") {
    wipDetailColumn.value = [
      { header: "lotName", field: "LOTNAME", hide: false },
      { header: "productRequestName", field: "PRODUCTREQUESTNAME", hide: false },
      { header: 'productSpecName', field: 'PRODUCTSPECNAME', hide: false },
      { header: "AREA", field: "AREA", hide: false },
      { header: "productQuantity", field: "PRODUCTQUANTITY", hide: false },

    ];
  } else {
    wipDetailColumn.value = [
      { header: "批次卡号", field: "LOTNAME", hide: false },
      { header: "生产工单", field: "PRODUCTREQUESTNAME", hide: false },
      { header: '产品型号', field: 'PRODUCTSPECNAME', hide: false },
      { header: "工艺段", field: "AREA", hide: false },
      { header: "数量", field: "PRODUCTQUANTITY", hide: false },

    ];
  }
  state.wipDetailData.data = [{
    LOTNAME:'LC202929',
    PRODUCTREQUESTNAME:'MO230900001',
    PRODUCTSPECNAME:'MTC20291-001',
    AREA:'压合',
    PRODUCTQUANTITY:'144'
  },{
    LOTNAME:'LC202929',
    PRODUCTREQUESTNAME:'MO230900001',
    PRODUCTSPECNAME:'MTC20291-001',
    AREA:'压合',
    PRODUCTQUANTITY:'144'
  },{
    LOTNAME:'LC202929',
    PRODUCTREQUESTNAME:'MO230900001',
    PRODUCTSPECNAME:'MTC20291-001',
    AREA:'压合',
    PRODUCTQUANTITY:'144'
  },{
    LOTNAME:'LC202929',
    PRODUCTREQUESTNAME:'MO230900001',
    PRODUCTSPECNAME:'MTC20291-001',
    AREA:'压合',
    PRODUCTQUANTITY:'144'
  },{
    LOTNAME:'LC202929',
    PRODUCTREQUESTNAME:'MO230900001',
    PRODUCTSPECNAME:'MTC20291-001',
    AREA:'压合',
    PRODUCTQUANTITY:'144'
  }]
}


</script>
<style lang="scss" scoped>
.main-div {
  width: 100%;
  height: 100%;
  background-color: white;
  padding: 10px;
  box-shadow: 0 0 3px 0 rgba(0, 0, 0, 0.2);
}

:deep(.el-card__header) {
  height: 40px !important;
  padding: 10px 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
