<template>
  <div class="machineManagement_vehicle">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons"/>
    </div>
    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app" :operateWidth="operateWidth"/>
      <!-- 如点表格弹框 @handleRowClick="handleRowClick"  如勾选表格 :selection="selection"  @handleSelectionChange="handleSelectionChange"-->
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total" :colorType="colorType"
        :queryParams="queryParams" :operationButtons="operationButtons" @update-row="handleUpdate"
        @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight" :getStatusText="getStatusText"
        :getClorFun="getClorFun" :fieldHandlers="fieldHandlers" />
    </div>
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
      :top="dialogTop" :left="dialogLeft">

      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div :style="getStyleDialog(dialog.title)">
          <el-form-item :label="$t('label.CarID')" prop="unitName">
            <el-input v-model="formData.unitName" :placeholder="$t('label.input') + $t('label.CarID')"
              class="vehicleManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.VehicleName')" prop="aliasName">
            <el-input v-model="formData.aliasName" :placeholder="$t('label.input') + $t('label.VehicleName')"
              class="vehicleManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.VehicleStatus')" prop="state" v-if="dialog.title !== '注册设备'">
            <el-select clearable filterable v-model="formData.state" size="small"
              class="vehicleManagement_select_cls_dialog">
              <el-option v-for="item in processList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.AgvcName')" prop="machineName">
            <el-input v-model="formData.machineName" :placeholder="$t('label.input') + $t('label.AgvcName')"
              class="vehicleManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.remark')" prop="description">
            <el-input v-model="formData.description" :placeholder="$t('label.input') + $t('label.remark')"
              class="vehicleManagement_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>

      <template #footer>
        <el-button @click="cancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="debouncedSubmitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>
    <!-- 删除弹框 -->
    <el-dialog v-model="dialogVisibleDel.visible" :title="dialogVisibleDel.title" width="440" :top="dialogTop"
      :left="dialogLeft" :before-close="handleClose">
      <template #header>
        <div style="display: flex;align-items: center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" style="width: 20px;height: 20px;">
            <path fill="#F3A200 "
              d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 192a58.432 58.432 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.432 58.432 0 0 0 512 256m0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4">
            </path>
          </svg>
          <span class="dialog_tip_cls">{{
            $t('label.Tips') }}</span>
        </div>
      </template>
      <div style="text-align: center;color: #818181;font-size: 14px;"> {{ t('label.confirm') + t('label.delete') +
        t('label.car') + state.rowObj.UNITNAME + "？" }}</div>
      <template #footer>
        <div class="dialog-footer" style=" display: flex;justify-content: flex-end;margin-right: 20px;">
          <el-button @click="handleClose" :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.Cancel')
            }}</el-button>
          <el-button type="primary" class="ExitConfirmButton_light" @click="submitFormDel">
            {{ $t('label.save') }}
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts">
export default {
  name: "machineManagement",
};
</script>

<script lang="ts" setup>
import _ from 'lodash';
import { reactive, ref, onMounted, toRefs, toRaw, computed, nextTick } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryMachine, getMachineList, createUnit, modifyUnit, deleteUnit } from "@/api/machine.js";
import { isEmpty, isNotEmpty, getTableMaxHeight } from "@/utils/common";
import { ElMessage } from "element-plus";
import { useI18n } from 'vue-i18n'
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../components/form/formItem/CustomTable.vue";
import useStore from "@/store";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { app } = useStore();
const topArea = ref(null);
const { t } = useI18n()
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const debouncedSubmitForm = ref(null);
const formItemList = [
  {
    label: "VehicleName",
    param: "aliasname",
    type: "input",
    span: 3,
  },
  {
    label: "CarryingState",
    param: "carstate",
    type: "select",
    data: [],
    span: 3,
  },
];
const state = reactive({
  operateWidth:'94%',
  fieldHandlers: ['STATE', 'SUBSTATE', 'PROCESSINGSTATE'],
  colorType: true,
  // 搜索框下方 创建按钮那一行 --搜索栏按钮配置数组
  buttons: [
    {
      type: "add",
      buttonType: "",
      text: "create",
      perms: ["sys:vehicle:add"],
      // iconClass: "el-icon-success",
      onClick: handleAdd,
    },
    {
      type: "settings",
    },
  ],
  searchbarButtons:[
  {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:vehicle:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:vehicle:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [
    {
      text: "edit",
      handler: handleUpdate,
      perms: ["sys:vehicle:update"],
    },
    {
      text: "delete",
      handler: handleDelete,
      perms: ["sys:vehicle:delete"],
    },
  ],
  currentRowId: "",
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  rsa: "",
  queryParams: {
    params: {
      aliasname: "" as any,
      carstate: "" as any,
      runStatus: "" as any,
      kind: "" as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  lineList: [] as any,
  processList: [] as any,
  runStatusList: [] as any,
  kindList: [] as any,
  machineList: [] as any,
  dialog: {
    title: "新增车辆",
    visible: false,
  },
  dialogVisibleDel: {
    title: "提示",
    visible: false,
  },
  rowObj: {},
  formData: {
    unitName: "",
    aliasName: "",
    machineName: "",
    state: "",
    description: "",
    type: "VEHICLE",
    machineKind: "VEHICLE",
  } as any,
  rules: {
    state: [{ required: true, message: t('label.input') + t('label.VehicleStatus'), trigger: "blur" }],
    aliasName: [{ required: true, message: t('label.input') + t('label.VehicleName'), trigger: "blur" }],
    machineName: [{ required: true, message: t('label.input') + t('label.AgvcName'), trigger: "blur" }],
    unitName: [{ required: true, message: t('label.input') + t('label.CarID'), trigger: "blur" }],
  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
});
const { queryParams, total, loading, lineList, processList, runStatusList,searchbarButtons, kindList, machineList, dialog, formData, rules, column, selectItem, currentTime, dialogTop, dialogLeft, currentRowId, buttons, colorType, operationButtons, fieldHandlers, dialogVisibleDel, rowObj,operateWidth } = toRefs(state);
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);

const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return machineList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {

  // getLineList();
  getProcessList();
  // geRunStatusList();
  getKindList();
  debouncedSubmitForm.value = _.debounce(submitForm, 300); // 300 毫秒是延迟时间  
  state.column = [
    { header: "CarID", field: "UNITNAME", hide: false },
    { header: "VehicleName", field: "ALIASNAME", hide: false },
    { header: "NetworkingStatus", field: "STATE", hide: false },
    { header: "CarryingState", field: "SUBSTATE", hide: false },
    { header: "RunningState", field: "PROCESSINGSTATE", hide: false },
    { header: "ElectricQuantity", field: "COMMENTS", hide: false },
    { header: "AgvcName", field: "MACHINENAME", hide: false },
    { header: "LastUpdatedTime", field: "LASTEVENTTIME", hide: false },
    { header: "LastUpdatedEvent", field: "LASTEVENTNAME", hide: false },
    { header: "CreationTime", field: "CREATETIME", hide: false },
    { header: "remark", field: "DESCRIPTION", hide: false },
  ];
  handleQuery();
});

// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
function SearchBtn(data) {
  queryParams.value.params.aliasname = data.value.aliasname;
  queryParams.value.params.carstate = data.value.carstate;
  handleQuery();
}
// function getLineList() {
//   let p = {
//     queryName: "GetAreaList",
//     versionCode: "V0001",
//   };
//   queryMachine(p).then((res) => {
//     state.lineList = res.data.map((item: any) => {
//       return { label: item.AREANAME, value: item.AREANAME };
//     });
//   });
// }
function getStyleDialog(data) {
  return {
    display: 'flex',
    justifyContent: data === '注册设备' ? 'space-between' : 'flex-start',
    flexWrap: 'wrap',
    margin: '0 0 0 40px',
    padding: app.colorStyle === 'light' ? '10px' : ''
  };
}
function getLanguageType(data) {
  let obj = {
    '已预约': 'HaveAlreadyReserved',
    '未预约': 'NoAppointment',
    '搬送中': 'Transfering'
  }
  return t(`label.${obj[data]}`) || data

}
function getProcessList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "VehicleState",
    },
  };

  queryMachine(p).then((res) => {
    formItemList[1].data = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
    state.processList = formItemList[1].data;
  });
}
const getClorFun = (data: any) => {
  let colorStatus = {
    Online: "vehicleinactive vehicleinfoactive-row",
    Offline: "vehicleinactive vehicleinactive2-row",
    DOWN: "vehicleinactive vehicleinactive3-row",
    RUN: "vehicleinactive vehicleinfoactive-row",
    IDLE: "vehicleinactive vehicleinactive-row",
    NOTASSIGNED: "vehicleinactive vehicleinactive2-row",
    ASSIGNED: "vehicleinactive vehicleinactive5-row",
    ASSIGNED_ENROUTE: "vehicleinactive vehicleinfoactive-row",
    Charge: "vehicleinactive vehicleinfoactive2-row"
  };

  return colorStatus[data] || data;
};
// 搬送状态
// {
// // NOTASSIGNED 未预约
// //ASSIGNED 已预约
// // ASSIGNED_ENROUTE  搬送中
// }
// 联网状态
// {
// Online  在线
// Offline 离线
// }

// 运行状态
// {
// DOWN  停机
// RUN 运行
// IDLE 空闲

// }
const getStatusText = (data: string | undefined | null): string => {
  const statusTexts = {
    'zh-cn': {
      Online: "在线",
      Offline: "离线",
      DOWN: "停机",
      RUN: "运行",
      IDLE: "空闲",
      ASSIGNED: "已预约",
      Charge: '充电',
      NOTASSIGNED: "未预约",
      ASSIGNED_ENROUTE: "搬送中",
    },
    default: {
      Online: 'Online',
      Offline: 'Offline',
      DOWN: 'DOWN',
      RUN: 'RUN',
      IDLE: 'IDLE',
      ASSIGNED: 'ASSIGNED',
      Charge: 'Charge',
      NOTASSIGNED: 'NOTASSIGNED',
      ASSIGNED_ENROUTE: 'ASSIGNED_ENROUTE',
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
// function geRunStatusList() {
//   let p = {
//     queryName: "GetEnumDefValueList",
//     versionCode: "V0001",
//     bindMap: {
//       ENUMNAME: "MachineState",
//     },
//   };
//   queryMachine(p).then((res) => {
//     state.runStatusList = res.data.map((item: any) => {
//       return { label: item.ENUMVALUE, value: item.ENUMVALUE };
//     });
//   });
// }

function getKindList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "MachineKind",
    },
  };
  queryMachine(p).then((res) => {
    state.kindList = res.data.map((item: any) => {
      return { label: item.ENUMVALUE, value: item.ENUMVALUE };
    });
  });
}

function handleQuery() {
  let p = {
    queryName: "GetVehicleList",
    versionCode: "V0001",
    bindMap: {
      STATE: isEmpty(queryParams.value.params.carstate) ? "" : queryParams.value.params.carstate,
      ALIASNAME: isEmpty(queryParams.value.params.aliasname) ? "" : queryParams.value.params.aliasname,
    },
  };

  getMachineList(p).then((res) => {
    let list = res.data || [];
    state.machineList = list;
    state.total = list.length || 0;
    // showCurrentTime();
  });
}

function resetQuery() {
  (state.queryParams.params.aliasname = ""), (state.queryParams.params.carstate = "");
  queryFormRef.value.resetFields();
  handleQuery();
}

function showCurrentTime() {
  let date = new Date();
  state.currentTime = date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate() + " " + date.getHours() + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
}

/**
 * 新增用户 dialog
 */
function handleAdd() {
  selectItem.value = undefined;
  dialog.value = {
    title: app.language === 'zh-cn' ? "注册设备" : 'RegisteredEquipment',
    visible: true,
  };
}
/**
 * 编辑用户 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title: app.language === 'zh-cn' ? "编辑设备" : 'EditingEquipment',
    visible: true,
  };
  state.selectItem = row;
}

function handleDelete(row: any) {

  if (app.colorStyle === 'light') {
    state.rowObj = row;
    state.dialogVisibleDel = {
      title: app.language === 'zh-cn' ? "提示" : 'Tips',
      visible: true,
    };
  } else {
    ElMessageBox.confirm(t('label.confirm') + t('label.delete') + t('label.car') + row.UNITNAME + "？", t('label.Tips'), {
      confirmButtonText: app.colorStyle === 'light' ? t('label.delete') : t('label.save'),
      cancelButtonText: t('label.cancel'),
      type: "warning",
      // confirmButtonClass: "ExitConfirmButton",
      cancelButtonClass: app.colorStyle === 'light' ? 'btnConfirm_delete' : '',
      confirmButtonClass: app.colorStyle === 'light' ? 'ExitConfirmButton_light' : 'ExitConfirmButton',
    })
      .then(() => {
        let ob = {
          id: row.ID,
        };
        deleteUnit(ob).then((res) => {
          ElMessage({
            message: t('label.AlreadyRemoved'),
            type: "success",
            // duration:3000
          });
          handleQuery();
        });
      })
      .catch((error) => {
        ElMessage({
          message: t('label.undeleted'),
          type: "info",
          // duration:3000
        });
        //console.log(error);
      });
  }

}

function dialogOpend() {
  formDataRef.value.resetFields();
  if (state.selectItem) {
    state.formData = {
      id: state.selectItem.ID,
      unitName: state.selectItem.UNITNAME,
      aliasName: state.selectItem.ALIASNAME,
      machineName: state.selectItem.MACHINENAME,
      state: state.selectItem.STATE,
      description: state.selectItem.DESCRIPTION,
      type: state.selectItem.TYPE,
      machineKind: state.selectItem.MACHINEKIND,
    };
  }
}

function handleClose() {
  ElMessage({
    message: t('label.undeleted'),
    type: "info",
    // duration:3000
  });
  state.dialogVisibleDel.visible = false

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
        // console.log(state.formData,'fasfasfasf')
        // 编辑
        modifyUnit(state.formData).then((res) => {
          ElMessage({
            message: t('label.HaveBeenSaved'),
            type: "success",
          });

          cancel();
          handleQuery();
        });
      } else {
        createUnit(state.formData).then((res) => {
          ElMessage({
            message: t('label.HaveAlreadyBeenCreated'),
            type: "success",
          });

          cancel();
          handleQuery();
        });
      }
    }
  });
}

function submitFormDel() {
  let ob = {
    id: state.rowObj?.ID,
  };
  deleteUnit(ob).then((res) => {
    ElMessage({
      message: t('label.AlreadyRemoved'),
      type: "success",
      // duration:3000
    });
    state.dialogVisibleDel.visible = false
    handleQuery();
  });
}
</script>

<style lang="scss">
.dialog-btn-cancel,
.btnCancel_delete {
  background-image: linear-gradient(180deg, #FFFFFF 0%, #E0E6F2 100%);
  border: 1px solid #D0D4DF;
  box-shadow: inset 0 -2px 0 0 #D0D4DF;
  border-radius: 4px;
  color: var(--btnCancel-color) !important;
}

.dialog-btn-query,
.btnConfirm_delete {
  background-image: linear-gradient(180deg, #3399FF 0%, #0067CC 100%);
  box-shadow: inset 0 -2px 0 0 #00488F;
  border-radius: 4px;

}

.vehicleManagement_select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
}

.machineManagement_vehicle {
  margin-top: 5px;
  background-color: var(--machineManagement-vehicle-bg);
}

.machineManagement .machineManagement {
  color: #fff !important;
}

.vehicleinactive {
  position: absolute;
  left: 6px;
  top: var(--active-color-top);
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

.ExitConfirmButton {
  background: red;
  color: #fff !important;
}

.ExitConfirmButton_light {
  border: 1px solid #f10d1c;
  border-radius: 4px;
  font-family: MicrosoftYaHei-Bold;
  font-size: 12px;
  color: #F0000F;
  text-align: left;
  background-color: #ffffff;

}

.ExitConfirmButton_light:hover {
  border: 1px solid #f10d1c;
}

.dialog_tip_cls {
  font-size: 14px;
  color: #333333;
  text-align: left;
  line-height: 24px;
  margin-left: 5px;
  font-weight: bold;
}
</style>
