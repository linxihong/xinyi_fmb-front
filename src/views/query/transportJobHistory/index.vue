<template>
  <div class="logQuery_transportJobHistory">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons" />
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :app="app" :operateWidth="operateWidth" />
      <!-- 如点表格弹框 @handleRowClick="handleRowClick"  如勾选表格 :selection="selection"  @handleSelectionChange="handleSelectionChange"-->
      <!-- <CustomTable :tableData="tableData()" :column="column" :loading="loading" :total="total" :colorType="colorType"
        :queryParams="queryParams" :operationButtons="operationButtons" :tableMaxHeight="tableMaxHeight"
        :getStatusText="getStatusText" :getClorFun="getClorFun" :fieldHandlers="fieldHandlers" /> -->
      <el-table  ref="customTable" border v-loading="loading" stripe :data="vehicleHistoryList" highlight-current-row row-key="id"
        @row-click="handleRowClick" :style="{ width: '100%', height: tableMaxHeight + 'px' }">
        <el-table-column :label="$t('label.serialNo')" type="index" width="50" />
        <template v-for="(col, index) in column" :key="index">
          <el-table-column v-if="!col.hide" :label="getheadTextFun(col.header)" show-overflow-tooltip>
            <template #default="scope">
              <span v-if="col.field === 'STATE'">
                <span><i :class="getClorFun(scope.row[col.field],1)"></i>&nbsp;&nbsp;&nbsp;</span>
                <span>{{ getStatusText(scope.row[col.field]) }}</span>
              </span>
              <span v-else>{{ getStatusTextFun(scope.row[col.field]) }}</span>
            </template>
          </el-table-column>
        </template>

        <template v-slot:empty>
          <svg-icon icon-class="noData" width="160px" height="160px" />
        </template>
      </el-table>
      <div class="pagination_cls">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          small :page-sizes="[20, 50, 100]" :page-size="pageSize" layout="->,total, sizes, prev, pager, next, jumper"
          :total="currentTotal">
        </el-pagination>
      </div>
    </div>
    <div class="drawerCls">
      <el-drawer v-model="drawer2" :direction="direction" :before-close="handleClose" :show-close="false"
        :style="{ width: '100%', height: tableHeight + 'px' }" :size="drawerWidth" :destroy-on-close="true">
        <template #header>
          <h4>{{ $t('label.TaskDetails') }}</h4>
        </template>
        <template #default>
          <el-table :data="tableDataSubsetList" style="width: 100%" >
            <el-table-column v-for="(x, n) in uniqueColumnKeys(tableDataSubsetList)" :key="n" :prop="x" header-align="center" align="center"
              show-overflow-tooltip :label="getheadSubsetTextFun(x)" width="anto">
              <template #default="scope">
                <span v-if="x === 'STATE'">
                  <span><i :class="getClorFun(scope.row[x],2)"></i>&nbsp;&nbsp;&nbsp;</span>
                  <span>{{ getStatusText(scope.row[x]) }}</span>

                </span>
                <span v-else> {{ getStatusTextspecialFun(scope.row[x]) }}</span>
              </template>
            </el-table-column>
          </el-table>
        </template>
      </el-drawer>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "transportJobHistory",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryCommon, getCommonList, getListByPage } from "@/api/machineAlarm.js";
import { formatDateV2, isEmpty, isNotEmpty } from "@/utils/common";
import { ElMessage } from "element-plus";
import { formatDate } from "@/utils";
import { useI18n } from 'vue-i18n'
import { getTableMaxHeight } from "@/utils/common";
import Searchbar from "../../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../../components/form/formItem/PageTableOperate.vue";
// import CustomTable from "../../components/form/formItem/CustomTable.vue";
import useStore from "@/store";
const topArea = ref(null);
const customTable = ref(null);
const { app } = useStore();
const { t } = useI18n()
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const formItemList = [
  {
    label: "DepartureEquipment",
    param: "sourceMachineName",
    type: "select",
    data: [],
    span: 4,
  },
  {
    label: "DestinationDevice",
    param: "destMachineName",
    type: "select",
    data: [],
    span: 4,
  },
  {
    label: "rackID",
    param: "carrierId",
    type: "select",
    data: [],
    span: 3,
  },
  {
    label: "StartTime",
    param: "startTime",
    type: "date",
    data: [],
    span: 3,
  },
  {
    label: "EndTime",
    param: "endTime",
    type: "date",
    data: [],
    span: 3,
  },
  {
    label: "TaskId",
    param: "jobID",
    type: "input",
    span: 3,
  },
];
const state = reactive({
  drawer2: false,
  direction: "btt",
  currentPage: 1,
  pageSize: 20,
  currentTotal: 0,
  operateWidth: '98%',
  fieldHandlers: ['STATE'],
  colorType: true,
  // 搜索框下方 创建按钮那一行 --搜索栏按钮配置数组
  buttons: [
    // {
    //   type: "add",
    //   buttonType: "",
    //   text: "注册",
    //   // iconClass: "el-icon-success",
    //   onClick: handleAdd,
    // },
    {
      type: "settings",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [
    // {
    //   text: "编辑",
    //   handler: handleUpdate,
    //   perms: ["sys:user:update"],
    // },
    // {
    //   text: "删除",
    //   handler: handleDelete,
    //   perms: ["sys:user:delete"],
    // },
  ],
  searchbarButtons: [
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:transportJobHistory:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:transportJobHistory:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  rsa: "",
  queryParams: {
    params: {
      sourceMachineName: "" as any,
      destMachineName: "" as any,
      carrierId: "" as any,
      jobID: "" as any,
      startTime: ref(""),
      endTime: ref(""),
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  originMachineIdList: [] as any,
  destinationMachineIdList: [] as any,
  //unitIdList: [] as any,
  carrierIdList: [] as any,
  vehicleHistoryList: [] as any,
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
  drawerWidth: "-10%",
  tableDataSubsetList: [],
  // 动态计算表格高度
  tableHeight: 0,
  rowHeight: 150,

});
const { queryParams, total, tableDataSubsetList, drawer2, drawerWidth, loading, tableHeight, rowHeight, direction, originMachineIdList, destinationMachineIdList, carrierIdList, vehicleHistoryList, column, selectItem, currentTime, buttons, colorType, operationButtons, fieldHandlers, operateWidth, searchbarButtons, pageSize, currentPage, currentTotal } = toRefs(state);

// const tableData = () => {
//   return vehicleHistoryList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
// };

onMounted(() => {
  // 设置初始查询参数中的 startTime 和 endTime
  state.queryParams.params.startTime = getDefaultStartTime();
  state.queryParams.params.endTime = new Date(); // 当前时间作为结束时间
  formItemList[3].value =  getDefaultStartTime();

  getMachineIdList();
  getCarrierIdList();
  state.column = [
    { header: "TaskId", field: "TRANSPORTJOBID", hide: false },
    { header: "rackID", field: "CARRIERNAME", hide: false },
    { header: "DepartureEquipment", field: "SOURCEMACHINENAME", hide: false },
    { header: "NameOfDepartureEquipment", field: "SOURCEMACHINENAME_DESC", hide: false },
    { header: "DepartureEquipmentUnit", field: "SOURCEUNITNAME", hide: false },
    { header: "DestinationDevice", field: "DESTMACHINENAME", hide: false },
    { header: "DestinationDeviceName", field: "DESTMACHINENAME_DESC", hide: false },
    { header: "DestinationDeviceUnit", field: "DESTUNITNAME", hide: false },
    { header: "HandlingCondition", field: "STATE", hide: false },
    { header: "EmptyAndFullState", field: "PRODUCTEMPTY", hide: false },
    { header: "TaskType", field: "JOBTYPE", hide: false },
    { header: "time", field: "EVENTTIME", hide: false },
  ];
  handleQuery();
});

// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
function getheadTextFun(data) {
  return t(`label.${data}`) || data;
}
function getheadSubsetTextFun(data) {
  let obj = {
    'TRANSPORTJOBID': 'TaskId',
    'CARRIERNAME': 'rackID',
    'SOURCEMACHINENAME': 'DepartureEquipment',
    'SOURCEMACHINENAME_DESC': 'NameOfDepartureEquipment',
    'SOURCEUNITNAME': 'DepartureEquipmentUnit',
    'DESTMACHINENAME': 'DestinationDevice',
    'DESTMACHINENAME_DESC': 'DestinationDeviceName',
    'DESTUNITNAME': 'DestinationDeviceUnit',
    'STATE': 'HandlingCondition',
    'PRODUCTEMPTY': 'EmptyAndFullState',
    'JOBTYPE': 'TaskType',
    'EVENTTIME': 'time',
  }
  return t(`label.${obj[data]}`) || data;
}

function uniqueColumnKeys(data) {
  // 使用 Set 来自动去除重复项
  const allKeys = data.reduce((keysSet, obj) => {
    return new Set([...keysSet, ...Object.keys(obj)]);
  }, new Set());
  // 将 Set 转换回数组
  // 将 Set 转换回数组，并删除第一个元素
  const keysArray = Array.from(allKeys);

  // const keysArrayWithoutFirst = keysArray.slice(1); // 使用 slice 方法删除第一个元素
  let keysArrayWithoutSpecificKeys = keysArray.filter(key => key !== 'REASON' && key !== 'TIMEKEY' && key !== 'ROWNO' && key !== 'PRODUCTQUANTITY');
  let keyList = [
    "TRANSPORTJOBID",  // TaskId
    "CARRIERNAME",     // rackID
    "SOURCEMACHINENAME", // DepartureEquipment
    "SOURCEMACHINENAME_DESC", // NameOfDepartureEquipment
    "SOURCEUNITNAME",  // DepartureEquipmentUnit
    "DESTMACHINENAME", // DestinationDevice
    "DESTMACHINENAME_DESC", // DestinationDeviceName
    "DESTUNITNAME",    // DestinationDeviceUnit
    "STATE",           // HandlingCondition
    "PRODUCTEMPTY",    // EmptyAndFullState
    "JOBTYPE",         // TaskType
    "EVENTTIME"        // time
  ]
  keysArrayWithoutSpecificKeys = keyList
  return keysArrayWithoutSpecificKeys;
}

function getCarrierIdList() {
  let p = {
    queryName: "GetCarrierIdList",
    versionCode: "V0001",
    bindMap: {},
  };

  queryCommon(p).then((res) => {
    formItemList[2].data = res.data.map((item: any) => {
      return { label: item.ID, value: item.ID };
    });
    state.carrierIdList = formItemList[2].data;
  });
}
function calculateTableHeight() {
  // 简单的计算：行数 * 每行高度（可能还需要加上一些额外的内边距或滚动条空间）
  state.tableHeight = state.tableDataSubsetList.length * state.rowHeight;
  // 如果需要，可以在这里加上一些额外的像素来调整内边距或滚动条
  // 例如：this.tableHeight += 20; // 加上20px的额外空间
}
function getMachineIdList() {
  let p = {
    queryName: "GetCanTransMachineList",
    versionCode: "V0001",
    bindMap: {},
  };
  queryCommon(p).then((res) => {
    const mappedItems = mapMachineItems(res.data as MachineItem[]);
    formItemList[0].data = mappedItems;
    formItemList[1].data = mappedItems.slice(); // 如果需要深拷贝
    state.originMachineIdList = formItemList[0].data;
    state.destinationMachineIdList = formItemList[1].data;
    // state.machineIdList = res.data.map((item: any) => {
    //   return { label: item.MACHINENAME, value: item.MACHINENAME };
    // });
  });
}
function handleSizeChange(val) {
  state.pageSize = val;
  handleQuery()
}
function handleRowClick(row, column, event) {
  if (row.TRANSPORTJOBID) {
    let p = {
      queryName: "GetTransportJobHistoryList",
      versionCode: "V0001",
      currentPage: 1,
      pageSize: 10,
      bindMap: {
        SOURCEMACHINENAME: '',
        DESTMACHINENAME: '',
        STARTTIME: '',
        ENDTIME: '',
        CARRIERNAME: '',
        TRANSPORTJOBID: row.TRANSPORTJOBID,
      },
    };
    getListByPage(p).then((res) => {
      if (res.code === '0') {
        let list = res?.data?.data || [];
        state.tableDataSubsetList = list
        state.drawer2 = true;
        calculateTableHeight();
      }
    });
  }
  return;
}
function handleClose() {
  state.drawer2 = false;
}
function handleCurrentChange(val) {
  state.currentPage = val;
  handleQuery()
}
// 封装映射函数
function mapMachineItems(items: MachineItem[]): Array<{ label: string; value: string }> {
  return items.map((item) => ({
    label: item.MACHINENAME,
    value: item.MACHINENAME,
  }));
}
const getClorFun = (data: any,num) => {
  let colorStatus = {
    Completed: num === 1?  "transportJobHistoryinactive transportJobinfoactive-row" : 'transportJobHistoryinactives transportJobinfoactive-row',
    Queuing:  num === 1?  "transportJobHistoryinactive transportJobinactive-row" : 'transportJobHistoryinactives transportJobinactive-row',
    Waiting:  num === 1?  "transportJobHistoryinactive transportJobinactive2-row" : 'transportJobHistoryinactives transportJobinactive2-row',
    Deposited:  num === 1? "transportJobHistoryinactive transportJobstatative-row" : 'transportJobHistoryinactives transportJobstatative-row',
    Moving:  num === 1? "transportJobHistoryinactive transportJobstatatives-row" : 'transportJobHistoryinactives transportJobstatatives-row',
    Started:  num === 1?  "transportJobHistoryinactive transportJobStarted-row" : 'transportJobHistoryinactives transportJobStarted-row',
    Terminated:  num === 1? 'transportJobHistoryinactive transportJobstatTerminated-row' : 'transportJobHistoryinactives transportJobstatTerminated-row',
    Canceling:  num === 1? 'transportJobHistoryinactive transportJobCanceling-row' : 'transportJobHistoryinactives transportJobCanceling-row'
  };

  return colorStatus[data] || "";
};
const getStatusText = (data: string | undefined | null): string => {
  const statusTexts = {
    'zh-cn': {
      Queuing: "排队中",
      Waiting: "等待中",
      Started: "开始搬送",
      Moving: "搬送中",
      Deposited: "已卸载",
      Completed: "已完成",
      Terminated: '终止',
      Canceling: '取消'
    },
    default: {
      Queuing: "Bequeuing",
      Waiting: "Waiting",
      Started: "Started",
      Moving: "Moving",
      Deposited: "Deposited",
      Completed: "Completed",
      Terminated: 'Terminated',
      Canceling: 'Canceling'
    },
  };
  // 确保 data 是一个有效的字符串
  if (typeof data !== 'string') {
    return ''; // 或者返回 data 的原始值，根据需要调整
  }

  // 获取当前语言对应的文本对象
  const texts = statusTexts[app.language] || statusTexts.default;

  // 返回对应的文本或原始数据（如果找不到）
  return texts[data] || data;
};
function handleQuery() {
  let p = {
    queryName: "GetTransportJobGroupByHistory",
    versionCode: "V0001",
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    bindMap: {
      SOURCEMACHINENAME: isEmpty(queryParams.value.params.sourceMachineName) ? "" : queryParams.value.params.sourceMachineName,
      DESTMACHINENAME: isEmpty(queryParams.value.params.destMachineName) ? "" : queryParams.value.params.destMachineName,
      STARTTIME: isEmpty(queryParams.value.params.startTime) ? "" : formatDateV2(queryParams.value.params.startTime, "yyyyMMddhhmmss"),
      ENDTIME: isEmpty(queryParams.value.params.endTime) ? "" : formatDateV2(queryParams.value.params.endTime, "yyyyMMddhhmmss"),
      CARRIERNAME: isEmpty(queryParams.value.params.carrierId) ? "" : queryParams.value.params.carrierId,
      TRANSPORTJOBID: isEmpty(queryParams.value.params.jobID) ? "" : queryParams.value.params.jobID,
    },
  };
  getListByPage(p).then((res) => {
    if (res.code === '0') {
      let list = res?.data?.data || [];
      let resData = res?.data || {}
      state.vehicleHistoryList = list;
      state.currentTotal = resData.totalDataCount || 0;
      if(customTable.value){
        customTable.value.setScrollTop(0);
      }
    }
  });
}
function SearchBtn(data: any) {
  queryParams.value.params.sourceMachineName = data.value.sourceMachineName;
  queryParams.value.params.destMachineName = data.value.destMachineName;
  queryParams.value.params.endTime = data.value.endTime;
  queryParams.value.params.startTime = data.value.startTime;
  queryParams.value.params.carrierId = data.value.carrierId;
  queryParams.value.params.jobID = data.value.jobID;
  handleQuery();
}
const getStatusTextFun = (data: any) => {
  let textType = {
    Manual: "手动",
    Auto: "自动",
    Y: '空',
    N: '满',
  };
  return textType[data] || data;
};
const getStatusTextspecialFun = (data: any) => {
  let textType = {
    Manual: "手动",
    Auto: "自动",
    Y: '空',
    N: '满',
    Queuing: "排队中",
    Waiting: "等待中",
    Started: "开始搬送",
    Moving: "搬送中",
    Deposited: "已卸载",
    Completed: "已完成",
    Terminated: '终止',
    Canceling: '取消'
  };
  return textType[data] || data;
};

function getDefaultStartTime() {
  const now = new Date();
  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 7);
  return sevenDaysAgo;
}

function resetQuery() {
  queryFormRef.value.resetFields();
  state.queryParams.params = {};
  handleQuery();
}

function showCurrentTime() {
  let date = new Date();
  state.currentTime = date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate() + " " + date.getHours() + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
}
</script>

<style lang="scss" scoped>
.logQuery .logQuery {
  color: #fff !important;
}

.logQuery_transportJobHistory {
  margin-top: 5px;
}

.pagination_cls {
  margin-top: 18px;
}

.pagination_cls .el-select__placeholder {
  color: #fff;
}

:deep(.el-pagination--small .el-pager li) {
  margin: 4px;
}

:deep(.el-pagination .el-pager .number.is-active) {
  color: #fff;
}

.drawerCls :deep(.el-overlay .el-drawer) {
  max-height: 300px;
  height: 270px;
}

.drawerCls :deep(.el-overlay .el-drawer .el-drawer__header) {
  height: 36px;
}


.transportJobHistoryinactive {
  position: absolute;
  left: 6px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.transportJobHistoryinactives {
  position: absolute;
  // left: 6px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.transportJobinactive-row {
  background-color: #e57a00;
}

.transportJobinactive2-row {
  background-color: #ababab;
}

.transportJobinfoactive-row {
  background-color: #3e971d;
}

.transportJobstatative-row {
  background-color: #b51717;
}

.transportJobstatTerminated-row {
  background-color: #fb4a3e;
}

.transportJobStarted-row {
  background-color: #69a25a;
}

.transportJobstatatives-row {
  background-color: #ffe690;
}

.transportJobCanceling-row {
  background-color: #8f4d84;
}
</style>
