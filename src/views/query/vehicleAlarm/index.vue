<template>
  <div class="machineManagement_query_vehicleAlarm">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons"/>
    </div>
    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app" :operateWidth="operateWidth"/>
      <!-- <CustomTable :tableData="state.vehicleAlarmList" :column="column"
       :loading="loading" :total="total" :queryParams="queryParams" 
       :operationButtons="operationButtons" @update-row="handleUpdate"
        @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight"
         :fieldHandlers="fieldHandlers" 
      /> -->
      <el-table ref="customTable" border v-loading="loading" stripe :data="state.vehicleAlarmList"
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
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="38%" @close="cancel" @opened="dialogOpend" :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content: flex-start; flex-wrap: wrap">
          <el-form-item label="设备编码" prop="machineName" style="margin-left: 70px">
            <el-select clearable filterable v-model="formData.machineName" size="small" class="select_cls_dialog">
              <el-option v-for="item in machineIdList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="小车ID" prop="unitName" style="margin-left: 70px">
            <el-select clearable filterable v-model="formData.unitName" size="small" class="select_cls_dialog">
              <el-option v-for="item in unitIdList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="报警代码" prop="alarmCode" style="margin-left: 70px">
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
    <!-- <el-drawer :title="dialog.title" v-model="dialog.visible" @close="cancel" @opened="dialogOpend">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">

        <el-form-item label="小车ID" prop="unitName">
          <el-select clearable filterable v-model="formData.unitName" size="small">
            <el-option v-for="item in unitIdList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="设备编码" prop="machineName">
          <el-select clearable filterable v-model="formData.machineName" size="small">
            <el-option v-for="item in machineIdList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="AlarmCode" prop="alarmCode">
          <el-select clearable filterable v-model="formData.alarmCode" size="small">
            <el-option v-for="item in alarmCodeList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>

        <el-form-item label="备注信息" prop="description">
          <el-input v-model="formData.description" placeholder="请输入备注信息" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </template>
    </el-drawer> -->
  </div>
</template>

<script lang="ts">
export default {
  name: "vehicleAlarm",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { getListByPage } from "@/api/machineAlarm.js";
import { queryCommon, getCommonList, createVehicleAlarm, editVehicleAlarm, deleteVehicleAlarm } from "@/api/vehicleAlarm.js";
import { formatDate2, isEmpty, isNotEmpty, getTableMaxHeight } from "@/utils/common";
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
const formItemList = [
  {
    label: "CarID",
    param: "unitName",
    type: "select",
    // width:230,
    span: 3,
    data: [],
  },
  // {
  //   label: "DeviceCoding",
  //   param: "machineName",
  //   type: "select",
  //   // width:280,
  //   span: 3,
  //   data: [],
  // },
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
  operateWidth:'98%',
  fieldHandlers: [],
  searchbarButtons:[
  {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:vehiclealarm:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:vehiclealarm:reset"],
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
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  rsa: "",
  defaultStartTime: null,
  defaultEndTime: null,
  queryParams: {
    params: {
      unitName: "" as any,
      machineName: "" as any,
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
  alarmCodeList: [] as any,
  vehicleAlarmList: [] as any,
  dialog: {
    title: "新增报警",
    visible: false,
  },
  formData: {
    unitName: "",
    machineName: "",
    alarmCode: "",
    description: "",
  } as any,
  rules: {},
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
});
const { queryParams, total, loading, machineIdList, unitIdList, alarmCodeList,searchbarButtons, vehicleAlarmList, dialog, formData, rules, column, selectItem, currentTime, dialogTop, dialogLeft, buttons, operationButtons, fieldHandlers,operateWidth } = toRefs(state);

const tableData = () => {
  return vehicleAlarmList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getMachineIdList();
  getUnitIdList();
  getAlarmCodeList();

  state.column = [
    { header: "time", field: "CREATETIME", hide: false },
    { header: "CarID", field: "UNITNAME", hide: false },
    { header: "DeviceCoding", field: "MACHINENAME", hide: false },
    { header: "AlarmCode", field: "ALARMCODE", hide: false },
    { header: "AlarmContent", field: "ALARMTEXT", hide: false },
    { header: "CurrentPosition", field: "CURRENTUNITPOSITION", hide: false },
    { header: "AlarmState", field: "ALARMSTATE", hide: false },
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
function getMachineIdList() {
  let p = {
    queryName: "GetMachineNameList",
    versionCode: "V0001",
    bindMap: {},
  };
  queryCommon(p).then((res) => {
    formItemList[1].data = res.data.map((item: any) => {
      return { label: item.MACHINENAME, value: item.MACHINENAME };
    });
    state.machineIdList = formItemList[1].data;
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
    queryName: "GetVehicleAlarmList",
    versionCode: "V0001",
    currentPage:state.queryParams.pageNum,
    pageSize:state.queryParams.pageSize,
    bindMap: {
      UNITNAME: isEmpty(queryParams.value.params.unitName) ? "" : queryParams.value.params.unitName,
      STARTTIME: isEmpty(queryParams.value.params.startTime) ? "" : formatDate(queryParams.value.params.startTime),
      ENDTIME: isEmpty(queryParams.value.params.endTime) ? "" : formatDate(queryParams.value.params.endTime),
    },
  };

  // getCommonList(p).then((res) => {
  //   let list = res.data || [];
  //   state.vehicleAlarmList = list == null ? [] : list;
  //   state.total = state.vehicleAlarmList.length || 0;
  //   showCurrentTime();
  // });
  getListByPage(p).then((res) => {
    let list = res.data.data || [];
    state.vehicleAlarmList = list == null ? [] : list;
    state.total = res.data?.totalDataCount || 0;
    showCurrentTime();
    if(customTable.value){
        customTable.value.setScrollTop(0);
    }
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
  ElMessageBox.confirm("确认删除" + row.ID + "吗？", "提示", {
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
        currentUnitPosition: data.CURRENTUNITPOSITION,
        unitStateClearable: data.UNITSTATECLEARABLE,
        alarmState: data.ALARMSTATE,
      };

      deleteVehicleAlarm(p).then((res) => {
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
      currentUnitPosition: state.selectItem.CURRENTUNITPOSITION,
      unitStateClearable: state.selectItem.UNITSTATECLEARABLE,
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
        editVehicleAlarm(state.formData).then((res) => {
          ElMessage({
            message: "已保存",
            type: "success",
          });

          cancel();
          handleQuery();
        });
      } else {
        createVehicleAlarm(state.formData).then((res) => {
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
  queryParams.value.params.startTime = data.value.startTime;
  queryParams.value.params.endTime = data.value.endTime;
  queryParams.value.params.unitName = data.value.unitName;
  handleQuery();
}
</script>

<style lang="scss" scoped>
.machineManagement .machineManagement {
  color: #fff !important;
}
.machineManagement_query_vehicleAlarm {
    margin-top: var(--vehicleAlarm-margin-top);
    // padding: var(--vehicleAlarm-padding);
    background-color: var(--vehicleAlarm-bg) !important;

}

.ExitConfirmButton {
  background: red;
  color: #fff !important;
}
.select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
}
.pagination_cls {
  margin-top: 10px;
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
