<template>
  <div class="parameter_Management">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons" />
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :app="app" :operateWidth="operateWidth" />
      <!-- <CustomTable :tableData="tableData()" :column="column" :loading="loading" :total="total"
        :getStatusText="getStatusText" :queryParams="queryParams" :operationButtons="operationButtons"
        @update-row="handleUpdate" @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight"
        :fieldHandlers="fieldHandlers" /> -->
      <el-table ref="customTable" border v-loading="loading" stripe :data="parameterList" highlight-current-row row-key="id"
        :style="{ width: '100%', height: tableMaxHeight + 'px' }"
        @selection-change="handleSelectionChange">
        <el-table-column :label="$t('label.serialNo')" type="index" width="50" />
        <el-table-column type="selection" width="40" align="center" />
        <template v-for="(col, index) in column" :key="index">
          <el-table-column v-if="!col.hide" :label="getheadTextFun(col.header)" show-overflow-tooltip >
            <template #default="scope">
              <span>{{ scope.row[col.field] }}</span>
            </template>
          </el-table-column>
        </template>
        <el-table-column width="160" :label="$t('label.operation')" align="center" class-name="table-operation"
          fixed="right">
          <template #default="scope">
            <el-button type="primary" link @click.stop="handleDelete(scope.row)" v-has-perm="['sys:parameter:delete']">
              {{ $t('label.delete') }}
            </el-button>
          </template>
        </el-table-column>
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
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="500" @close="cancel" @opened="dialogOpend">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <el-form-item label="参数ID" prop="parameterName">
          <el-input v-model="formData.parameterName" placeholder="请输入参数ID" />
        </el-form-item>
        <el-form-item label="设备编码" prop="machineName">
          <el-select clearable filterable v-model="formData.machineName" size="small">
            <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="参数类型" prop="parameterType">
          <el-select clearable filterable v-model="formData.parameterType" size="small">
            <el-option v-for="item in kindList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>

        <el-form-item label="参数值上限" prop="maxValue">
          <el-input-number v-model="formData.maxValue" placeholder="请输入参数值上限" style="width: 100%" />
        </el-form-item>
        <el-form-item label="参数值下限" prop="minValue">
          <el-input-number v-model="formData.minValue" placeholder="请输入参数值下限" style="width: 100%" />
        </el-form-item>
        <el-form-item label="参数别名" prop="aliasName">
          <el-input v-model="formData.aliasName" placeholder="请输入参数别名" />
        </el-form-item>
        <el-form-item label="是否使用" prop="useFlag">
          <el-select clearable filterable v-model="formData.useFlag" size="small">
            <el-option v-for="item in useList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="cancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="submitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{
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
        state.rowObj.PARAMETERNAME + "？" }}</div>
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
  name: "parameterManagement",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable, ElLoading } from "element-plus";
import { queryParameter, getParameterList, createParameter, editParameter, deleteParameter, sendIotParameterData, getListByPage,exportApi } from "@/api/parameter.js";
import { isEmpty, isNotEmpty, getTableMaxHeight } from "@/utils/common";
import { ElMessage } from "element-plus";
import { formatDate2 } from "@/utils/common";
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
// import CustomTable from "../components/form/formItem/CustomTable.vue";
import { useI18n } from 'vue-i18n'
import useStore from "@/store";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { app } = useStore();
const { t } = useI18n()
const topArea = ref(null);
const customTable = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const formItemList = [
  {
    label: "DeviceCoding",
    param: "machineName",
    type: "select",
    // width:260,
    data: [],
    span: 4,
  },
  {
    label: "PointCoding",
    param: "pointcode",
    type: "input",
    // width:200,
    span: 3,
  },
  {
    label: "ParameterAlias",
    param: "aliasname",
    type: "input",
    // width:200,
    span: 3,
  },
  {
    label: "ParameterType",
    param: "kind",
    type: "select",
    // width:200,
    data: [],
    span: 4,
  },
  {
    label: "estate",
    param: "industrycode",
    type: "select",
    // width:200,
    data: [],
    span: 4,
  }
];
const state = reactive({
  selection: true,
  currentPage: 1,
  pageSize: 20,
  currentTotal: 0,
  operateWidth: '98%',
  dialogVisibleDel: {
    title: "提示",
    visible: false,
  },
  rowObj: {},
  fieldHandlers: ['PARAMETERTYPE'],
  buttons: [
    {
      type: "Export",
      buttonType: "",
      text: "exportTo",
      perms: ["sys:parameter:exportTo"],
      // iconClass: "el-icon-success",
      onClick: handleUpload,
    },
    {
      type: "Synchronization",
      buttonType: "",
      text: "SynchronizationParameterInformation",
      // iconClass: "el-icon-success",
      perms: ["sys:parameter:information"],
      onClick: handleSynchronization,
    },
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
  searchbarButtons: [
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:parameter:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:parameter:reset"],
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
    {
      text: "delete",
      handler: handleDelete,
      perms: ["sys:parameter:delete"],
    },
  ],
  rsa: "",
  queryParams: {
    params: {
      kind: "" as any,
      pointcode: "" as any,
      machineName: "" as any,
      aliasname: "" as any,
      machine_decs: "" as any,
      industrycode: "" as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  kindList: [] as any,
  useList: [] as any,
  machineList: [] as any,
  parameterList: [] as any,
  factoryList: [] as any,
  dialog: {
    title: "新增设备",
    visible: false,
  },
  formData: {
    machineName: "",
    parameterName: "",
    aliasName: "",
    minValue: null,
    maxValue: null,
    parameterType: "",
    useFlag: "",
  } as any,
  rules: {
    parameterName: [{ required: true, message: "请输入参数ID", trigger: "blur" }],
    machineName: [{ required: true, message: "请输入设备编码", trigger: "blur" }],
    parameterType: [{ required: true, message: "请选择参数类型", trigger: "blur" }],
    // maxValue: [{ required: true, message: "请输入参数值上限", trigger: "blur" }],
    // minValue: [{ required: true, message: "请输入参数值下限", trigger: "blur" }],
  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
  dialogTop: "250px",
  dialogLeft: "200px",
  multiSelection: [],
  selectedIds:[],
});
const { queryParams, total, loading, kindList, useList, machineList, searchbarButtons, parameterList,selectedIds, multiSelection, factoryList, selection, dialog, formData, rules, column, selectItem, currentTime, buttons, operationButtons, fieldHandlers, dialogVisibleDel, rowObj, dialogTop, dialogLeft, operateWidth, pageSize, currentPage, currentTotal } = toRefs(state);

// const tableData = () => {
//   return parameterList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
// };

onMounted(() => {
  getKindList();
  getMachineList();
  getFactoryList()
  state.useList = [
    { label: "Y", value: "Y" },
    { label: "N", value: "N" },
  ];

  state.column = [
    { header: "DeviceCoding", field: "MACHINENAME", hide: false },
    { header: "DeviceName", field: "MACHINE_DECS", hide: false },
    { header: "PointCoding", field: "POINTCODE", hide: false },
    { header: "PointName", field: "ALIASNAME", hide: false },
    // { header: "MaximumValue", field: "MAXVALUE", hide: false },
    // { header: "MinimumValue", field: "MINVALUE", hide: false },
    { header: "ParameterType", field: "PARAMETERTYPE", hide: false },
  ];
  handleQuery();
});
// const getStatusText = (data: any) => {
//   let textStatus = {
//     Indicator: "指标参数",
//     EQP: "设备参数",
//   };

//   return textStatus[data] || data;
// };
const getStatusText = (data: string | undefined | null): string => {
  const statusTexts = {
    'zh-cn': {
      Indicator: "指标参数",
      EQP: "设备参数",
    },
    default: {
      Indicator: "Indicator",
      EQP: "EQP",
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
function getheadTextFun(data) {
  return t(`label.${data}`) || data;
}
function handleSelectionChange(val){
  state.selectedIds = val.map(row => row.ID); // 提取选中的行的id
  state.multiSelection = val;
  // console.log(state.multiSelection,'state.multiSelection');
  
}
function handleUpload() {
  // return
  if (state.multiSelection && state.multiSelection.length === 0) {
    ElMessage({
      message: "请先选择要导出的数据",
      type: "warning",
    });
    return;
  }
  exportApi(state.selectedIds).then(res => {
    if (res.status === 200) {
      const url = window.URL.createObjectURL(new Blob([res.data])) // 文件流 blob 转成 URL
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = url
      a.download = `parameterList_${formatDate2(new Date)}.xlsx` // 自定义下载文件的名称
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

  })

}
function getKindList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "ParameterType",
    },
  };
  queryParameter(p).then((res) => {
    formItemList[3].data = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
    state.kindList = formItemList[3].data
  });
}
function getFactoryList() {
  let p = {
    "queryName": "GetFactoryDistinct",
    "versionCode": "V0001"
  }
  queryParameter(p).then((res) => {
    formItemList[4].data = res.data.map((item: any) => {
      return { label: item.INDUSTRY, value: item.INDUSTRYCODE };
    });
    state.factoryList = formItemList[4].data
  });

}

function getMachineList() {
  let p = {
    queryName: "GetMachineNameList",
    versionCode: "V0001",
    bindMap: {
      MACHINEKIND: "",
      AREANAME: "",
    },
  };
  queryParameter(p).then((res) => {
    let nameList = Array.from(
      new Set(
        res.data.map((item: any) => {
          return item.MACHINENAME;
        })
      )
    );
    let list: any[] = [];
    nameList.forEach((element) => {
      list.push({ label: element, value: element });
    });
    formItemList[0].data = list
    state.machineList = list;
  });
}

function handleQuery() {
  let p = {
    queryName: "GetParameterListQuery",
    versionCode: "V0001",
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,
      PARAMETERTYPE: isEmpty(queryParams.value.params.kind) ? "" : queryParams.value.params.kind,
      ALIASNAME: isEmpty(queryParams.value.params.aliasname) ? "" : queryParams.value.params.aliasname,
      POINTCODE: isEmpty(queryParams.value.params.pointcode) ? "" : queryParams.value.params.pointcode,
      INDUSTRYCODE: isEmpty(queryParams.value.params.industrycode) ? "" : queryParams.value.params.industrycode,
    },
  };

  getListByPage(p).then((res) => {
    let list = res?.data?.data || [];
    let resData = res?.data || {}
    state.parameterList = list;
    state.currentTotal = resData.totalDataCount || 0;
    if(customTable.value){
        customTable.value.setScrollTop(0);
    }
  });
}

function resetQuery() {
  queryFormRef.value.resetFields();
  state.queryParams.params = {};
  handleQuery();
}
function handleSynchronization() {
  let str = app.language === 'zh-cn' ? '因同步数据量大，同步时间可能需要几分钟,' : 'Due to the large amount of data to be synchronized, the synchronization time may take several minutes.'
  ElMessageBox.confirm(str + t('label.confirm') + t('label.SynchronizationParameterInformation') + "？", t('label.Tips'), {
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
      sendIotParameterData().then((res) => {
        if (res.code === '0') {
          loading?.close();
          ElMessage({
            message: t('label.SynchronizationSucceeded'),
            type: "success",
          });
          handleQuery();
        } else {
          loading?.close();
        }
      });
    })
    .catch((error) => {

    });

}


function showCurrentTime() {
  let date = new Date();
  state.currentTime = date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate() + " " + date.getHours() + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
}
function SearchBtn(data: any) {
  queryParams.value.params.machineName = data.value.machineName;
  queryParams.value.params.kind = data.value.kind;
  queryParams.value.params.zonename = data.value.zonename;
  queryParams.value.params.aliasname = data.value.aliasname;
  queryParams.value.params.pointcode = data.value.pointcode;
  queryParams.value.params.industrycode = data.value.industrycode;
  handleQuery();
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
  if (app.colorStyle === 'light') {
    state.rowObj = row;
    state.dialogVisibleDel = {
      title: app.language === 'zh-cn' ? "提示" : 'Tips',
      visible: true,
    };
  } else {
    ElMessageBox.confirm(t('label.confirm') + t('label.delete') + row.PARAMETERNAME + "？", t('label.Tips'), {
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
          machineName: data.MACHINENAME,
          parameterName: data.PARAMETERNAME,
          aliasName: data.ALIASNAME,
          minValue: data.MINVALUE,
          maxValue: data.MAXVALUE,
          parameterType: data.PARAMETERTYPE,
          useFlag: data.USEFLAG,
        };

        deleteParameter(p).then((res) => {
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
    state.formData = {
      id: state.selectItem.ID,
      machineName: state.selectItem.MACHINENAME,
      parameterName: state.selectItem.PARAMETERNAME,
      aliasName: state.selectItem.ALIASNAME,
      minValue: state.selectItem.MINVALUE,
      maxValue: state.selectItem.MAXVALUE,
      parameterType: state.selectItem.PARAMETERTYPE,
      useFlag: state.selectItem.USEFLAG,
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
        editParameter(state.formData).then((res) => {
          ElMessage({
            message: t('label.HaveBeenSaved'),
            type: "success",
          });

          cancel();
          handleQuery();
        });
      } else {
        createParameter(state.formData).then((res) => {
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

function handleClose() {
  ElMessage({
    message: t('label.undeleted'),
    type: "info",
    // duration:3000
  });
  state.dialogVisibleDel.visible = false

}
function submitFormDel() {
  let data = toRaw(state.rowObj);
  let p = {
    id: data.ID,
    machineName: data.MACHINENAME,
    parameterName: data.PARAMETERNAME,
    aliasName: data.ALIASNAME,
    minValue: data.MINVALUE,
    maxValue: data.MAXVALUE,
    parameterType: data.PARAMETERTYPE,
    useFlag: data.USEFLAG,
  };

  deleteParameter(p).then((res) => {
    ElMessage({
      message: t('label.AlreadyRemoved'),
      type: "success",
    });
    state.dialogVisibleDel.visible = false
    handleQuery();
  });
}
</script>

<style lang="scss" scoped>
.parameter_Management {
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

// 改变弹框按钮 颜色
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
