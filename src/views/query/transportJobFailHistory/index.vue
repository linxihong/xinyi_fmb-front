<template>
  <div class="logQuery_transportJobFailHistory">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons" />
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :app="app" :operateWidth="operateWidth" />
      <!-- 如点表格弹框 @handleRowClick="handleRowClick"  如勾选表格 :selection="selection"  @handleSelectionChange="handleSelectionChange"-->
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total"
        :queryParams="queryParams" :operationButtons="operationButtons" :tableMaxHeight="tableMaxHeight"
        :fieldHandlers="fieldHandlers" />
     
      <!-- <pagination v-if="total > 0" :total="total" v-model:pageNumTo="queryParams.pageNum" v-model:pageSizeTo="queryParams.pageSize" /> -->
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "transportJobFailHistory",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryCommon, getCommonList } from "@/api/machineAlarm.js";
import { formatDateV2, isEmpty, isNotEmpty } from "@/utils/common";
import { ElMessage } from "element-plus";
import { formatDate } from "@/utils";
import useStore from "@/store";
import { getTableMaxHeight } from "@/utils/common";
import Searchbar from "../../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../../components/form/formItem/CustomTable.vue";
const topArea = ref(null);
const { app } = useStore();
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
  {
    label: "reason",
    param: "reason",
    type: "input",
    span: 3,
  },
];
const state = reactive({
  // currentPage: 1,
  // pageSize: 30,
  // currentTotal: 0,
  operateWidth: '98%',
  fieldHandlers: [],
  colorType: true,
  // 搜索框下方 创建按钮那一行 --搜索栏按钮配置数组
  buttons: [
    {
      type: "settings",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [],
  searchbarButtons: [
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:transportJobFailHistory:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:transportJobFailHistory:reset"],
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
      reason: "" as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  machineIdList: [] as any,
  //unitIdList: [] as any,
  carrierIdList: [] as any,
  originMachineIdList: [] as any,
  destinationMachineIdList: [] as any,
  vehicleHistoryList: [] as any,
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
});
const { queryParams, total, loading, machineIdList, originMachineIdList, currentTotal, searchbarButtons, destinationMachineIdList, vehicleHistoryList, column, selectItem, currentTime, buttons, operationButtons, fieldHandlers, operateWidth} = toRefs(state);
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);

const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return vehicleHistoryList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getMachineIdList();
  getCarrierIdList();

  state.column = [
    { header: "TaskId", field: "TRANSPORTJOBID", hide: false },
    { header: "time", field: "RECORDTIME", hide: false },
    { header: "rackID", field: "CARRIERNAME", hide: false },
    { header: "DepartureEquipment", field: "SOURCEMACHINENAME", hide: false },
    { header: "DepartureEquipmentUnit", field: "SOURCEUNITNAME", hide: false },
    { header: "DestinationDevice", field: "DESTMACHINENAME", hide: false },
    { header: "DestinationDeviceUnit", field: "DESTUNITNAME", hide: false },
    { header: "reason", field: "REASON", hide: false },
    { header: "remark", field: "DESCRIPTION", hide: false },
  ];
  handleQuery();
});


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

function getMachineIdList() {
  let p = {
    queryName: "GetCanTransMachineList",
    versionCode: "V0001",
    bindMap: {},
  };
  queryCommon(p).then((res) => {
    const mappedItems = mapMachineItems(res.data as MachineItem[]);
    // state.machineIdList = res.data.map((item: any) => {
    //   return { label: item.MACHINENAME, value: item.MACHINENAME };
    // });
    formItemList[0].data = mappedItems;
    formItemList[1].data = mappedItems.slice(); // 如果需要深拷贝
    state.originMachineIdList = formItemList[0].data;
    state.destinationMachineIdList = formItemList[1].data;
  });
}

// 封装映射函数
function mapMachineItems(items: MachineItem[]): Array<{ label: string; value: string }> {
  return items.map((item) => ({
    label: item.MACHINENAME,
    value: item.MACHINENAME,
  }));
}
function handleQuery() {
  let p = {
    queryName: "GetTransportJobFailHistoryList",
    versionCode: "V0001",
    bindMap: {
      SOURCEMACHINENAME: isEmpty(queryParams.value.params.sourceMachineName) ? "" : queryParams.value.params.sourceMachineName,
      DESTMACHINENAME: isEmpty(queryParams.value.params.destMachineName) ? "" : queryParams.value.params.destMachineName,
      STARTTIME: isEmpty(queryParams.value.params.startTime) ? "" : formatDateV2(queryParams.value.params.startTime, "yyyyMMddhhmmss"),
      ENDTIME: isEmpty(queryParams.value.params.endTime) ? "" : formatDateV2(queryParams.value.params.endTime, "yyyyMMddhhmmss"),
      CARRIERNAME: isEmpty(queryParams.value.params.carrierId) ? "" : queryParams.value.params.carrierId,
      TRANSPORTJOBID: isEmpty(queryParams.value.params.jobID) ? "" : queryParams.value.params.jobID,
      REASON: isEmpty(queryParams.value.params.reason) ? "" : queryParams.value.params.reason,
    },
  };
  getCommonList(p).then((res) => {
    let list = res.data == null ? [] : res.data;
    state.vehicleHistoryList = list;
    state.total = list.length || 0;
    showCurrentTime();
  });
}
function SearchBtn(data: any) {
  queryParams.value.params.sourceMachineName = data.value.sourceMachineName;
  queryParams.value.params.destMachineName = data.value.destMachineName;
  queryParams.value.params.endTime = data.value.endTime;
  queryParams.value.params.startTime = data.value.startTime;
  queryParams.value.params.carrierId = data.value.carrierId;
  queryParams.value.params.jobID = data.value.jobID;
  queryParams.value.params.reason = data.value.reason;
  handleQuery();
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

.logQuery_transportJobFailHistory {
  margin-top: 5px;
}

.page-search-btns {
  margin-right: 10px !important;
}
</style>
