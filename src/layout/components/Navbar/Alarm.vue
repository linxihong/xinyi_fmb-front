<template>
  <div>
    <div class="navi-alarm" @click="onClickAlarm">
      <svg aria-hidden="true" class="alarm-svg-icon" style="width: 22px; height: 25px">
        <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
          <g id="料架管理" transform="translate(-1780, -20)">
            <g id="铃铛" transform="translate(1780, 25)">
              <g id="lingdang" transform="translate(2.5714, 2)"
                :fill="app.colorStyle === 'light' ? '#1c82e8' : '#00CFBE'" fill-rule="nonzero">
                <path
                  d="M9.38285714,14.4 L9.38285714,16 L5.51085714,16 L5.51085714,14.4 L9.38171429,14.4 L9.38285714,14.4 Z M0,13.1428571 L0,11.5428571 L1.70514286,11.5428571 L1.70514286,7.04 C1.7054972,4.19938399 3.79199469,1.79012685 6.60342857,1.384 L6.60342857,0 L8.20342857,0 L8.20342857,1.37942857 C11.0297198,1.77139942 13.1339495,4.18780043 13.1337143,7.04114286 L13.1337143,11.5428571 L14.8571429,11.5428571 L14.8571429,13.1428571 L0,13.1428571 L0,13.1428571 Z M7.41942857,2.92571429 C5.14717131,2.92571429 3.30514286,4.76774274 3.30514286,7.04 L3.30514286,11.5428571 L11.5337143,11.5428571 L11.5337143,7.04 C11.5337143,4.76774274 9.69168583,2.92571429 7.41942857,2.92571429 Z"
                  id="形状"></path>
              </g>
              <rect id="矩形" stroke="#979797" fill="#D8D8D8" opacity="0" x="0.5" y="0.5" width="19" height="25"></rect>
            </g>
            <g id="铃铛" transform="translate(1780, 22)" v-if="hasAlarm">
              <circle cx="13" cy="7" r="8" fill="red" :stroke="app.colorStyle === 'light' ? 'red' : 'black'" stroke-width="1" />
              <text x="13" y="10" font-size="10" fill="#fff" text-anchor="middle">{{ messageCount }}</text>
            </g>
          </g>
        </g>
      </svg>

      <div class="dialog_title_text_cls" @click.stop="doNothing" v-if="showDialog">{{ dialogText(attr) }}</div>
    </div>
    <el-dialog v-model="dialogVisible" :title="$t('label.DeviceAlarm')" width="90%" class="div_dialog3"
      :close-on-click-modal="false" :before-close="handleClose">
      <el-tabs v-model="activeName" @tab-click="handleClick"
        :class="app.colorStyle === 'light' ? 'tabsClass' : 'tabsClass2'">
        <el-tab-pane :label="$t('label.Real_Time_Alarm')" name="first">
          <el-table ref="realAlarmTable" :data="state.alarmMessageList" @row-click="handleRowClicsk" :height="dialogHeight" border highlight-current-row stripe>
            <el-table-column :label="$t('label.serialNo')" width="50">
              <template #default="scope">
                {{ scope.$index + 1 }}
              </template>
            </el-table-column>
            <el-table-column property="RULETYPE" :label="$t('label.RULETYPE')" width="120" align="center" show-overflow-tooltip/>
            <el-table-column property="ALARMNAME" :label="$t('label.ALARMNAME')" width="100" align="center" show-overflow-tooltip />
            <el-table-column property="ALARMSTATE" :label="$t('label.AlarmState')" width="100" align="center" show-overflow-tooltip />
            <el-table-column property="MACHINENAME" :label="$t('label.DeviceCoding')" width="200" align="center" show-overflow-tooltip />
            <el-table-column property="CURRENTALARMLEVEL" :label="$t('label.CURRENTALARMLEVEL')" width="70" align="center" show-overflow-tooltip />
            <el-table-column property="INITIALALARMLEVEL" :label="$t('label.INITIALALARMLEVEL')" width="70" align="center" show-overflow-tooltip />
            <el-table-column property="ALARMTYPE" :label="$t('label.ALARMTYPE')" width="90" align="center" show-overflow-tooltip />
            <el-table-column property="PARK" :label="$t('label.Park')" width="90" align="center" show-overflow-tooltip />
            <el-table-column property="INDUSTRY" :label="$t('label.NameOfIndustry')" width="80" align="center" show-overflow-tooltip />
            <el-table-column property="SUBPRODUCTLINE" :label="$t('label.ProductionLine')" width="100" align="center" show-overflow-tooltip />
            <el-table-column property="DEPARTMENT" :label="$t('label.WorkshopName')" width="120" align="center" show-overflow-tooltip />
            <el-table-column property="SECTION" :label="$t('label.SECTION')" width="auto" align="center" show-overflow-tooltip />
            <el-table-column property="ALIASNAME" :label="$t('label.ALIASNAME')" width="anto" align="center" show-overflow-tooltip />
            <el-table-column property="ID" :label="$t('label.ID')" width="150" align="center" show-overflow-tooltip />
            <el-table-column property="STARTTIME" :label="$t('label.STARTTIME')" width="150" align="center" show-overflow-tooltip />
            <template v-slot:empty>
              <svg-icon icon-class="noData" width="160px" height="160px" />
            </template>
          </el-table>
          <!-- <pagination v-if="total > 0" :total="total" v-model:pageNumTo="state.queryParams.pageNum"
            v-model:pageSizeTo="state.queryParams.pageSize" style="padding: 0"
             @size-change="handleSizeChangeOne"
            @current-change="handleCurrentChangeOne"
            /> -->
            <div class="pagination_cls">
        <el-pagination v-if="total > 0" @size-change="handleSizeChangeOne" @current-change="handleCurrentChangeOne" :current-page="state.queryParams.pageNum"
          small :page-sizes="[20, 50, 100]" :page-size="state.queryParams.pageSize" layout="->,total, sizes, prev, pager, next, jumper"
          :total="state.total">
        </el-pagination>
      </div>
        </el-tab-pane>
        <el-tab-pane :label="$t('label.Historical_Alarm')" name="second">
          <el-row justify="space-between" align="middle">
            <el-row :gutter="32" style="margin: 0">
              <el-col :span="11">
                <el-form-item :label="$t('label.StartTime')" prop="startTime" style="color: #fff">
                  <el-date-picker v-model="queryHistoryParams.params.startTime" type="datetime"
                    format="YYYY-MM-DD HH:mm:ss" date-format="YYYY-MM-DD" time-format="HH:mm:ss" style="width: 120px"
                    :disabled-date="disabledAfterToday" />
                </el-form-item>
              </el-col>
              <el-col :span="11">
                <el-form-item :label="$t('label.EndTime')" prop="endTime" style="color: #fff">
                  <el-date-picker v-model="queryHistoryParams.params.endTime" type="datetime"
                    format="YYYY-MM-DD HH:mm:ss" date-format="YYYY-MM-DD" time-format="HH:mm:ss" style="width: 150px"
                    :disabled-date="disabledAfterToday" />
                </el-form-item>
              </el-col>
            </el-row>
            <div class="page-search-btns" style="margin-right: 10px">
              <el-button @click="handleQuery" v-has-perm="['sys:user:search']" :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.Query') }}</el-button>
              <el-button @click="resetQuery" v-has-perm="['sys:user:reset']" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Reset') }}</el-button>
            </div>
          </el-row>
          <el-table ref="hisAlarmTable" :data="state.alarmMessagetHistoryList" :height="dialogHeight" border highlight-current-row>
            <el-table-column :label="$t('label.serialNo')" width="50">
              <template #default="scope">
                {{ scope.$index + 1 }}
              </template>
            </el-table-column>
            <el-table-column property="RULETYPE" :label="$t('label.RULETYPE')" width="120" align="center" show-overflow-tooltip/>
            <el-table-column property="ALARMNAME" :label="$t('label.ALARMNAME')" width="100" align="center" show-overflow-tooltip />
            <el-table-column property="ALARMSTATE" :label="$t('label.AlarmState')" width="100" align="center" show-overflow-tooltip />
            <el-table-column property="MACHINENAME" :label="$t('label.DeviceCoding')" width="200" align="center" show-overflow-tooltip />
            <el-table-column property="CURRENTALARMLEVEL" :label="$t('label.CURRENTALARMLEVEL')" width="70" align="center" show-overflow-tooltip />
            <el-table-column property="INITIALALARMLEVEL" :label="$t('label.INITIALALARMLEVEL')" width="70" align="center" show-overflow-tooltip />
            <el-table-column property="ALARMTYPE" :label="$t('label.ALARMTYPE')" width="90" align="center" show-overflow-tooltip />
            <el-table-column property="PARK" :label="$t('label.Park')" width="90" align="center" show-overflow-tooltip />
            <el-table-column property="INDUSTRY" :label="$t('label.NameOfIndustry')" width="80" align="center" show-overflow-tooltip />
            <el-table-column property="DEPARTMENT" :label="$t('label.WorkshopName')" width="120" align="center" show-overflow-tooltip />
            <el-table-column property="SUBPRODUCTLINE" :label="$t('label.ProductionLine')" width="100" align="center" show-overflow-tooltip />
            <el-table-column property="SECTION" :label="$t('label.SECTION')" width="auto" align="center" show-overflow-tooltip />
            <el-table-column property="ALIASNAME" :label="$t('label.ALIASNAME')" width="anto" align="center" show-overflow-tooltip />
            <el-table-column property="ID" :label="$t('label.ID')" width="150" align="center" show-overflow-tooltip />
            <el-table-column property="STARTTIME" :label="$t('label.STARTTIME')" width="150" align="center" show-overflow-tooltip />
            <el-table-column property="ENDTIME" :label="$t('label.ENDTIME')" width="150" align="center" show-overflow-tooltip />
            <template v-slot:empty>
              <svg-icon icon-class="noData" width="160px" height="160px" />
            </template>
          </el-table>
          <div class="pagination_cls">
        <el-pagination v-if="Historytotal > 0" @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="state.queryHistoryParams.pageNum"
          small :page-sizes="[20, 50, 100]" :page-size="state.queryHistoryParams.pageSize" layout="->,total, sizes, prev, pager, next, jumper"
          :total="state.Historytotal">
        </el-pagination>
      </div>
          <!-- <pagination v-if="Historytotal > 0" :total="Historytotal" v-model:pageNumTo="state.queryHistoryParams.pageNum"
            v-model:pageSizeTo="state.queryHistoryParams.pageSize" style="padding: 0"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange" /> -->
        </el-tab-pane>
        <!-- <el-tab-pane label="告警统计" name="third">
          <PieChart :chartData="chartData" />
        </el-tab-pane> -->
        <!-- <el-tab-pane label="Task" name="fourth">Task</el-tab-pane> -->
      </el-tabs>
    </el-dialog>
  </div>
</template>


<script setup lang="ts">
import { onMounted, ref, reactive, computed, watch, toRefs } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { getListByPage } from "@/api/machineAlarm.js";
import { isEmpty, isNotEmpty, formatDateV2, formatDateToTimestamp } from "@/utils/common";
import { queryParameter, getParameterList, createParameter, editParameter, deleteParameter } from "@/api/parameter.js";
// import PieChart from "./PieChart.vue";
let alarmWebSocket: any = null;
// 定义音频文件URL
import audioSrc from "@/assets/music/y1065.mp3";
import useStore from "@/store";
import { useI18n } from 'vue-i18n'
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确
import router from "@/router";
const { t } = useI18n()
const { app } = useStore();
const audio = ref(null);
// 使用ref来引用音频元素（虽然在这里我们实际上不会直接在模板中使用它们）
const audioElement = ref(null);
const realAlarmTable = ref(null);
const hisAlarmTable = ref(null);
const state = reactive({
  chartData: {
    data: [
      {
        value: 335,
        name: "直接访问",
        itemStyle: {
          color: "#005eff",
        },
      },
      { value: 310, name: "邮件营销" },
      { value: 234, name: "联盟广告" },
      { value: 135, name: "视频广告" },
      { value: 1548, name: "搜索引擎" },
    ],
  },
  activeName: "first",
  queryParams: {
    pageNum: 1,
    pageSize: 20,
  },
  queryHistoryParams: {
    params: {
      startTime: ref(""),
      endTime: ref(""),
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  Historytotal: 0,
  attr: {},
  showDialog: false,
  dialogVisible: false,
  alarmMessageList: [],
  alarmMessagetHistoryList: [],
  // alarmMask: false,
});
const { activeName, queryParams, queryHistoryParams, total, Historytotal, attr, showDialog, dialogVisible, alarmMessageList, alarmMessagetHistoryList, chartData } = toRefs(state);
// 是否显示消息数量
const hasAlarm = computed(() => state.alarmMessageList.length > 0);
// 超过99 只显示99
const messageCount = computed(() => (state.alarmMessageList.length > 99 ? 99 : state.alarmMessageList.length));

const dialogHeight = computed(() => document.body.clientHeight * 0.6);
const tableData = () => {
  return state.alarmMessageList.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};
const tableHistoryData = () => {
  return state.alarmMessagetHistoryList.filter((item: any, index: any) => index < state.queryHistoryParams.pageNum * state.queryHistoryParams.pageSize && index >= state.queryHistoryParams.pageSize * (state.queryHistoryParams.pageNum - 1));
};
onMounted(() => {
  getNewList();
  if (typeof WebSocket != "function") {
    ElMessage.warning("当前浏览器不支持WebSocket");
  } else {
    let socketApi = import.meta.env.VITE_APP_WEB_SOCKET + "/webSocket";
    alarmWebSocket = new WebSocket(socketApi);
    alarmWebSocket.onmessage = websocketonmessage;
  }
});
function dialogText(value: any) {
  return Object.keys(value).length > 0 ? value.UNITNAME + value.ALARMTEXT : "设备报警！！！！";
}
function disabledAfterToday(time: any) {
  return time.getTime() > Date.now();
}
function websocketonmessage(value: any) {
  //数据接收

  let jsonData = JSON.parse(value.data);
  // MES发过来的消息
  if (isNotEmpty(jsonData.Message)) {
    let socketMESMessage = Object.assign({}, jsonData.Message.Header, jsonData.Message.Body);
    // 这里只关注 alarm message
    if (socketMESMessage.MESSAGENAME == "AlarmReport") {
      state.attr = socketMESMessage;
      ElMessageBox.confirm(app.language === 'zh-cn' ? "确认播放声音么？" : "Are you sure you're playing sound?", t('label.Tips'), {
        confirmButtonText: t('label.save'),
        cancelButtonText: t('label.cancel'),
        type: "warning",
      })
        .then(() => {
          // 点击“确定”时解析 Promise 并返回 true
          // resolve(true);
          playAudio();
          setTimeout(() => {
            // playAudio();
            state.showDialog = false;
          }, 3000);
        })
        .catch(() => {
          playAudio();
          setTimeout(() => {
            // playAudio();
            // state.alarmMask = false;
            state.showDialog = false;
          }, 3000);
          // 点击“取消”时拒绝 Promise， 并返回 false
          // reject(false);
        });
      state.showDialog = true;
      // 2秒后关闭
    }
  }
}
function playAudio() {
  const audio = new Audio(audioSrc);s
  audio
    .play()
    .then(() => {
      console.log("Audio is playing");
    })
    .catch((err) => {
      console.error("Audio playback error:", err);
    });
}

function handleRowClicsk(row, column, event) {
      state.dialogVisible = false;
     router.push({ name: 'fabLayoutDashboards', query: { id: row.MACHINENAME } })


}

function getLastWeekStartAndEnd() {
  const now = new Date();
  const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + 1 - 7);
  const endOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + 7 - 1);

  const start = startOfWeek.toISOString().split("T")[0];
  const end = endOfWeek.toISOString().split("T")[0];

  return { start, end };
}
function handleClose() {
  state.dialogVisible = false;
  state.alarmMessageList = [];
  state.alarmMessagetHistoryList = [];
}

function onClickAlarm() {
  state.dialogVisible = true;
  getNewList();
}
function handleQuery() {
  state.alarmMessagetHistoryList = [];
  state.Historytotal = 0;
  getHistoryList();
}
function resetQuery() {
  state.queryHistoryParams.params = {};
  getHistoryList();
}

function getNewList() {
  let p = {
    queryName: "GetMachineRealTimeAlarm",
    versionCode: "V0001",
    currentPage:state.queryParams.pageNum,
    pageSize:state.queryParams.pageSize,
    bindMap: {},
  };

  // getParameterList(p).then((res) => {
    getListByPage(p).then((res) => {
    let dataList = res?.data.data || [];
    state.alarmMessageList = dataList;
    // state.total = dataList.length;
    state.total = res?.data.totalDataCount;
      if(realTimeTable.value){
        realTimeTable.value.setScrollTop(0);
      }
  });
}
function getHistoryList() {
  // const { start, end } = getLastWeekStartAndEnd();
  let p = {
    queryName: "GetMachineAlarmHistory",
    versionCode: "V0001",
    currentPage:state.queryHistoryParams.pageNum,
    pageSize:state.queryHistoryParams.pageSize,
    bindMap: {
      STARTTIME: state.queryHistoryParams.params.startTime ? formatDateV2(state.queryHistoryParams.params.startTime, "yyyyMMddhhmmss") : '',
      ENDTIME: state.queryHistoryParams.params.endTime ?   formatDateV2(state.queryHistoryParams.params.endTime, "yyyyMMddhhmmss"): '',
      MACHINENAME: "",
      UNITNAME: "",
    },
  };

  // getParameterList(p).then((res) => {
    getListByPage(p).then((res) => {
    let list = res.data.data || [];
    state.alarmMessagetHistoryList = list;
    state.Historytotal = res?.data.totalDataCount;
      if(hisAlarmTable.value){
        hisAlarmTable.value.setScrollTop(0);
      }
  });
}
 // 当页码改变时触发
function handleSizeChange(val: any) {
  console.log('-----------------90911')
state.queryHistoryParams.pageSize = val
getHistoryList()

}
// 当页面大小改变时触发
function handleCurrentChange(val: any) {
  console.log('-----------------90911')
state.queryHistoryParams.pageNum= val
getHistoryList()

}
 // 当页码改变时触发
function handleSizeChangeOne(val: any) {
  console.log('-----------------90911')
state.queryParams.pageSize = val
getNewList()

}
// 当页面大小改变时触发
function handleCurrentChangeOne(val: any) {
  console.log('-----------------90911')
state.queryParams.pageNum= val
getNewList()

}

function doNothing() { }
function handleClick(tab: TabsPaneContext, event: Event) {
  state.activeName = tab.props.name;
  if (state.activeName === "second") {
    // console.log("调历史接口");
    getHistoryList();
    state.alarmMessageList = [];
    state.total = 0;
  } else {
    // console.log("调实时接口");
    getNewList();
    state.alarmMessagetHistoryList = [];
    state.Historytotal = 0;
  }
}
</script>

<style lang="scss" >
.div_dialog3 .el-dialog__body {
  max-height: 690px;
  height: 98% !important;
  cursor: default;
}
.dialog-btn-cancel{
  background-image: linear-gradient(180deg, #FFFFFF 0%, #E0E6F2 100%);
  border: 1px solid #D0D4DF;
  box-shadow: inset 0 -2px 0 0 #D0D4DF;
  border-radius: 4px;
  color: var(--btnCancel-color) !important;
}
.dialog-btn-query {
  background-image: linear-gradient(180deg, #3399FF 0%, #0067CC 100%);
  box-shadow: inset 0 -2px 0 0 #00488F;
  border-radius: 4px;

}
.tabsClass {
  .el-tabs__item {
    width: 110px;
    height: 31px;
    margin: 0 5px 0 0;
    padding: 0 5px 0 5px;
    cursor: default;
    background-image: linear-gradient(180deg, #FFFFFF 0%, #E0E6F2 100%);
    font-size: 12px !important;
    border: 1px solid #D0D4DF;
    box-shadow: inset 0 -2px 0 0 #D0D4DF;
    border-radius: 0 4px 4px 0;
  }

  .el-tabs__item.is-active {
    background-image: linear-gradient(180deg, #3399FF 0%, #0067CC 100%);
    box-shadow: inset 0 -2px 0 0 #00488F;
    // background-color: #4b5163;
    color: var(--storage-color);
    // border-bottom: 1px solid;
  }

  .el-tabs__item:hover {
    color: var(--tabs-hover-color);

    cursor: pointer;
  }

  .el-tabs__nav-wrap::after {
    position: static !important;
  }

  .el-tabs__active-bar {
    background-color: transparent !important;
  }

}

.tabsClass2 {
  .el-tabs__item {
    font-size: 12px;
    /* 修改标签项的字号 */
    font-weight: bold;
    /* 修改标签项的字体粗细 */
    color: white;
    background-color: var(--tabs-bg-color);
    width: 110px;
    height: 31px;
    margin: 0 5px 0 0;
    text-align: center;
    padding: 0 5px 0 5px;
    cursor: default;
  }

  .el-tabs__item.is-active {
    background-color: #4b5163;
    color: #01b5a7;
    border-bottom: 1px solid;
  }

  .el-tabs__item:hover {
    color: var(--tabs-hover-color);

    cursor: pointer;
  }

  .el-tabs__nav-wrap::after {
    position: static !important;
  }

  .el-tabs__active-bar {
    background-color: transparent !important;
  }
}

.navi-alarm {
  display: flex;
  padding-right: 5px;
  cursor: pointer;
  position: relative;

  .el-dialog {
    --el-dialog-bg-color: #000000;
    border: 1px solid rgba(38, 36, 57, 1);

    .el-dialog__title {
      color: #fff;
      font-size: 16px;
    }
  }

  .dialog_title_text_cls {
    background-image: url("../../../assets/images/dialogErro.png");
    background-size: cover;
    /* 或者可以使用contain来保持图片的比例 */
    background-position: center;
    background-repeat: no-repeat;
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    left: 10%;
    top: 9%;
    width: 1500px;
    height: 150px;
    // background-color: #9e1521;
    color: #ccc;
    font-size: 20px;
    font-weight: bold;
    // text-align: center;
    cursor: auto;
  }
}

.alarm-svg-icon {
  vertical-align: -0.15em;
  overflow: hidden;
  fill: currentColor;
}

.second_left {
  width: 100%;
  flex: 1;
  // display: flex;
  justify-content: flex-start;
  flex-wrap: nowrap;
}

.second_right {
  width: 100%;
  flex: 1;
  justify-content: flex-end;
  flex-wrap: nowrap;
}

.el-date-table td.disabled .el-date-table-cell {
  background-color: var(--date-disabled-bg);
  color: var(--date-disabled-color);
}
.pagination_cls {
  margin-top: 25px;
}

.pagination_cls .el-select__placeholder {
  color: #fff;
}

:deep(.el-pagination--small .el-pager li) {
  margin: 4px !important;
}

:deep(.el-pagination .el-pager .number.is-active) {
  color: #fff;
}
</style>
