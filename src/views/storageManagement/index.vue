<template>
  <div class="machine_Management">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons"/>
    </div>
    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app" :operateWidth="operateWidth"/>
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :selection="selection" @handleRowClick="handleRowClick"
        @handleSelectionChange="handleSelectionChange" :loading="loading" :total="total" :queryParams="queryParams"
        :operationButtons="operationButtons" @update-row="handleUpdate" @delete-row="handleDelete"
        :tableMaxHeight="tableMaxHeight" :fieldHandlers="fieldHandlers" />
    </div>
    <!--  新增或编辑  -->

    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
      class="div_dialog2" :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <!-- 选择设备种类的时候 如果是存储设备 显示最大容量 最大水位限值 最小水位限值-->
        <div style="display: flex; justify-content: flex-start; flex-wrap: wrap">
          <el-form-item label="设备种类" prop="machineKind" style="margin-left: 40px">
            <el-select clearable filterable v-model="formData.machineKind" size="small" @change="onTransModerChange"
              class="machineManagement_select_cls_dialog" disabled>
              <el-option v-for="item in kindList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="产线" prop="productLineCode" style="margin-left: 20px">
            <el-select clearable filterable v-model="formData.productLineCode" size="small"
              class="machineManagement_select_cls_dialog" @change="onDeviceBindChange">
              <el-option v-for="item in lineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="子产线" prop="subProductLineCode" style="margin-left: 20px">
            <el-select clearable filterable v-model="formData.subProductLineCode" size="small"
              class="machineManagement_select_cls_dialog">
              <el-option v-for="item in processList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="设备编码" prop="machineName" style="margin-left: 40px">
            <el-input v-model="formData.machineName" placeholder="请输入设备编码"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item label="设备名称" prop="aliasName" style="margin-left: 20px">
            <el-input v-model="formData.aliasName" placeholder="请输入设备名称" class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item label="区域编码" prop="zonename" style="margin-left: 20px">
            <el-input v-model="formData.zonename" placeholder="请输入区域编码" class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item label="区域名称" prop="description" style="margin-left: 40px">
            <el-input v-model="formData.description" placeholder="请输入区域名称"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item label="最大容量" prop="maxCapacity" style="margin-left: 20px">
            <el-input-number v-model="formData.maxCapacity" placeholder="请输入最大容量" style="width: 100%"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item label="最大水位限值" prop="highWaterMark" style="margin-left: 32px">
            <el-input-number v-model="formData.highWaterMark" placeholder="请输入最大水位限值" style="width: 100%"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item label="最小水位限值" prop="lowWaterMark" style="margin-left: 42px">
            <el-input-number v-model="formData.lowWaterMark" placeholder="请输入最小水位限值" style="width: 100%"
              class="machineManagement_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>

      <template #footer>
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </template>
    </el-dialog>
    <!--  存储设备弹框-->
    <dialogStocker :dialogVisible="dialogVisible" :CoordinateData="CoordinateData" :kindList="kindList"
      :arrList="arrList" :emchineData="emchineData" @cancels="cancels" @refresh="refresh" @handleClose="handleClose"
      :app="app">
    </dialogStocker>
  </div>
</template>

<script lang="ts">
export default {
  name: "storageManagement",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable, ElRow } from "element-plus";
import { queryMachine, getMachineList, createMachine, editMachine, deleteMachine, storageInfo, sendInventoryDataToMes } from "@/api/machine.js";
import { isEmpty, getTableMaxHeight } from "@/utils/common";
import dialogStocker from "./dialogStocker.vue";
import { ElMessage } from "element-plus";
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../components/form/formItem/CustomTable.vue";
import useStore from "@/store";
const { app } = useStore();
const topArea = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));

const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const formItemList = [
  {
    label: "ProductionLine",
    param: "productline",
    type: "select",
    // width: 200,
    data: [],
    span: 4,
  },
  {
    label: "DeviceName",
    param: "aliasname",
    type: "input",
    // width: 200,
    span: 3,
  },
  {
    label: "DeviceCoding",
    param: "machinename",
    type: "input",
    // width: 200,
    span: 3,
  },
];
const state = reactive({
  operateWidth:'98%',
  selection: false,
  fieldHandlers: [],
  buttons: [
    // {
    //   type: "Synchronization",
    //   buttonType: "",
    //   text: "SynctoMES",
    //   // iconClass: "el-icon-success",
    //   onClick: handleSynchronization,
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
      perms: ["sys:storage:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:storage:reset"],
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
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  lineList: [] as any,
  processList: [] as any,
  kindList: [] as any,
  machineList: [] as any,
  dialog: {
    title: "新增设备",
    visible: false,
  },
  formData: {
    machineKind: "Storage",
    vendor: "",
    factoryName: "JJJ",
    machineName: "",
    aliasName: "",
    highWaterMark: null,
    lowWaterMark: null,
    maxCapacity: null,
    subProductLineCode: "",
    productLineCode: "",
    zonename: "",
    description: "",
  } as any,
  rules: {
    //   machineKind: [{ required: true, message: "请选择设备种类", trigger: "blur" }],
    productLineCode: [{ required: true, message: "请选择产线", trigger: "blur" }],
    subProductLineCode: [{ required: true, message: "请选择子产线", trigger: "blur" }],
    machineName: [{ required: true, message: "请输入设备编码", trigger: "blur" }],
    aliasName: [{ required: true, message: "请输入设备名称", trigger: "blur" }],
    zonename: [{ required: true, message: "请输入区域编码", trigger: "blur" }],
    description: [{ required: true, message: "请输入区域名称", trigger: "blur" }],
  },
  column: [] as any,
  multiSelection: [] as any,
  selectItem: undefined as any,
  currentTime: "",
  CoordinateData: {},
  dialogVisible: {
    title: "详情",
    visible: false,
  },
  storageStatus: false,
});
const { queryParams, total, loading, lineList, processList, searchbarButtons, multiSelection, kindList, machineList, dialog, formData, rules, column, selectItem, currentTime, dialogVisible, seatList, CoordinateData, arrList, emchineData, storageStatus, dialogTop, dialogLeft, buttons, operationButtons, fieldHandlers, selection,operateWidth } = toRefs(state);
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);

const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return machineList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getLineList();
  getProcessList(null);
  getKindList();

  state.column = [
    { header: "ParkName", field: "PARK", hide: false },
    { header: "estate", field: "INDUSTRY", hide: false },
    { header: "workshop", field: "DEPARTMENT", hide: false },
    { header: "ProductionLine", field: "PRODUCTLINE", hide: false },
    { header: "DeviceName", field: "ALIASNAME", hide: false },
    { header: "DeviceCoding", field: "MACHINENAME", hide: false },
    { header: "RegionName", field: "ZONE_DESC", hide: false },
    { header: "AreaCoding", field: "ZONENAME", hide: false },
    { header: "NumberofStorageLocations", field: "ZONECAPACITY", hide: false },
  ];
  handleQuery();
});
function onTransModerChange(val) {
  if (val === "Storage") {
    state.storageStatus = true;
  } else {
    state.storageStatus = false;
  }
}
function handleSynchronization() {
  if (state.multiSelection && state.multiSelection.length === 0) {
    ElMessage({
      message: "请选择暂存仓",
      type: "warning",
    });
    return;
  }
  let p = {
    machineName: state.multiSelection[0]?.MACHINENAME || "",
    zoneName: state.multiSelection[0]?.ZONENAME || "",
  };

  sendInventoryDataToMes(p).then((res) => {
    if (res && res?.code === "0") {
      ElMessage({
        message: "同步完成",
        type: "success",
      });
      handleQuery();
    }
  });
}
const handleSelectionChange = (val: any) => {
  state.multiSelection = val;
};
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
function handleRowClick(row, column, event) {
  // 存储设备
  // if (row.MACHINEKIND === "Storage") {
  // state.CoordinateData.name = row.ALIASNAME;
  state.dialogVisible = {
    title: app.language === 'zh-cn' ? "详情" : 'details',
    visible: true,
  };
  state.arrList = [];
  getEmachineDeatil(row);
  // }
  return;
}
function onDeviceBindChange(value) {
  getProcessList(value);
}
function getEmachineDeatil(data) {
  state.emchineData = data;
  let p = {
    machineName: data.MACHINENAME,
    zoneName: data.ZONENAME,
  };

  storageInfo(p).then((res) => {
    state.CoordinateData = res.data || {};
    let dataList = res.data?.list || [];
    state.arrList = dataList || [];
  });
}

function getLineList() {
  let p = {
    queryName: "GetProductLineList",
    versionCode: "V0001",
  };
  queryMachine(p).then((res) => {
    formItemList[0].data = res.data.map((item: any) => {
      return { label: item.PRODUCTLINE, value: item.PRODUCTLINECODE };
    });
    state.kindList = formItemList[0].data;
  });
}

function getProcessList(data) {
  let p = {
    queryName: "GetSubProductLineList",
    versionCode: "V0001",
    bindMap: {
      PRODUCTLINECODE: data ? data : "",
    },
  };

  queryMachine(p).then((res) => {
    let dataList = res.data || [];
    state.processList = dataList.map((item: any) => {
      return { label: item.SUBPRODUCTLINE, value: item.SUBPRODUCTLINECODE };
    });
  });
}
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
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
  });
}

function handleQuery() {
  let p = {
    queryName: "GetStorageList",
    versionCode: "V0001",
    bindMap: {
      PRODUCTLINE: isEmpty(queryParams.value.params.productline) ? "" : queryParams.value.params.productline,
      ALIASNAME: isEmpty(queryParams.value.params.aliasname) ? "" : queryParams.value.params.aliasname,
      MACHINENAME: isEmpty(queryParams.value.params.machinename) ? "" : queryParams.value.params.machinename,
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
  queryParams.value.params.machinename = data.value.machinename;
  queryParams.value.params.aliasname = data.value.aliasname;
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
    title: "新增设备",
    visible: true,
  };
}
/**
 * 编辑用户 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title: "编辑设备",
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
      };

      deleteMachine(p).then((res) => {
        ElMessage({
          message: "已删除",
          type: "success",
        });
        handleQuery();
      });
    })
    .catch((error) => {
      //console.log(error);
    });
}

function dialogOpend() {
  formDataRef.value.resetFields();
  if (state.selectItem) {
    const { ID, MACHINEKIND, VENDOR, FACTORYNAME, MACHINENAME, HIGHWATERMARK, LOWWATERMARK, SUBPRODUCTLINECODE, PRODUCTLINECODE, ALIASNAME, ZONENAME, ZONE_DESC } = state.selectItem;
    state.formData = {
      id: ID,
      machineKind: MACHINEKIND,
      vendor: VENDOR,
      factoryName: FACTORYNAME,
      machineName: MACHINENAME,
      highWaterMark: HIGHWATERMARK,
      lowWaterMark: LOWWATERMARK,
      subProductLineCode: SUBPRODUCTLINECODE,
      productLineCode: PRODUCTLINECODE,
      aliasName: ALIASNAME,
      zonename: ZONENAME,
      description: ZONE_DESC,
    };
  }
}
/**
 * 取消关闭弹窗
 */
function cancel() {
  state.formData = {};
  state.dialog.visible = false;
}
function cancels(status: boolean) {
  state.dialogVisible.visible = status;
  state.arrList = [];
  state.CoordinateData = {};
}
// 刷新
function refresh(data) {
  getEmachineDeatil(data);
}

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
            message: "已保存",
            type: "success",
          });

          cancel();
          handleQuery();
        });
      } else {
        createMachine(state.formData).then((res) => {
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
function handleClose(data) {
  state.dialogVisible.visible = data;
  state.arrList = [];
  state.formData = {};
}
</script>

<style lang="scss">
@import "./index.scss";

.machineManagement_select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
}

// 改变弹框按钮 颜色
.ExitConfirmButton {
  background: red;
  color: #fff !important;
}

.el-dialog-div .el-dialog {
  height: 637px !important;
}

.machine_Management {
  margin-top: 5px;
}

.descriptions_cls1 {
  height: 130px;
}

.descriptions_cls2 {
  margin-top: 88px;
  height: 100px;
}

.machineManagement .machineManagement {
  color: #fff !important;
}

.emp_Cls {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}
</style>