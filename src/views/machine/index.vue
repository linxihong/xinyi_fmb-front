<template>
  <div class="machineManagement">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons" @ChangeProductLine="ChangeProductLine" @onDeviceBindChangeWork="onDeviceBindChangeWork" />
    </div>
    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :app="app" :operateWidth="operateWidth" />
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total"
        :queryParams="queryParams" :operationButtons="operationButtons" @update-row="handleUpdate" @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight"
        :fieldHandlers="fieldHandlers" />
    </div>
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
      class="div_dialog2" :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content:flex-start; flex-wrap: wrap;margin: 0 0 0 19px;"
          class="dialog_div_cls">
          <el-form-item label="车间" prop="workshop" >
            <el-select clearable filterable v-model="formData.workshop" size="small" @change="onkindListChange"  class="machineManagement_select_cls_dialog">
              <el-option v-for="item in kindList" :key="item.value" :label="item.label" :value="item.value"  />
            </el-select>
          </el-form-item> 
          <el-form-item :label="$t('label.ProductionLine')" prop="productLineCode">
            <el-select clearable filterable v-model="formData.productLineCode" size="small"
              class="machineManagement_select_cls_dialog" @change="onDeviceBindChange" @clear="handleClear">
              <el-option v-for="item in lineListI" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DaughterProductionLine')" prop="subProductLineCode">
            <el-select clearable filterable v-model="formData.subProductLineCode" size="small"
              class="machineManagement_select_cls_dialog">
              <el-option v-for="item in processListI" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DeviceCoding')" prop="machineName">
            <el-input v-model="formData.machineName" :placeholder="$t('label.input') + $t('label.DeviceCoding')"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <!-- <el-form-item label="工厂名称" prop="factoryName" style="margin-left: 20px">
            <el-input v-model="formData.factoryName" placeholder="请输入工厂名称" class="machineManagement_select_cls_dialog" />
          </el-form-item> -->
          <el-form-item :label="$t('label.supplier')" prop="vendor">
            <el-input v-model="formData.vendor" :placeholder="$t('label.input') + $t('label.supplier')"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.DeviceName')" prop="aliasName">
            <el-input v-model="formData.aliasName" :placeholder="$t('label.input') + $t('label.DeviceName')"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item label="最大容量" prop="maxCapacity" v-if="storageStatus" style="margin-left: 40px">
            <el-input-number v-model="formData.maxCapacity" placeholder="请输入最大容量" style="width: 100%"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item label="最大水位限值" prop="highWaterMark" v-if="storageStatus" style="margin-left: 32px">
            <el-input-number v-model="formData.highWaterMark" placeholder="请输入最大水位限值" style="width: 100%"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item label="最小水位限值" prop="lowWaterMark" v-if="storageStatus" style="margin-left: 22px">
            <el-input-number v-model="formData.lowWaterMark" placeholder="请输入最小水位限值" style="width: 100%"
              class="machineManagement_select_cls_dialog" />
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
        state.rowObj.MACHINENAME + "？" }}</div>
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
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable, ElRow, ElLoading } from "element-plus";
import { queryMachine, getMachineList, createMachine, editMachine, deleteMachine, storageInfo, sendIotMachineData, exportApi } from "@/api/machine.js";
import { isEmpty, getTableMaxHeight } from "@/utils/common";
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../components/form/formItem/CustomTable.vue";
import { ElMessage } from "element-plus";
import { useI18n } from 'vue-i18n'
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
    label: "DEPARTMENT",
    param: "workshop",
    type: "selectFunWork",
    data: [],
    span: 3,
  },
  {
    label: "ProductionLine",
    param: "productline",
    type: "SelectProductLine",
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
  {
    label: "DeviceName",
    param: "aliasname",
    type: "input",
    span: 3,
  },
  {
    label: "DeviceCoding",
    param: "machinename",
    type: "input",
    span: 3,
  },
 

];
const state = reactive({
  // 映射的字段
  operateWidth: '94%',
  dialogVisibleDel: {
    title: "提示",
    visible: false,
  },
  rowObj: {},
  searchbarButtons:[
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:machine:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:machine:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  fieldHandlers: [],
  buttons: [
    {
      type: "Synchronization",
      buttonType: "",
      text: "SynchronizingDeviceInformation",
      perms: ["sys:machine:information"],
      // iconClass: "el-icon-success",
      onClick: handleSynchronization,
    },
    {
      type: "add",
      buttonType: "",
      text: "create",
      perms: ["sys:machine:add"],
      // iconClass: "el-icon-success",
      onClick: handleAdd,
    },
    {
      type: "settings",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [
    {
      text: "edit",
      handler: handleUpdate,
      perms: ["sys:machine:update"],
    },
    {
      text: "delete",
      handler: handleDelete,
      perms: ["sys:machine:delete"],
    },
  ],
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  // 页面渲染的数据
  seatList: [],
  // 后端返回的数据
  arrList: [],
  rsa: "",
  emchineData: {},
  queryParams: {
    params: {
      productline: "" as any,
      machinekind: "" as any,
      aliasname: "" as any,
      machinename: "" as any,
      subproductlinecode: "" as any,
      productlinecode: "" as any,
      workshop: "" as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  lineList: [] as any,
  lineListI: [] as any,
  processList: [] as any,
  processListI: [] as any,
  runStatusList: [] as any,
  kindList: [] as any,
  machineList: [] as any,
  dialog: {
    title: "新增设备",
    visible: false,
  },
  formData: {
    workshop:"",
    machineKind: "",
    vendor: "",
    factoryName: "JJJ",
    machineName: "",
    aliasName: "",
    highWaterMark: null,
    lowWaterMark: null,
    maxCapacity: null,
    subProductLineCode: "",
    productLineCode: ""
  } as any,
  rules: {
    // machineKind: [{ required: true, message: "请选择设备种类", trigger: "blur" }],
    productLineCode: [{ validator: validateNotEmptyString, trigger: "blur" }],
    subProductLineCode: [{ validator: validateNotEmptProductionLine, trigger: "blur" }],
    machineName: [{ required: true, message: t('label.input') + t('label.DeviceCoding'), trigger: "blur" }],
  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
  formData2: {},
  dialogVisible: {
    title: "详情",
    visible: false,
  },
  storageStatus: false,
});
const { queryParams, total, loading, lineList, lineListI,processList,processListI, kindList, machineList, dialog, formData, rules, column, selectItem, currentTime, dialogVisible, seatList, formData2, arrList, emchineData, storageStatus, dialogTop, dialogLeft, buttons, operationButtons, fieldHandlers, dialogVisibleDel, rowObj, operateWidth, searchbarButtons } = toRefs(state);
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);
const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return machineList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getLineList();
  getGetDepartment();
  GetSubProductLineList();
  // getProcessList(null);
  // geRunStatusList();
  //getKindList();
  debouncedSubmitForm.value = _.debounce(submitForm, 300); // 300 毫秒是延迟时间 
  state.column = [
    { header: "ParkName", field: "PARK", hide: false },
    { header: "estate", field: "INDUSTRY", hide: false },
    { header: "workshop", field: "DEPARTMENT", hide: false },
    { header: "ProductionLine", field: "PRODUCTLINE", hide: false },
    { header: "DaughterProductionLine", field: "SUBPRODUCTLINE", hide: false },
    { header: "DeviceName", field: "ALIASNAME", hide: false },
    { header: "DeviceCoding", field: "MACHINENAME", hide: false },
    { header: "TypeOfEquipment", field: "KIND_DESC", hide: false },
    // { header: "产线", field: "AREANAME", hide: false },
    // { header: "所属工艺段", field: "BAYNAME", hide: false },
  ];
  handleQuery();
});
// function onTransModerChange(val) {
//   if (val === "Storage") {
//     state.storageStatus = true;
//   } else {
//     state.storageStatus = false;
//   }
// }
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}

function ChangeProductLine(value:any){
  if(!value){
    formItemList[2].data=[]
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
    formItemList[2].data = dataList.map((item: any) => {
      return { label: item.SUBPRODUCTLINE, value: item.SUBPRODUCTLINECODE };
    });
  });
}

function onkindListChange(value:any){
  state.formData.productLineCode = ""
  state.lineListI = []
  state.formData.subProductLineCode = ""
  state.processListI = []
  if(value){
    let p = {
    queryName: "GetProductLineList",
    versionCode: "V0002",
    bindMap: {
      DEPARTMENT: value
    }
  };

  var list = []
  queryMachine(p).then((res) => {
    list = res.data.map((item: any) => {
      return { label: item.PRODUCTLINE, value: item.PRODUCTLINECODE };
    });
    state.lineListI = list
    
  });

  let obj = {
    queryName: "GetSubProductLineList",
    versionCode: "V0002",
    bindMap: {
      DEPARTMENT: state.formData.workshop,
      PRODUCTLINE: state.formData.productlinecode ?  state.formData.productlinecode : "",
    }
  };
  var list2 = []
  queryMachine(obj).then((res) => {
    list2 = res.data.map((item: any) => {
      return { label: item.SUBPRODUCTLINE, value: item.SUBPRODUCTLINECODE };
    });
    state.processListI = list2
    
  });
}
}

function onDeviceBindChangeWork(value:any){
  if(value){
    let p = {
    queryName: "GetProductLineList",
    versionCode: "V0002",
    bindMap: {
      DEPARTMENT: value.workshop
    }
  };
  formItemList[1].data = []
  queryMachine(p).then((res) => {
    formItemList[1].data = res.data.map((item: any) => {
      return { label: item.PRODUCTLINE, value: item.PRODUCTLINECODE };
    });
    state.lineList = formItemList[1].data;
  });

  let obj = {
    queryName: "GetSubProductLineList",
    versionCode: "V0002",
    bindMap: {
      DEPARTMENT: value.workshop,
      PRODUCTLINE: value.productlinecode,
    }
  };
  formItemList[2].data = []
  queryMachine(obj).then((res) => {
    formItemList[2].data = res.data.map((item: any) => {
      return { label: item.SUBPRODUCTLINE, value: item.SUBPRODUCTLINECODE };
    });
    state.lineList = formItemList[2].data;
  });

  }
}
// function handleRowClick(row, column, event) {
//   // 存储设备
//   if (row.MACHINEKIND === "Storage") {
//     // state.formData2.name = row.ALIASNAME;
//     state.dialogVisible = {
//       title: "详情",
//       visible: true,
//     };
//     state.arrList = [];
//     getEmachineDeatil(row);
//   }
//   return;
// }
function validateNotEmptyString(rule, value, callback) {
  if (!state.formData.productLineCode) {
    callback(new Error(t('label.PleaseSelect') + t('label.ProductionLine')));
  } else {
    callback();
  }
}
function validateNotEmptProductionLine(rule, value, callback) {
  if (!state.formData.subProductLineCode) {
    callback(new Error(t('label.PleaseSelect') + t('label.DaughterProductionLine')));
  } else {
    callback();
  }
}
function onDeviceBindChange(value) {
  getProcessList(value)
}
// function getEmachineDeatil(data) {
//   state.emchineData = data;
//   let p = {
//     machineName: data.MACHINENAME,
//     zoneName: data.ZONENAME,
//   };

//   storageInfo(p).then((res) => {
//     state.formData2 = res.data || {};
//     let dataList = res.data?.list || [];
//     state.arrList = dataList || [];
//   });
// }
function handleSynchronization() {

  ElMessageBox.confirm(t('label.confirm') + t('label.SynchronizingDeviceInformation') + "？", t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    // confirmButtonClass: "ExitConfirmButton",
  })
    .then(() => {
      let loading = undefined as any;
      loading = ElLoading.service({
        lock: true,
        text: "数据加载中，请耐心等候",
        background: "rgba(0, 0, 0, 0.7)",
      });
      sendIotMachineData().then((res) => {
        if (res.code === '0') {
          loading?.close();
          ElMessage({
            message: t('label.SynchronizationSucceeded'),
            type: "success",
          });
          handleQuery();
        }
      });
    })
    .catch((error) => {

    });

}

function getLineList() {
  let p = {
    queryName: "GetProductLineList",
    versionCode: "V0002",
  };
  queryMachine(p).then((res) => {
    formItemList[1].data = res.data.map((item: any) => {
      return { label: item.PRODUCTLINE, value: item.PRODUCTLINECODE };
    });
    state.lineList = formItemList[1].data;
  });
}

function getGetDepartment(){
  let p = {
    queryName: "GetDepartment",
    versionCode: "V0001",
  };
  queryMachine(p).then((res) => {
    formItemList[0].data = res.data.map((item: any) => {
      return { label: item.DEPARTMENT, value: item.DEPARTMENTCODE };
    });
    state.lineList = formItemList[0].data;
  });
}

function getGetDepartmentI(){
  var list = []
  let p = {
    queryName: "GetDepartment",
    versionCode: "V0001",
  };
  queryMachine(p).then((res) => {
    list = res.data.map((item: any) => {
      return { label: item.DEPARTMENT, value: item.DEPARTMENTCODE };
    });
    state.kindList = list
  });
}

function GetSubProductLineList() {
  let p = {
    queryName: "GetSubProductLineList",
    versionCode: "V0002",
  };
  queryMachine(p).then((res) => {
    formItemList[2].data = res.data.map((item: any) => {
      return { label: item.SUBPRODUCTLINE, value: item.SUBPRODUCTLINECODE };
    });
    state.lineList = formItemList[2].data;
  });
}

function getProcessList(value) {
  state.formData.subProductLineCode = ""
  state.processListI = []
  if(!value){
    state.formData.subProductLineCode = ""
    state.processListI = []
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
    state.processListI = dataList.map((item: any) => {
      return { label: item.SUBPRODUCTLINE, value: item.SUBPRODUCTLINECODE };
    });
  });
}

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

// function getKindList() {
//   let p = {
//     queryName: "GetEnumDefValueList",
//     versionCode: "V0001",
//     bindMap: {
//       ENUMNAME: "MachineKind",
//     },
//   };
//   queryMachine(p).then((res) => {
//     state.kindList = res.data.map((item: any) => {
//       return { label: item.DESCRIPTION, value: item.ENUMVALUE };
//     });
//   });
// }

function handleQuery() {
  let p = {
    queryName: "GetMachineList",
    versionCode: "V0001",
    bindMap: {
      PRODUCTLINE: isEmpty(queryParams.value.params.productline) ? "" : queryParams.value.params.productline,
      MACHINEKIND: isEmpty(queryParams.value.params.machinekind) ? "" : queryParams.value.params.machinekind,
      ALIASNAME: isEmpty(queryParams.value.params.aliasname) ? "" : queryParams.value.params.aliasname,
      MACHINENAME: isEmpty(queryParams.value.params.machinename) ? "" : queryParams.value.params.machinename,
      SUBPRODUCTLINECODE: isEmpty(queryParams.value.params.subproductlinecode) ? "" : queryParams.value.params.subproductlinecode,
      DEPARTMENT: isEmpty(queryParams.value.params.workshop) ? "" : queryParams.value.params.workshop,
    },
  };
  getMachineList(p).then((res) => {
    let list = res.data || [];
    state.machineList = list;
    state.total = list.length || 0;
    showCurrentTime();
  });
}
function SearchBtn(data: any) {
  queryParams.value.params.productline = data.value.productline;
  queryParams.value.params.machinekind = data.value.machinekind;
  queryParams.value.params.machinename = data.value.machinename;
  queryParams.value.params.aliasname = data.value.aliasname;
  queryParams.value.params.subproductlinecode = data.value.subproductlinecode;
  queryParams.value.params.workshop = data.value.workshop;
  handleQuery();
}
function resetQuery() {
  state.queryParams.params = {};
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
    title: app.language === 'zh-cn' ? "新增设备" : 'New equipment',
    visible: true,
  };
  getGetDepartmentI()
}
/**
 * 编辑用户 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title: app.language === 'zh-cn' ? "编辑设备" : 'Editing equipment',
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
    ElMessageBox.confirm(t('label.confirm') + t('label.delete') + row.MACHINENAME + "？", t('label.Tips'), {
      confirmButtonText: app.colorStyle === 'light' ? t('label.delete') : t('label.save'),
      cancelButtonText: t('label.cancel'),
      type: "warning",
      cancelButtonClass: app.colorStyle === 'light' ? 'btnConfirm_delete' : '',
      confirmButtonClass: app.colorStyle === 'light' ? 'ExitConfirmButton_light' : 'ExitConfirmButton',
    })
      .then(() => {
        let data = toRaw(row);
        let p = {
          id: data.ID,
        };

        deleteMachine(p).then((res) => {
          ElMessage({
            message: t('label.AlreadyRemoved'),
            type: "success",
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
    state.lineListI = []
    state.processListI = []
    state.kindList = []
    var lineListIObj = {
      label: state.selectItem.PRODUCTLINE, value: state.selectItem.PRODUCTLINECODE
    }

    state.lineListI.push(lineListIObj)

    var processListIObj = {
      label: state.selectItem.SUBPRODUCTLINE, value: state.selectItem.SUBPRODUCTLINECODE
    }
    state.processListI.push(processListIObj)

    var kindListObj = {
      label: state.selectItem.DEPARTMENT, value: state.selectItem.DEPARTMENTCODE
    }
    state.kindList.push(kindListObj)

    state.formData = {
      id: state.selectItem.ID,
      machineKind: state.selectItem.MACHINEKIND,
      workshop:state.selectItem.DEPARTMENTCODE,
      vendor: state.selectItem.VENDOR,
      factoryName: state.selectItem.FACTORYNAME,
      machineName: state.selectItem.MACHINENAME,
      highWaterMark: state.selectItem.HIGHWATERMARK,
      lowWaterMark: state.selectItem.LOWWATERMARK,
      subProductLineCode: state.selectItem.SUBPRODUCTLINECODE,
      productLineCode: state.selectItem.PRODUCTLINECODE,
      aliasName: state.selectItem.ALIASNAME,

      

    };
  }else{
    state.lineListI = []
    state.processListI = []
  }
}
/**
 * 取消关闭弹窗
 */
function cancel() {
  state.formData = {};
  state.dialog.visible = false;
  state.processList = []
}
function cancels(status: boolean) {
  state.dialogVisible.visible = status;
  state.arrList = [];
  state.formData2 = {};
}
// 刷新
// function refresh(data) {
//   getEmachineDeatil(data);
// }

/**
 * 保存
 */
function submitForm() {
  formDataRef.value.validate((isValid: boolean) => {
    if (isValid) {
      if (state.selectItem) {
        // 编辑
        editMachine(state.formData).then((res) => {
          ElMessage({
            message: t('label.HaveBeenSaved'),
            type: "success",
          });

          cancel();
          handleQuery();
        });
      } else {
        createMachine(state.formData).then((res) => {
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
// function handleClose(data) {
//   state.dialogVisible.visible = data;
//   state.arrList = [];
//   state.formData = {};
// }
function handleClose() {
  ElMessage({
    message: t('label.undeleted'),
    type: "info",
    // duration:3000
  });
  state.dialogVisibleDel.visible = false

}
function submitFormDel() {
  let p = {
    id: state.rowObj.ID,
  };

  deleteMachine(p).then((res) => {
    ElMessage({
      message: t('label.AlreadyRemoved'),
      type: "success",
    });
    state.dialogVisibleDel.visible = false
    handleQuery();
  });
}

function handleClear() {
  state.formData.productLineCode = ''
  state.formData.subProductLineCode = ''
  state.processList = []
}
</script>

<style lang="scss">
// @import "./index.scss";
.machineManagement_select_cls_dialog {
  width: 220px;
  margin: 20px 55px 10px 0;
}

// 改变弹框按钮 颜色
.ExitConfirmButton {
  background: red;
  color: #fff !important;
}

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

.el-dialog-div .el-dialog {
  height: 800px !important;
}

.machineManagement {
  margin-top: 10px;
}

.dialog_cls .el-dialog__body {
  height: 720px !important;
  // background-color: #fff !important;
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

.dialog_div_cls {
  // padding:var(--dialog-div-padding) !important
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
