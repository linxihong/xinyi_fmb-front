<template>
  <div class="colorManagement">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" />
    </div>
    <div class="vue-element-page-table">
      <PageTableOperate :app="app"/>
          <el-table
              :data="tableData"
              highlight-current-row
              style="width: 100%"
            >
            <template v-for="(col, index) in state.column" :key="index">
              <el-table-column v-if="!col.hide" :label="col.header" :prop="col.field" show-overflow-tooltip
                :width="col.width ? col.width : 'anto'">
              </el-table-column>
            </template>
            <el-table-column :label="$t('label.stateColor')">
                <template #default="scope">
                  <div style="display: flex; align-items: center">
                    <el-color-picker v-model="scope.row.rgb" show-alpha />
                  </div>
                </template>
            </el-table-column>
            <el-table-column :label="$t('label.operation')" align="center"
              class-name="table-operation" fixed="right" >
              <template #default="scope">
                <el-button type="primary" link
                  class="btn-text-cls" v-has-perm="['sys:stateColor:save']" @click.stop="saveStateColor(scope.row)">
                  {{ $t('label.Save') }}
                </el-button>

              </template>
            </el-table-column>
          </el-table>

    </div>

  </div>
</template>

<script lang="ts">
export default {
  name: "colorManagement",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable, ElRow } from "element-plus";
import { queryMachine, getMachineList, createMachine, editMachine, deleteMachine, storageInfo } from "@/api/machine.js";
import { queryList, updateMachineStateColor } from "@/api/color.js";
import { isEmpty, getTableMaxHeight } from "@/utils/common";
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../components/form/formItem/CustomTable.vue";
import { ElMessage } from "element-plus";
import { useI18n } from 'vue-i18n'
import useStore from "@/store";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确
import i18n from '@/lang/index';


const { app } = useStore();
const topArea = ref(null);
const { t } = useI18n()
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));

const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const formItemList = [
  {
    label: "kind",
    param: "kind",
    type: "select",
    data: [],
    span: 3,
  },
  {
    label: "stateCategory",
    param: "stateCategory",
    type: "select",
    data: [],
    span: 3,
  },
];

const tableData = ref([]);
const curModel = ref("");
const curStateName = ref("");

const state = reactive({
  // 映射的字段
  dialogVisibleDel: {
    title: "提示",
    visible: false,
  },
  rowObj: {},
  fieldHandlers: [],
  // 表格操作那一行 --按钮配置数组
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
      kind: "" as any,
      stateCategory: "" as any,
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
    title: "新增设备",
    visible: false,
  },
  formData: {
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
    productLineCode: [{ required: true, message: t('label.PleaseSelect') + t('label.ProductionLine'), trigger: "blur" }],
    subProductLineCode: [{ required: true, message: t('label.PleaseSelect') + t('label.DaughterProductionLine'), trigger: "blur" }],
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
const { queryParams, total, loading, lineList, processList, runStatusList, kindList, machineList, dialog, formData, rules, column, selectItem, currentTime, dialogVisible, seatList, formData2, arrList, emchineData, storageStatus, dialogTop, dialogLeft, buttons, operationButtons, fieldHandlers, dialogVisibleDel, rowObj } = toRefs(state);

onMounted(() => {
  getKindList();
  getStateNameList();
  state.column = [
    { header: i18n.global.t("label.kind"), field: "MODELNAME", hide: false },
    { header: i18n.global.t("label.stateCategory"), field: "STATENAME", hide: false },
    { header: i18n.global.t("label.stateValue"), field: "STATEVALUE", hide: false },
  ];

  // handleQuery();
});
function onTransModerChange(val) {
  if (val === "Storage") {
    state.storageStatus = true;
  } else {
    state.storageStatus = false;
  }
}
// 更新列
// function handleUpdateList(col: any) {
//   state.column = col;
// }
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
// function onDeviceBindChange(value) {
//   getProcessList(value)
// }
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

function getKindList() {

  let p = {
    queryName: "GetStateColorModelList",
    versionCode: "V0001",
  };
  queryList(p).then((res) => {
    formItemList[0].data = res.data.map((item: any) => {
      return { label: item.MODELNAME, value: item.MODELNAME };
    });
    state.kindList = formItemList[0].data;
  });
  console.log('formItemList:',formItemList)
}

function getStateNameList() {
  let p = {
    queryName: "GetStateColorStateNameList",
    versionCode: "V0001",
  };
  queryList(p).then((res) => {
    formItemList[1].data = res.data.map((item: any) => {
      return { label: item.STATENAME, value: item.STATENAME };
    });
    state.kindList = formItemList[1].data;
  });
  console.log('formItemList:',formItemList)
}

// function getProcessList(data) {
//   let p = {
//     queryName: "GetSubProductLineList",
//     versionCode: "V0001",
//     bindMap: {
//       PRODUCTLINECODE: data ? data : '',
//     },
//   };
//
//   queryMachine(p).then((res) => {
//     let dataList = res.data || [];
//     formItemList[1].data = dataList.map((item: any) => {
//       return { label: item.SUBPRODUCTLINE, value: item.SUBPRODUCTLINECODE };
//     });
//     state.processList = formItemList[1].data;
//   });
// }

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

function SearchBtn(data: any) {
  queryParams.value.params.kind = data.value.kind;
  queryParams.value.params.stateCategory = data.value.stateCategory;
  queryStateColorList();
}

function resetQuery() {
  state.queryParams.params = {};
  queryFormRef.value.resetFields();
  queryStateColorList();
}

function queryStateColorList(){
  let p = {
    queryName: "GetStateColorList",
    versionCode: "V0001",
    bindMap: {
      MODELNAME: isEmpty(queryParams.value.params.kind) ? "" : queryParams.value.params.kind,
      STATENAME: isEmpty(queryParams.value.params.stateCategory) ? "" : queryParams.value.params.stateCategory,
    },
  };
  queryList(p).then((res) => {
    tableData.value = res.data
    createRGBData();
  });
}

const createRGBData = ()=>{
  tableData.value.forEach((item:any)=>{
    var red = item.RED;
    var green = item.GREEN;
    var blue = item.BLUE;
    item.rgb = `rgb(${red},${green},${blue})`;
  })
}

const saveStateColor = async(data :any)=>{
  console.log("data:", data)
  var matches = data.rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  var r = parseInt(matches[1], 10);
  var g = parseInt(matches[2], 10);
  var b = parseInt(matches[3], 10);

  updateMachineStateColor({
    id : data.ID,
    modelName : data.MODELNAME,
    stateName : data.STATENAME,
    stateValue : data.STATEVALUE,
    figureTarget : data.FIGURETARGET,
    imageFileName : data.IMAGEFILENAME,
    description : data.DESCRIPTION,
    red : r,
    green : g,
    blue : b
  });
}
</script>

<style lang="scss">
// @import "./index.scss";
.colorManagement_select_cls_dialog {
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

.colorManagement {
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
