<template>
  <div class="logQuery_vehicleHistory">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons" />
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app" :operateWidth="operateWidth"/>
      <!-- <CustomTable :tableData="state.vehicleHistoryList" :column="column" :loading="loading" :total="total" :colorType="colorType"
        :queryParams="queryParams" :operationButtons="operationButtons" :tableMaxHeight="tableMaxHeight"
        :getStatusText="getStatusText" :getClorFun="getClorFun" :fieldHandlers="fieldHandlers" /> -->
        <el-table ref="customTable" border v-loading="loading" stripe :data="state.vehicleHistoryList"
       :style="{ width: '100%', height: tableMaxHeight + 'px' }">
        <el-table-column :label="$t('label.serialNo')" type="index" width="50" />
        <template v-for="(col, index) in column" :key="index">
          <el-table-column v-if="!col.hide" :label="getheadTextFun(col.header)" show-overflow-tooltip>
            <template #default="scope">
              <span>{{ scope.row[col.field] }}</span>
            </template>
          </el-table-column>
        </template>
        <template v-slot:empty>
          <svg-icon icon-class="noData" width="160px" height="160px" />
        </template> 
      </el-table>
        <div class="pagination_cls">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="state.queryParams.pageNum"
          small :page-sizes="[20, 50, 100]" :page-size="state.queryParams.pageSize" layout="->,total, sizes, prev, pager, next, jumper"
          :total="state.total">
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "vehicleHistory",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryCommon, getCommonList } from "@/api/machineAlarm.js";
import { getListByPage } from "@/api/machineAlarm.js";
import { formatDateV2, isEmpty, isNotEmpty } from "@/utils/common";
import Searchbar from "../../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../../components/form/formItem/CustomTable.vue";
import { ElMessage } from "element-plus";
import { formatDate } from "@/utils";
import { getTableMaxHeight } from "@/utils/common";
import useStore from "@/store";
import { useI18n } from 'vue-i18n'
const { app } = useStore();
const { t } = useI18n()
const topArea = ref(null);
const customTable = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const formItemList = [
  {
    label: "CarID",
    param: "vehicleName",
    type: "select",
    data: [],
    span: 3
  },
  {
    label: "status",
    param: "state",
    type: "input",
    span: 3
  },
  {
    label: "rackID",
    param: "carrierId",
    type: "select",
    data: [],
    span: 3
  },
  {
    label: "StartTime",
    param: "startTime",
    type: "date",
    span: 3
  },
  {
    label: "EndTime",
    param: "endTime",
    type: "date",
    span: 3
  },
];
const state = reactive({
  operateWidth: '98%',
  fieldHandlers: ['STATE', 'SUBSTATE', 'PROCESSINGSTATE'],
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
  searchbarButtons: [
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:vehicleHistory:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:vehicleHistory:reset"],
      // iconClass: "el-icon-success",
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
  rsa: "",
  queryParams: {
    params: {
      machineName: "" as any,
      carrierId: "" as any,
      vehicleName: "" as any,
      state: "" as any,
      startTime: ref(""),
      endTime: ref(""),
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  machineIdList: [] as any,
  unitIdList: [] as any,
  carrierIdList: [] as any,
  vehicleHistoryList: [] as any,
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
});
const { queryParams, total, loading, machineIdList, carrierIdList, searchbarButtons, vehicleHistoryList, column, selectItem, unitIdList, currentTime, buttons, colorType, operationButtons, fieldHandlers, operateWidth } = toRefs(state);

const tableData = () => {
  return vehicleHistoryList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getMachineIdList();
  getCarrierIdList();
  getUnitIdList();

  state.column = [
    { header: "CarID", field: "VEHICLENAME", hide: false },
    { header: "time", field: "TIMEKEY", hide: false },
    { header: "MessageName", field: "MESSAGENAME", hide: false },
    { header: "NetworkingStatus", field: "STATE", hide: false },
    { header: "CarryingState", field: "SUBSTATE", hide: false },
    { header: "RunningState", field: "PROCESSINGSTATE", hide: false },
    { header: "TransportTask", field: "TRANSPORTJOBID", hide: false },
    { header: "rackID", field: "CARRIERNAME", hide: false },
  ];
  handleQuery();
});
function getheadTextFun(data) {
  return t(`label.${data}`) || data;
}
 // 当页码改变时触发
 function handleSizeChange(val: any) {

state.queryParams.pageSize = val
handleQuery()
// console.log(val,'----11----')
}
// 当页面大小改变时触发
function handleCurrentChange(val: any) {
state.queryParams.pageNum = val
handleQuery()
// console.log(val,'----1--')
}
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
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
function getUnitIdList() {
  let p = {
    queryName: "GetUnitList",
    versionCode: "V0001",
    bindMap: {
      UNITKIND: 'VEHICLE'
    }
  };
  queryCommon(p).then((res) => {
    formItemList[0].data = res.data.map((item: any) => {
      return { label: item.UNITNAME, value: item.UNITNAME };
    });
    state.unitIdList = formItemList[0].data;
  });
}

function getMachineIdList() {
  let p = {
    queryName: "GetMachineNameList",
    versionCode: "V0001",
    bindMap: {},
  };
  queryCommon(p).then((res) => {
    state.machineIdList = res.data.map((item: any) => {
      return { label: item.MACHINENAME, value: item.MACHINENAME };
    });
  });
}

function handleQuery() {
  let p = {
    queryName: "GetVehicleHistoryList",
    versionCode: "V0001",
    currentPage:state.queryParams.pageNum,
    pageSize:state.queryParams.pageSize,
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,
      STARTTIME: isEmpty(queryParams.value.params.startTime) ? "" : formatDateV2(queryParams.value.params.startTime, "yyyyMMddhhmmss"),
      ENDTIME: isEmpty(queryParams.value.params.endTime) ? "" : formatDateV2(queryParams.value.params.endTime, "yyyyMMddhhmmss"),
      CARRIERNAME: isEmpty(queryParams.value.params.carrierId) ? "" : queryParams.value.params.carrierId,
      VEHICLENAME: isEmpty(queryParams.value.params.vehicleName) ? "" : queryParams.value.params.vehicleName,
      STATE: isEmpty(queryParams.value.params.state) ? "" : queryParams.value.params.state,
    },
  };

  // getCommonList(p).then((res) => {
    getListByPage(p).then((res) => {
    let list = res.data.data == null ? [] : res.data.data;
    state.vehicleHistoryList = list;
    state.total = res.data.totalDataCount;
    showCurrentTime();
    if(customTable.value){
        customTable.value.setScrollTop(0);
      }
  });
}

const getStatusText = (data: string | undefined | null): string => {
  const statusTexts = {
    'zh-cn': {
      Online: "在线",
      Offline: "离线",
      DOWN: "停机",
      RUN: "运行",
      IDLE: "空闲",
      Charge: '充电',
      ASSIGNED: "已预约",
      NOTASSIGNED: "未预约",
      ASSIGNED_ENROUTE: "搬送中",
    },
    default: {
      Online: "Online",
      Offline: "Offline",
      DOWN: "DOWN",
      RUN: "RUN",
      IDLE: "IDLE",
      Charge: 'Charge',
      ASSIGNED: "ASSIGNED",
      NOTASSIGNED: "NOTASSIGNED",
      ASSIGNED_ENROUTE: "ASSIGNED_ENROUTE",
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


const getClorFun = (data: any) => {
  let colorStatus = {
    Online: "vehicleHistory vehicleinfoactive-row",
    Offline: "vehicleHistory vehicleinactive2-row",
    DOWN: "vehicleHistory vehicleinactive3-row",
    RUN: "vehicleHistory vehicleinfoactive-row",
    IDLE: "vehicleHistory vehicleinactive-row",
    NOTASSIGNED: "vehicleHistory vehicleinactive2-row",
    ASSIGNED: "vehicleHistory vehicleinactive5-row",
    ASSIGNED_ENROUTE: "vehicleHistory vehicleinfoactive-row",
    Charge: "vehicleHistory vehicleinfoactive2-row"
  };

  return colorStatus[data] || data;
};

function resetQuery() {
  queryFormRef.value.resetFields();
  state.queryParams.params = {};
  handleQuery();
}
function SearchBtn(data) {
  queryParams.value.params.machineName = data.value.machineName || '';
  queryParams.value.params.state = data.value.state || '';
  queryParams.value.params.startTime = data.value.startTime || '';
  queryParams.value.params.endTime = data.value.endTime || '';
  queryParams.value.params.carrierId = data.value.carrierId || '';
  queryParams.value.params.vehicleName = data.value.vehicleName || '';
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

.logQuery_vehicleHistory {
  margin-top: 5px;
}

.vehicleHistory {
  position: absolute;
  left: 6px;
  top: 19px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.vehicleinactive-row {
  background-color: #f5dd1e;
}

.vehicleinactive2-row {
  background-color: #ababab;
}

.vehicleinactive3-row {
  background-color: #b51717;
}

.vehicleinactive4-row {
  background-color: #ef6820;
}

.vehicleinactive5-row {
  background-color: #9373ee;
}

.vehicleinfoactive-row {
  background-color: #3e971d;
}

.vehicleinfoactive2-row {
  background-color: #68a039
}
.pagination_cls {
  margin-top: 10px;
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
</style>
