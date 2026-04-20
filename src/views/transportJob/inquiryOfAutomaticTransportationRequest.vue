<template>
  <div class="inquiryOfAutomaticTransportationRequest">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :searchbarButtons="searchbarButtons" />
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :app="app" :operateWidth="operateWidth" />

      <el-table ref="customTable" border v-loading="loading" stripe :data="logList" highlight-current-row row-key="id"
        @row-click="handleRowClick" :style="{ width: '100%', height: tableMaxHeight + 'px' }">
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


      <!-- <CustomTable :tableData="tableData()" :column="column" @handleRowClick="handleRowClick" :loading="loading"
        :total="total" :queryParams="queryParams" :operationButtons="operationButtons" :tableMaxHeight="tableMaxHeight"
        :fieldHandlers="fieldHandlers" /> -->
      <div class="pagination_cls">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          small :page-sizes="[20, 50, 100]" :page-size="pageSize" layout="->,total, sizes, prev, pager, next, jumper"
          :total="currentTotal">
        </el-pagination>
      </div>
    </div>
    <el-drawer v-model="drawer2" :direction="direction" :before-close="handleClose" style="width: 100%"
      :size="drawerWidth" :destroy-on-close="true" body-style="overflow-y: scroll;">
      <template #header>
        <h4>{{ $t('label.message') }}</h4>
      </template>
      <template #default>
        <pre><code>
        {{ codeBlock }}
      </code></pre>
      </template>
    </el-drawer>
  </div>
</template>

<script lang="ts">
export default {
  name: "logHistory",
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
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
// import CustomTable from "../components/form/formItem/CustomTable.vue";
import useStore from "@/store";
const topArea = ref(null);
const customTable = ref(null);
// 假设的标签名映射
// const tagTranslations = {
//   'Carrier has been reserved': '已预约载具',
//   'destposition information is mismatch': '目标信息不匹配',
//   'Carrier has been holded': '已冻结载具',
//   'Carrier position infomation is mismatch,has been holded by MCS': '载体位置信息不匹配，已被MCS控制'
// };
const { app } = useStore();
const { t } = useI18n()
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const formItemList = [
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
  // 打开表格勾选
  // selection:true,
  // 映射的字段
  fieldHandlers: [],
  // 搜索框下方 创建按钮那一行 --搜索栏按钮配置数组
  buttons: [
    {
      type: "settings",
    },
  ],
  searchbarButtons: [
    {
      type: "search",
      buttonType: "search",
      text: "Query",
      perms: ["sys:automatictransfer:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "reset",
      text: "Reset",
      perms: ["sys:automatictransfer:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [],
  drawerWidth: "-10%",
  drawer2: false,
  direction: "btt",
  rsa: "",
  queryParams: {
    params: {
      machineName: "" as any,
      // transportJobName: "" as any,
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
    { header: "createTime", field: "CREATETIME", hide: false },
    { header: "MessageName", field: "MESSAGENAME", hide: false },
    { header: "rackID", field: "CARRIERNAME", hide: false },
    { header: "OriginDevice", field: "SOURCEMACHINENAME", hide: false },
    { header: "OriginDeviceUnit", field: "SOURCEUNITNAME", hide: false },
    { header: "TargetPosition", field: "DESTINATIONNAME", hide: false },
    { header: "founder", field: "CREATEUSER", hide: false },
  ];
  handleQuery();
});
function handleRowClick(row, column, event) {
  if (row.MESSAGE) {
    state.drawer2 = true;
    codeBlock.value = row.MESSAGE;
    // translateXmlMeeagse(row.MESSAGE, tagTranslations)
  }
  return;
}

// 模拟构建新的XML字符串  
// function translateXmlMeeagse(xml, tagTranslations, delimiter = '||') {
//   const regex = /<RETURNMESSAGE>(.*?)<\/RETURNMESSAGE>/gi;
//   let translatedXml = xml.replace(regex, (match, p1) => {
//     const messages = p1.split(delimiter).map(message => message.trim());
//     const translatedMessages = messages.map(message => tagTranslations[message] || message);

//     // 如果只有一个消息且没有分隔符，则添加分隔符（可选，通常不推荐）  
//     // 或者，如果您想要始终保留分隔符的格式，可以取消注释以下行  
//     // if (translatedMessages.length === 1) translatedMessages.push('');  

//     // 但更常见的做法是只在有多个消息时添加分隔符  
//     return `<RETURNMESSAGE>${translatedMessages.join(delimiter)}</RETURNMESSAGE>`;
//   });
//   codeBlock.value = translatedXml
//   return translatedXml;
// }
function handleClose() {
  state.drawer2 = false;
}


function handleSizeChange(val) {
  state.pageSize = val;
  handleQuery()
}

function handleCurrentChange(val) {
  state.currentPage = val;
  handleQuery()
}
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
function SearchBtn(data: any) {
  queryParams.value.params.machineName = data.value.machineName;
  queryParams.value.params.startTime = data.value.startTime;
  queryParams.value.params.endTime = data.value.endTime;
  queryParams.value.params.carrierId = data.value.carrierId;
  handleQuery();
}
function getCarrierIdList() {
  let p = {
    queryName: "GetCarrierIdList",
    versionCode: "V0001",
    bindMap: {},
  };

  queryCommon(p).then((res) => {
    formItemList[0].data = res.data.map((item: any) => {
      return { label: item.ID, value: item.ID };
    });
    state.carrierIdList = formItemList[0].data;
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
function getheadTextFun(data) {
  return t(`label.${data}`) || data;
}

function handleQuery() {
  let p = {
    queryName: "GetTransportRequestLogList",
    versionCode: "V0001",
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,
      STARTTIME: isEmpty(queryParams.value.params.startTime) ? "" : formatDateV2(queryParams.value.params.startTime, "yyyyMMddhhmmss"),
      ENDTIME: isEmpty(queryParams.value.params.endTime) ? "" : formatDateV2(queryParams.value.params.endTime, "yyyyMMddhhmmss"),
      // // TRANSPORTJOBID: isEmpty(queryParams.value.params.transportJobName) ? "" : queryParams.value.params.transportJobName,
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
</script>

<style lang="scss" scoped>
.logQuery {
  // margin-top: 40px;
}

.logQuery .logQuery {
  color: #fff !important;
}

.inquiryOfAutomaticTransportationRequest {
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

// :deep(.el-select__placeholder) {
//   // width: 100px;
//   color:#fff;
// }
// .pagination_cls{
//   :deep(.el-select__placeholder){

//   }
// }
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
</style>