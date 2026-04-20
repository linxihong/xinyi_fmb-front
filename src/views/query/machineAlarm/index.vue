<template>
  <div class="machineManagement_machineAlarm">
    <div ref="topArea">
      <Searchbar  ref="childComponentRef" :formItemList="formItemList" @search="SearchBtn" @selectChange="selectChange" @selectChangeI="selectChangeI" :app="app" :searchbarButtons="searchbarButtons"/>
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app" :operateWidth="operateWidth"/>
      <!-- <CustomTable :tableData="tableData()" :column="column" :loading="loading" :total="total" :queryParams="queryParams" :operationButtons="operationButtons" @update-row="handleUpdate" 
      @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight" :fieldHandlers="fieldHandlers" /> -->
      <el-table ref="customTable" border v-loading="loading" stripe :data="state.machineAlarmList"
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
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend" :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content: flex-start; flex-wrap: wrap">
          <el-form-item label="设备编码" prop="machineName" style="margin-left: 70px">
            <el-select clearable filterable v-model="formData.machineName" size="small" class="select_cls_dialog">
              <el-option v-for="item in machineIdList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="小车ID" prop="unitName">
            <el-select clearable filterable v-model="formData.unitName" size="small" class="select_cls_dialog">
              <el-option v-for="item in unitIdList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="报警代码" prop="alarmCode">
            <el-select clearable filterable v-model="formData.alarmCode" size="small" class="select_cls_dialog">
              <el-option v-for="item in alarmCodeList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>

          <el-form-item label="备注信息" prop="description" style="margin-left: 70px">
            <el-input v-model="formData.description" placeholder="请输入备注信息" class="select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts">
export default {
  name: "machineAlarm",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed,watch } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryCommon, getCommonList, createMachineAlarm, editMachineAlarm, deleteMachineAlarm } from "@/api/machineAlarm.js";
import { queryMachine} from "@/api/machine.js";
import { getListByPage } from "@/api/machineAlarm.js";
import { formatDateV2, isEmpty, isNotEmpty, getTableMaxHeight } from "@/utils/common";
import { ElMessage } from "element-plus";
import { formatDate } from "@/utils";
import Searchbar from "../../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../../components/form/formItem/CustomTable.vue";
import useStore from "@/store";
import { useI18n } from 'vue-i18n'
const { app } = useStore();
const { t } = useI18n()
const topArea = ref(null);
const customTable = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));

const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const childComponentRef = ref(null);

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
    label: "RULETYPE",
    param: "ruleType",
    type: "select",
    // width:280,
    span: 3,
    data: [
      {
        label: "设备状态类告警",
        value: "设备状态类告警",
      },
      {
        label: "阈值类告警",
        value: "阈值类告警",
      },
      {
        label: "多设备联合告警",
        value: "多设备联合告警",
      },
      {
        label: "工艺超差告警",
        value: "工艺超差告警",
      },
      {
        label: "多参数告警",
        value: "多参数告警",
      },
    ],
  },
  {
    label: "ALARMTYPE",
    param: "alarmType",
    type: "select",
    // width:280,
    span: 3,
    data: [
      {
        label: "设备",
        value: "设备",
      },
      {
        label: "工艺",
        value: "工艺",
      },
      {
        label: "安全",
        value: "安全",
      },
      {
        label: "环保",
        value: "环保",
      }
    ],
  },
  {
    label: "ProductionLine",
    param: "productline",
    type: "selectFun",
    data: [],
    span: 3,
  },
  {
    label: "SUBPRODUCTLINE",
    param: "subproductlinecode",
    type: "selectFunII",
    data: [],
    span: 3,
  },
  // {
  //   label: "CarID",
  //   param: "unitName",
  //   type: "input",
  //   // width:230,
  //   span: 3,
  // },

  {
    label: "SECTION",
    param: "SECTION",
    type: "select",
    // width:280,
    span: 3,
    data: [],
  },

  {
    label: "ALARMNAME",
    param: "ALARMNAME",
    type: "input",
    span: 3,
  },
  {
    label: "ID",
    param: "ID",
    type: "input",
    span: 3,
  },
  {
    label: "STARTTIME",
    param: "startTime",
    type: "daterange",
    // width:210,
    // padding:20,
    span: 5,
  },
  // {
  //   label: "ENDTIME",
  //   param: "endTime",
  //   type: "date",
  //   // width:210,
  //   span: 4,
  // },
];
const state = reactive({
  operateWidth:'90%',
  fieldHandlers: [],
  lineList: [] as any,
  // buttons: [
  //   // {
  //   //   type: "add",
  //   //   buttonType: "",
  //   //   text: "创建",
  //   //   // iconClass: "el-icon-success",
  //   //   onClick: handleAdd,
  //   // },
  //   {
  //     type: "settings",
  //   },
  // ],
  searchbarButtons:[
  {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:machinealarm:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:machinealarm:reset"],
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
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  rsa: "",
  queryParams: {
    params: {
      machineName: "" as any,
      unitName: "" as any,
      startTime: ref(""),
      endTime: ref(""),
      ruleType:"" as any,
      alarmType:"" as any,
      productline:"" as any,
      subproductlinecode:"" as any,
      SECTION:"" as any,
      ALARMNAME:''as any,
      ID:''as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  machineIdList: [] as any,
  unitIdList: [] as any,
  alarmCodeList: [] as any,
  machineAlarmList: [] as any,
  dialog: {
    title: "新增报警",
    visible: false,
  },
  formData: {
    machineName: "",
    unitName: "",
    alarmCode: "",
    description: "",
  } as any,
  rules: {},
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
});
const { queryParams, lineList,total, loading, machineIdList, unitIdList,searchbarButtons, alarmCodeList, machineAlarmList, dialog, formData, rules, column, selectItem, currentTime, dialogTop, dialogLeft, buttons, operationButtons, fieldHandlers,operateWidth } = toRefs(state);

const tableData = () => {
  return machineAlarmList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getMachineIdList();
  getUnitIdList();
  getAlarmCodeList();
  getLineList();
  callChildMethod();

  state.column = [
  { header: 'RULETYPE', field: 'RULETYPE', hide: false },
  { header: 'ALARMNAME', field: 'ALARMNAME', hide: false },
  { header: 'CURRENTALARMLEVEL', field: 'CURRENTALARMLEVEL', hide: false }, // 告警级别
  { header: 'INITIALALARMLEVEL', field: 'INITIALALARMLEVEL', hide: false }, // 告警级别
  { header: 'PARK', field: 'PARK', hide: false },
  { header: 'PRODUCTLINE', field: 'PRODUCTLINE', hide: false },
  { header: 'SUBPRODUCTLINE', field: 'SUBPRODUCTLINE', hide: false },
  { header: 'SECTION', field: 'SECTION', hide: false },
  { header: 'DEPARTMENT', field: 'DEPARTMENT', hide: false },
  
  { header: 'ALIASNAME', field: 'ALIASNAME', hide: false },
    { header: "DeviceCoding", field: "MACHINENAME", hide: false },
    
    // { header: "CarID", field: "UNITNAME", hide: false },
    { header: "ALARMTYPE", field: "ALARMTYPE", hide: false },
    
    { header: 'STARTTIME', field: 'STARTTIME', hide: false },
    { header: 'ENDTIME', field: 'ENDTIME', hide: false },
    { header: 'ID', field: 'ID', hide: false },
    { header: "ALARMSTATE", field: "ALARMSTATE", hide: false }, // 警告状态
    
  ];
  handleQueryWeek();
});

watch(
  queryParams,
  (value)=> {
    console.log(value)
  },
);

// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
function getheadTextFun(data:any) {
  return t(`label.${data}`) || data;
}

function selectChange(value:any){
  if(!value){
    formItemList[4].data=[]
  }
  let p = {
    queryName: "GetSubProductLineList",
    versionCode: "V0001",
    bindMap: {
      PRODUCTLINECODE: value ? value : "",
    },
  };
  queryMachine(p).then((res) => {
    let dataList = res.data || [];
    formItemList[4].data = dataList.map((item: any) => {
      return { label: item.SUBPRODUCTLINE, value: item.SUBPRODUCTLINECODE };
    });
  });

  let obj = {
    queryName: "GetSectionList",
    versionCode: "V0001",
    currentPage:1,
    pageSize:20,
    bindMap: {
      PRODUCTLINECODE: value ? value : "",
      SUBPRODUCTLINECODE: ''
    },
  };
  queryMachine(obj).then((res) => {
    formItemList[5].data = res.data.map((item: any) => {
      return { label: item.SECTION, value: item.SECTIONCODE };
    });
   
    state.lineList = formItemList[5].data;
  });
}

function selectChangeI(value:any){
  let p = {
    queryName: "GetSectionList",
    versionCode: "V0001",
    currentPage:1,
    pageSize:20,
    bindMap: {
      PRODUCTLINECODE: value.productlinecode,
      SUBPRODUCTLINECODE: value.subproductlinecode,
    },
  };
  queryMachine(p).then((res) => {
    formItemList[5].data = res.data.map((item: any) => {
      return { label: item.SECTION, value: item.SECTIONCODE };
    });
   
    state.lineList = formItemList[5].data;
  });
}

const callChildMethod = () => {
  console.log("childComponentRef",childComponentRef.value)
  if (childComponentRef.value) {

    // 假设子组件有一个名为childMethod的方法
    childComponentRef.value.weekFun();
    console.log("sdfsdfsad999")
    
  }
};


function getLineList() {
  let p = {
    queryName: "GetProductLineList",
    versionCode: "V0001",
  };
  queryMachine(p).then((res) => {
    formItemList[3].data = res.data.map((item: any) => {
      return { label: item.PRODUCTLINE, value: item.PRODUCTLINECODE };
    });
    console.log("sgsdgsd",formItemList[3]);
    state.lineList = formItemList[3].data;
  });
}





function getProcessList(data) {
  let p = {
    queryName: "GetSubProductLineList",
    versionCode: "V0001",
    bindMap: {
      PRODUCTLINECODE: data ? data : '',
    },
  };

  queryMachine(p).then((res) => {
    let dataList = res.data || [];
    formItemList[1].data = dataList.map((item: any) => {
      return { label: item.SUBPRODUCTLINE, value: item.SUBPRODUCTLINECODE };
    });
    state.processList = formItemList[1].data;
  });
}

function getMachineIdList() {
  let p = {
    queryName: "GetMachineNameList",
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

function getUnitIdList() {
  let p = {
    queryName: "GetUnitList",
    versionCode: "V0001",
  };
  queryCommon(p).then((res) => {
    formItemList[1].data = res.data.map((item: any) => {
      return { label: item.UNITNAME, value: item.UNITNAME };
    });
    state.unitIdList = formItemList[1].data;
  });
}

function getAlarmCodeList() {
  let p = {
    queryName: "GetAlarmCodeList",
    versionCode: "V0001",
  };
  queryCommon(p).then((res) => {
    state.alarmCodeList = res.data.map((item: any) => {
      return { label: item.UNITNAME, value: item.UNITNAME };
    });
  });
}

function handleQuery() {
  let p = {
    queryName: "GetMachineAlarmList",
    versionCode: "V0001",
    currentPage:state.queryParams.pageNum,
    pageSize:state.queryParams.pageSize,
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,  // 
      STARTTIMESTART: isEmpty(queryParams.value.params.startTime) ? "" : formatDate(queryParams.value.params.startTime),
      STARTTIMEEND: isEmpty(queryParams.value.params.endTime) ? "" : formatDate(queryParams.value.params.endTime),
      RULETYPE: isEmpty(queryParams.value.params.ruleType) ? "" : queryParams.value.params.ruleType,
      ALARMTYPE: isEmpty(queryParams.value.params.alarmType) ? "" : queryParams.value.params.alarmType,
      PRODUCTLINE: isEmpty(queryParams.value.params.productline) ? "" : queryParams.value.params.productline,
      SUBPRODUCTLINE:isEmpty(queryParams.value.params.subproductlinecode) ? "" : queryParams.value.params.subproductlinecode,
      SECTION:isEmpty(queryParams.value.params.SECTION) ? "" : queryParams.value.params.SECTION,

      ALARMNAME: isEmpty(queryParams.value.params.ALARMNAME) ? "" : queryParams.value.params.ALARMNAME,  //
      ID: isEmpty(queryParams.value.params.ID) ? "" : queryParams.value.params.ID,  //
    },
  };

  // getCommonList(p).then((res) => {
    getListByPage(p).then((res) => {
    let list = res.data.data || [];
    state.machineAlarmList = list;
    state.total = res.data?.totalDataCount || 0;
    showCurrentTime();
    if(customTable.value){
        customTable.value.setScrollTop(0);
    }
  });
}

function handleQueryWeek() {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 7);
  let p = {
    queryName: "GetMachineAlarmList",
    versionCode: "V0001",
    currentPage:state.queryParams.pageNum,
    pageSize:state.queryParams.pageSize,
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,  // 
      STARTTIMESTART: getTime(start),
      STARTTIMEEND: getTime(end),
      RULETYPE: isEmpty(queryParams.value.params.ruleType) ? "" : queryParams.value.params.ruleType,
      ALARMTYPE: isEmpty(queryParams.value.params.alarmType) ? "" : queryParams.value.params.alarmType,
      PRODUCTLINE: isEmpty(queryParams.value.params.productline) ? "" : queryParams.value.params.productline,
      SUBPRODUCTLINE:isEmpty(queryParams.value.params.subproductlinecode) ? "" : queryParams.value.params.subproductlinecode,
      SECTION:isEmpty(queryParams.value.params.SECTION) ? "" : queryParams.value.params.SECTION,

      ALARMNAME: isEmpty(queryParams.value.params.ALARMNAME) ? "" : queryParams.value.params.ALARMNAME,  //
      ID: isEmpty(queryParams.value.params.ID) ? "" : queryParams.value.params.ID,  //
    },
  };

  function getTime(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0'); // 月份从0开始，需要加1，并确保两位数
  const day = String(d.getDate()).padStart(2, '0'); // 确保两位数
  return `${year}-${month}-${day}`;
}

  // getCommonList(p).then((res) => {
    getListByPage(p).then((res) => {
    let list = res.data.data || [];
    state.machineAlarmList = list;
    state.total = res.data?.totalDataCount || 0;
    showCurrentTime();
  });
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
function resetQuery() {
  queryFormRef.value.resetFields();
  state.queryParams.params = {};
  handleQuery();
}

function showCurrentTime() {
  let date = new Date();
  state.currentTime = date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate() + " " + date.getHours() + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
}

/**
 * 新增 dialog
 */
function handleAdd() {
  selectItem.value = undefined;
  dialog.value = {
    title: "新增报警",
    visible: true,
  };
}
/**
 * 编辑 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title: "编辑报警",
    visible: true,
  };
  state.selectItem = row;
}

function handleDelete(row: any) {
  ElMessageBox.confirm("确认删除" + row.MACHINENAME + "吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
    confirmButtonClass: "ExitConfirmButton",
  })
    .then(() => {
      let data = toRaw(row);
      let p = {
        id: data.ID,
        crateTime: data.CREATETIME,
        machineName: data.MACHINENAME,
        unitName: data.UNITNAME,
        alarmId: data.ALARMID,
        alarmCode: data.ALARMCODE,
        alarmText: data.ALARMTEXT,
        alarmState: data.ALARMSTATE,
      };

      deleteMachineAlarm(p).then((res) => {
        ElMessage({
          message: "已删除",
          type: "success",
        });
        handleQuery();
      });
    })
    .catch((error) => {});
}

function dialogOpend() {
  formDataRef.value.resetFields();
  if (state.selectItem) {
    state.formData = {
      id: state.selectItem.ID,
      crateTime: state.selectItem.CREATETIME,
      machineName: state.selectItem.MACHINENAME,
      unitName: state.selectItem.UNITNAME,
      alarmId: state.selectItem.ALARMID,
      alarmCode: state.selectItem.ALARMCODE,
      alarmText: state.selectItem.ALARMTEXT,
      alarmState: state.selectItem.ALARMSTATE,
    };
  }
}

/**
 * 取消关闭弹窗
 */
function cancel() {
  state.dialog.visible = false;
}

 

/**
 * 保存
 */
function submitForm() {
  formDataRef.value.validate((isValid: boolean) => {
    if (isValid) {
      if (state.selectItem) {
        // 编辑
        editMachineAlarm(state.formData).then((res) => {
          ElMessage({
            message: "已保存",
            type: "success",
          });

          cancel();
          handleQuery();
        });
      } else {
        createMachineAlarm(state.formData).then((res) => {
          ElMessage({
            message: "已创建",
            type: "success",
          });

          cancel();
          handleQuery();
        });
      }
    }
  });
}
function SearchBtn(data) {
  
  console.log("叫你过来")
  if(data.value.startTime){
    queryParams.value.params.startTime = data.value.startTime[0]
    queryParams.value.params.endTime = data.value.startTime[1]
  }else{
    queryParams.value.params.startTime = ''
    queryParams.value.params.endTime = ''
  }
  queryParams.value.params.machineName = data.value.machineName;
  queryParams.value.params.unitName = data.value.unitName;
  queryParams.value.params.ruleType = data.value.ruleType;
  queryParams.value.params.alarmType = data.value.alarmType;
  queryParams.value.params.SECTION = data.value.SECTION;
  queryParams.value.params.productline = data.value.productline;
  queryParams.value.params.subproductlinecode = data.value.subproductlinecode;
  queryParams.value.params.ALARMNAME = data.value.ALARMNAME;
  queryParams.value.params.ID = data.value.ID;
  handleQuery();
}
</script>

<style lang="scss" scoped>
.machineManagement .machineManagement {
  color: #fff !important;
}
.machineManagement_vehicleAlarm {
    margin-top: var(--vehicleAlarm-margin-top);
    padding: var(--vehicleAlarm-padding);
    background-color: var(--vehicleAlarm-bg) !important;

}
.machineManagement_machineAlarm {
  margin-top: 5px;
}
.select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
}
.ExitConfirmButton {
  background: red;
  color: #fff !important;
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
