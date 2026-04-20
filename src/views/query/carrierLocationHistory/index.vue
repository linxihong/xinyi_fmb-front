<template>
  <div class="logQuery_carrierLocationHistory">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons"/>
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app" :operateWidth="operateWidth"/>
      <!-- <CustomTable :tableData="tableData()" :column="column" :loading="loading" :total="total"
        :queryParams="queryParams" :operationButtons="operationButtons" :tableMaxHeight="tableMaxHeight"
        :fieldHandlers="fieldHandlers" /> -->
        <el-table ref="customTable" border v-loading="loading" stripe :data="vehicleHistoryList" highlight-current-row row-key="id" :style="{ width: '100%', height: tableMaxHeight + 'px' }">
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
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          small :page-sizes="[20, 50, 100]" :page-size="pageSize" layout="->,total, sizes, prev, pager, next, jumper"
          :total="currentTotal">
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "carrierLocationHistory",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryCommon, getCommonList,getListByPage } from "@/api/machineAlarm.js";
import { formatDateV2, isEmpty, isNotEmpty } from "@/utils/common";
import { ElMessage } from "element-plus";
import { formatDate } from "@/utils";
import { getTableMaxHeight } from "@/utils/common";
import { useI18n } from 'vue-i18n'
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
    label: "CurrentDeviceCode",
    param: "machineName",
    type: "select",
    // width:280,
    span: 4,
    data: [],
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
    label: "CurrentDeviceUnit",
    param: "unitName",
    type: "input",
    // width:230,
    // padding:20,
    span: 4,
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
const state = reactive({
  currentPage: 1,
  pageSize: 20,
  currentTotal: 0,
  operateWidth:'98%',
  fieldHandlers: [],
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
  searchbarButtons:[
  {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:carrierLocationHistory:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:carrierLocationHistory:reset"],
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
      unitName: "" as any,
      startTime: ref(""),
      endTime: ref(""),
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  machineIdList: [] as any,
  //unitIdList: [] as any,
  carrierIdList: [] as any,
  vehicleHistoryList: [] as any,
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
});
const { queryParams, total, loading, machineIdList, carrierIdList,searchbarButtons, vehicleHistoryList, column, selectItem, currentTime, buttons, operationButtons, fieldHandlers,operateWidth,pageSize, currentPage, currentTotal } = toRefs(state);

// const tableData = () => {
//   return vehicleHistoryList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
// };

onMounted(() => {
  getMachineIdList();
  getCarrierIdList();

  state.column = [
    { header: "rackID", field: "CARRIERNAME", hide: false },
    { header: "time", field: "TIMEKEY", hide: false },
    { header: "CurrentDeviceCode", field: "CURRENTMACHINENAME", hide: false },
    { header: "CurrentDeviceUnit", field: "CURRENTUNITNAME", hide: false },
    { header: "TransportTask", field: "TRANSPORTJOBID", hide: false },
    { header: "remark", field: "DESCRIPTION", hide: false },
  ];
  handleQuery();
});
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
    formItemList[1].data = res.data.map((item: any) => {
      return { label: item.ID, value: item.ID };
    });
    state.carrierIdList = formItemList[1].data;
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
    state.machineIdList = formItemList[0].data
  });
}

function handleQuery() {
  let p = {
    queryName: "GetCarrierLocationHistoryList",
    versionCode: "V0001",
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,
      STARTTIME: isEmpty(queryParams.value.params.startTime) ? "" : formatDateV2(queryParams.value.params.startTime, "yyyyMMddhhmmss"),
      ENDTIME: isEmpty(queryParams.value.params.endTime) ? "" : formatDateV2(queryParams.value.params.endTime, "yyyyMMddhhmmss"),
      CARRIERNAME: isEmpty(queryParams.value.params.carrierId) ? "" : queryParams.value.params.carrierId,
      UNITNAME: isEmpty(queryParams.value.params.unitName) ? "" : queryParams.value.params.unitName,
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
  queryParams.value.params.carrierId = data.value.carrierId;
  queryParams.value.params.unitName = data.value.unitName;
  handleQuery();
}
</script>

<style lang="scss" scoped>
.logQuery .logQuery {
  color: #fff !important;
}

.logQuery_carrierLocationHistory {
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
:deep(.el-pagination .el-pager .number.is-active){
  color: #fff;
}
</style>
