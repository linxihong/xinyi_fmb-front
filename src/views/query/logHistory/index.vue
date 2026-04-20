<template>
  <div class="logQuery_logHistory">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :searchbarButtons="searchbarButtons" />
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :app="app" :operateWidth="operateWidth" />
      <el-table ref="customTable" border v-loading="loading" stripe :data="logList" highlight-current-row row-key="id"
        @row-click="handleRowClick" :style="{ width: '100%', height: tableMaxHeight + 'px' }">
        <el-table-column type="index" width="50" />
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
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          small :page-sizes="[20, 50, 100]" :page-size="pageSize" layout="->,total, sizes, prev, pager, next, jumper"
          :total="currentTotal">
        </el-pagination>
      </div>
      <!-- <CustomTable :tableData="tableData()" :column="column" :loading="loading" :total="total" @handleRowClick="handleRowClick" :queryParams="queryParams" :operationButtons="operationButtons" @update-row="handleUpdate" @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight" :fieldHandlers="fieldHandlers" /> -->
    </div>
    <div class="drawerCls">
      <el-drawer v-model="drawer2" :direction="direction" :before-close="handleClose" style="width: 100%"
        :size="drawerWidth" :destroy-on-close="true">
        <template #header>
          <h4>{{ $t('label.Log') }}</h4>
        </template>
        <template #default>
          <pre><code>
      {{ codeBlock }}
    </code></pre>
        </template>
      </el-drawer>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "logHistory",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, computed } from "vue";
import { ElForm } from "element-plus";
import { queryCommon, getCommonList, getListByPage } from "@/api/machineAlarm.js";
import { formatDateV2, isEmpty } from "@/utils/common";
import Searchbar from "../../components/form/formItem/SearchBar.vue";
import { getTableMaxHeight } from "@/utils/common";
import PageTableOperate from "../../components/form/formItem/PageTableOperate.vue";
import { useI18n } from 'vue-i18n'
// import CustomTable from "../../components/form/formItem/CustomTable.vue";
import useStore from "@/store";
const { app } = useStore();
const { t } = useI18n()
const topArea = ref(null);
const customTable = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const formItemList = [
  {
    label: "DeviceCoding",
    param: "machineName",
    type: "select",
    // width:280,
    span: 3,
    data: [],
  },
  {
    label: "TaskId",
    param: "transportJobName",
    type: "input",
    // width:230,
    span: 3,
  },
  {
    label: "rackID",
    param: "carrierId",
    type: "select",
    // width:230,
    span: 3,
    data: [],
  },
  {
    label: "StartTime",
    param: "startTime",
    type: "date",
    // width:210,
    // padding:20,
    span: 3,
  },
  {
    label: "EndTime",
    param: "endTime",
    type: "date",
    // width:210,
    span: 3,
  },
];
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const codeBlock = ref(`
      <template>
        <div>Hello, Vue 3!</div>
      </template>
    `);
const state = reactive({
  currentPage: 1,
  pageSize: 20,
  currentTotal: 0,
  operateWidth: '98%',
  fieldHandlers: [],
  searchbarButtons: [
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:logHistory:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:logHistory:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  buttons: [
    // {
    //   type: "add",
    //   buttonType: "",
    //   text: "创建",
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
  drawerWidth: "-10%",
  drawer2: false,
  direction: "btt",
  rsa: "",
  queryParams: {
    params: {
      machineName: "" as any,
      transportJobName: "" as any,
      carrierId: "" as any,
      startTime: ref(""),
      endTime: ref(""),
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  machineIdList: [] as any,
  carrierIdList: [] as any,
  logList: [] as any,
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
});
const { queryParams, total, loading, machineIdList, carrierIdList, searchbarButtons, logList, column, selectItem, currentTime, drawer2, direction, drawerWidth, buttons, operationButtons, fieldHandlers, operateWidth, pageSize, currentPage, currentTotal } = toRefs(state);

// const tableData = () => {
//   return logList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
// };

onMounted(() => {
  getMachineIdList();
  getCarrierIdList();

  state.column = [
    { header: "DeviceCoding", field: "MACHINENAME", hide: false },
    // { header: "timestamp", field: "TIMEKEY", hide: false },
    { header: "time", field: "RECORDTIME", hide: false },
    { header: "RemovalOrder", field: "TRANSPORTJOBID", hide: false },
    { header: "MessageName", field: "MESSAGENAME", hide: false },
    { header: "OperationName", field: "OPERATIONNAME", hide: false },
    { header: "rackID", field: "CARRIERNAME", hide: false },
  ];
  handleQuery();
});
function handleRowClick(row, column, event) {
  if (row.TEXT) {
    state.drawer2 = true;
    codeBlock.value = row.TEXT;
  }
  return;
}
function handleClose() {
  state.drawer2 = false;
}
function getheadTextFun(data) {
  return t(`label.${data}`) || data;
}
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
function handleSizeChange(val) {
  state.pageSize = val;
  handleQuery()
}

function handleCurrentChange(val) {
  state.currentPage = val;
  handleQuery()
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
    formItemList[0].data = res.data.map((item: any) => {
      return { label: item.MACHINENAME, value: item.MACHINENAME };
    });
    state.machineIdList = formItemList[0].data;
  });
}

function handleQuery() {
  let p = {
    queryName: "GetLogList",
    versionCode: "V0001",
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,
      STARTTIME: isEmpty(queryParams.value.params.startTime) ? "" : formatDateV2(queryParams.value.params.startTime, "yyyyMMddhhmmss"),
      ENDTIME: isEmpty(queryParams.value.params.endTime) ? "" : formatDateV2(queryParams.value.params.endTime, "yyyyMMddhhmmss"),
      TRANSPORTJOBID: isEmpty(queryParams.value.params.transportJobName) ? "" : queryParams.value.params.transportJobName,
      CARRIERNAME: isEmpty(queryParams.value.params.carrierId) ? "" : queryParams.value.params.carrierId,
    },
  };

  getListByPage(p).then((res) => {
    if (res.code === '0') {
      let list = res?.data?.data || [];
      let resData = res?.data || {}
      state.logList = list;
      state.currentTotal = resData.totalDataCount || 0;
      if(customTable.value){
        customTable.value.setScrollTop(0);
      }
    }
  });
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
function SearchBtn(data) {
  queryParams.value.params.machineName = data.value.machineName;
  queryParams.value.params.startTime = data.value.startTime;
  queryParams.value.params.endTime = data.value.endTime;
  queryParams.value.params.transportJobName = data.value.transportJobName;
  queryParams.value.params.carrierId = data.value.carrierId;
  handleQuery();
}
</script>

<style lang="scss" scoped>
.logQuery_logHistory {
  margin-top: 5px;
}

.logQuery .logQuery {
  color: #fff !important;
}

 :deep(.el-overlay) .el-drawer {
  width: 0;
  max-height: 800p !important;
  height: 90% !important;
}

/* 可以添加一些样式来美化代码块 */
pre {
  height: 100%;
  max-height: 800px;
  background-color: var(--pre-bg-color);
  // border: 1px solid #ddd;
  border-radius: 4px;
  padding: 10px;
  overflow-x: auto;
}

code {
  font-family: Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace;
  font-size: 16px;
  color: var(--txt-color);
  word-break: break-all;
}
/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
}

/* 滑块样式 */
::-webkit-scrollbar-thumb {
  background-color: #888;
  border-radius: 10px;
}

/* 滚动条轨道样式 */
::-webkit-scrollbar-track {
  background-color: #575c6f;
  border-radius: 10px;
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
