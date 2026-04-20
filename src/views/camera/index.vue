<template>
  <div class="camera_Management">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :searchbarButtons="searchbarButtons" />
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        @http-request="handleBeforeUploads" :app="app" :operateWidth="operateWidth" />
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total" :selection="selection"
        @handleSelectionChange="handleSelectionChange" :queryParams="queryParams" :operationButtons="operationButtons"
        @update-row="handleUpdate" @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight"
        :fieldHandlers="fieldHandlers" />
    </div>
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
      :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content: space-between; flex-wrap: wrap;margin: 0 0 0 40px;"
          class="dialog_div_cls">
          <el-form-item :label="$t('label.DeviceCoding')" prop="machineName">
            <el-select clearable filterable v-model="formData.machineName" size="small" class="select_cls_dialog">
              <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.CameraID')" prop="cameraId">
            <el-input v-model="formData.cameraId" :placeholder="$t('label.input') + $t('label.CameraID')"
              class="select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.CameraDescription')" prop="cameraDesc">
            <el-input v-model="formData.cameraDesc" :placeholder="$t('label.input') + $t('label.CameraDescription')"
              class="select_cls_dialog" />
          </el-form-item>
        </div>
        <!--
        <el-form-item label="摄像头IP" prop="ip">
          <IPInput ref="ipInputRef" :value="formData.ip" :key="Math.floor(Math.random() * 100) + 1" />
        </el-form-item> -->

        <!-- <el-form-item label="端口" prop="port">
          <el-input-number v-model="formData.port" placeholder="请输入端口" style="width: 100%" />
        </el-form-item> -->
        <!-- <el-form-item label="摄像头用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入摄像头用户名" />
        </el-form-item>
        <el-form-item label="摄像头密码" prop="password">
          <el-input v-model="formData.password" placeholder="请输入摄像头密码" />
        </el-form-item> -->

        <!-- <el-form-item label="摄像头序号" prop="cindex">
          <el-input-number v-model="formData.cindex" placeholder="请输入摄像头序号" style="width: 100%" />
        </el-form-item> -->
      </el-form>
      <template #footer>
        <el-button @click="cancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="debouncedSubmitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>


    <el-dialog v-model="dialogVisibleConfiguration.visible" :title="dialogVisibleConfiguration.title" width="35%"
      @close="cancel" :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRefConfiguration" :model="formDataConfiguration" :rules="rulesConfigurationrules"
        label-position="top">
        <div style="display: flex; justify-content: space-between; flex-wrap: wrap;margin: 0 0 0 40px;"
          class="dialog_div_cls">
          <el-form-item label="appkey" prop="Appkey">
            <el-input v-model="formDataConfiguration.Appkey" :placeholder="$t('label.input') + 'Appkey'"
              class="select_cls_dialog" />
          </el-form-item>
          <el-form-item label="ip" prop="IP">
            <el-input v-model="formDataConfiguration.IP" :placeholder="$t('label.input') + 'IP'"
              class="select_cls_dialog" />
          </el-form-item>
          <el-form-item label="port" prop="Port">
            <el-input v-model="formDataConfiguration.Port" :placeholder="$t('label.input') + 'Port'"
              class="select_cls_dialog" />
          </el-form-item>
          <el-form-item label="secret" prop="Secret">
            <el-input v-model="formDataConfiguration.Secret" :placeholder="$t('label.input') + 'Secret'"
              class="select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisibleConfigurationCancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{
          $t('label.Cancel')
        }}</el-button>
        <el-button type="primary" @click="ConfigurationDebouncedSubmitForm"
          :class="getButtonStyle(app.colorStyle, 'query')">{{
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
        t('label.camera') + state.rowObj.CAMERAID + "？" }}</div>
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
  name: "cameraManagement",
};
</script>

<script lang="ts" setup>
import _ from 'lodash';
import axios from "axios";
import { reactive, ref, onMounted, toRefs, toRaw, nextTick, computed } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryCamera, getCameraList, createCamera, editCamera, deleteCamera, modifyConfig, exportApi, importDeviceApi } from "@/api/camera.js";
import { isEmpty, isNotEmpty, getTableMaxHeight, formatDate2 } from "@/utils/common";
import { ElMessage } from "element-plus";
import IPInput from "@/components/IPInput/index.vue";
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../components/form/formItem/CustomTable.vue";
import useStore from "@/store";
import { useI18n } from 'vue-i18n'
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const topArea = ref(null);
const { t } = useI18n()
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 30));
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const formDataRefConfiguration = ref(ElForm);
const debouncedSubmitForm = ref(null);
const ConfigurationDebouncedSubmitForm = ref(null);
const ipInputRef = ref();
const { app } = useStore();
const formItemList = [
  {
    label: "DeviceCoding",
    param: "machineName",
    type: "select",
    // width: 260,
    data: [],
    span: 4,
  },
  {
    label: "DeviceName",
    param: "deviceName",
    type: "input",
    span: 3
  },
  {
    label: "CameraDescription",
    param: "cameraDescription",
    type: "input",
    span: 3
  },
];
const state = reactive({
  multiSelection: [],
  selection: true,
  operateWidth: '94%',
  dialogVisibleDel: {
    title: "提示",
    visible: false,
  },
  dialogVisibleConfiguration: {
    title: "参数配置",
    visible: false,
  },
  rowObj: {},
  // 映射的字段
  fieldHandlers: [],
  searchbarButtons: [
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:camera:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:camera:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  buttons: [
    {
      type: "Download",
      buttonType: "",
      text: "DownloadTemplate",
      perms: ["sys:camera:Download"],
      onClick: DownloadTemplate,
    },
    {
      type: "upload",
      buttonType: "",
      text: "Import",
      perms: ["sys:camera:upload"],
    },
    {
      type: "Export",
      buttonType: "",
      text: "exportTo",
      perms: ["sys:camera:exportTo"],
      // iconClass: "el-icon-success",
      onClick: handleUpload,
    },
    {
      type: "openUser",
      buttonType: "",
      text: "Configuration",
      perms: ["sys:camera:disposition"],
      // iconClass: "el-icon-success",
      onClick: Configuration,
    },
    {
      type: "add",
      buttonType: "",
      text: "create",
      perms: ["sys:camera:add"],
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
      perms: ["sys:camera:update"],
    },
    {
      text: "delete",
      handler: handleDelete,
      perms: ["sys:camera:delete"],
    },
  ],
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  rsa: "",
  queryParams: {
    params: {
      machineName: "" as any,
      deviceName: "" as any,
      cameraDescription: "" as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  machineList: [] as any,
  parameterList: [] as any,
  dialog: {
    title: "新增摄像头",
    visible: false,
  },
  formData: {
    machineName: "",
    cameraId: "",
    ip: "",
    id: '',
    port: null,
    username: "",
    password: "",
    cIndex: null,
    cameraDesc: "",
  } as any,
  formDataConfiguration: {
    Appkey: "", //必填
    IP: "", //必填
    Port: null, //必填
    Secret: "", //必填
  },
  rules: {
    machineName: [{ required: true, message: t('label.PleaseSelect') + t('label.DeviceCoding'), trigger: "blur" }],
    cameraId: [{ required: true, message: t('label.input') + t('label.CameraID'), trigger: "blur" }],
    ip: [
      // { required: false, message: "请输入IP", trigger: "blur" },
      // { validator: validateIPAddress, trigger: "blur" },
    ],
  },
  rulesConfigurationrules: {
    Appkey: [
      { required: true, message: t('label.input') + 'appkey', trigger: "blur" },
      { validator: validateAppkeyAddress, trigger: "blur" },
    ],
    IP: [
      { required: true, message: t('label.input') + 'ip', trigger: "blur" },
      { validator: validateIPAddress, trigger: "blur" },
    ],
    Port: [
      { required: true, message: t('label.input') + 'port', trigger: "blur" },
      { validator: isValidPort, trigger: "blur" }
    ],
    Secret: [{ required: true, message: t('label.input') + 'secret', trigger: "blur" }],

  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
  selectedIds: [],
});
const { queryParams, total, loading, machineList, parameterList, selection, searchbarButtons, selectedIds, dialog, formData, rules, column, selectItem, dialogVisibleConfiguration, formDataConfiguration, rulesConfigurationrules, currentTime, dialogTop, dialogLeft, buttons, operationButtons, fieldHandlers, dialogVisibleDel, rowObj, operateWidth } = toRefs(state);
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);

const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return parameterList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getMachineList();
  debouncedSubmitForm.value = _.debounce(submitForm, 300); // 300 毫秒是延迟时间
  ConfigurationDebouncedSubmitForm.value = _.debounce(ConfigurationSubmitForm, 300); // 300 毫秒是延迟时间
  state.column = [
    { header: "DeviceCoding", field: "MACHINENAME", hide: false },
    { header: "DeviceName", field: "MACHINENAME_DESC", hide: false },
    { header: "CameraID", field: "CAMERAID", hide: false },
    { header: "CameraDescription", field: "CAMERADESC", hide: false },
    { header: "LastUpdateTime", field: "LASTEVENTTIME", hide: false },
    // { header: "用户名", field: "USERNAME", hide: false },
  ];
  handleQuery();
});

// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}

function validateIPAddress(rule: any, value: any, callback: any) {
  const ipRegex = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  if (ipRegex.test(value)) {
    callback()
  } else {
    callback(new Error("请输入正确的IP"))
  }
}
function isValidPort(rule: any, value: any, callback: any) {

  let portRegex = /^([0-9]{1,4}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]{1}|6553[0-5])$/;
  if (portRegex.test(value)) {
    callback()
  } else {
    callback(new Error("请输入正确的端口号"))
  }

}
function validateAppkeyAddress(rule: any, value: any, callback: any) {

  let appkeyRegex = /[\u4e00-\u9fff]/;
  if (appkeyRegex.test(value)) {
    callback(new Error("appkey不能为中文"))
  } else {
    callback()
  }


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
  queryCamera(p).then((res) => {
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
    formItemList[0].data = list;
    state.machineList = list;
  });
}

function handleQuery() {
  let p = {
    queryName: "GetCameraList",
    versionCode: "V0001",
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,
      MACHINENAME_DESC: isEmpty(queryParams.value.params.deviceName) ? "" : queryParams.value.params.deviceName,
      CAMERADESC: isEmpty(queryParams.value.params.cameraDescription) ? "" : queryParams.value.params.cameraDescription,
    },
  };

  getCameraList(p).then((res) => {
    let list = res.data || [];
    state.parameterList = list;
    state.total = list.length || 0;
    showCurrentTime();
  });
}
function Configuration() {
  state.dialogVisibleConfiguration.visible = true
  let p = {
    "queryName": "GetCameraConfig",
    "versionCode": "V0001"
  }
  getCameraList(p).then(res => {
    if (res.code === '0') {
      let resData = res.data[0] || {}
      state.formDataConfiguration = resData
    }

  })

}
function DownloadTemplate() {
  const fileUrl = "http://10.107.1.35:31500/fmbfile/camera.xlsx"; // 文件的URL地址
  const link = document.createElement("a");
  link.href = fileUrl;
  link.setAttribute("download", "xlsx");
  link.click();

}
const handleSelectionChange = (val: any) => {

  state.selectedIds = val.map(row => row.ID); // 提取选中的行的id
  state.multiSelection = val;

};
function SearchBtn(data: any) {
  queryParams.value.params.machineName = data.value.machineName;
  queryParams.value.params.deviceName = data.value.deviceName;
  queryParams.value.params.cameraDescription = data.value.cameraDescription;
  handleQuery();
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
 * 新增用户 dialog
 */
function handleAdd() {
  dialog.value = {
    title: app.language === 'zh-cn' ? "新增设备" : 'New equipment',
    visible: true,
  };

  selectItem.value = undefined;
  state.formData.ip = "";
}
/**
 * 编辑用户 dialog
 */
function handleUpdate(row: any) {
  state.selectItem = row;
  state.formData.ip = state.selectItem.IP;
  state.dialog = {
    title: app.language === 'zh-cn' ? "编辑摄像头" : 'Edit equipment',
    visible: true,
  };
}


function handleUpload() {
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
      a.download = `CameraList_${formatDate2(new Date)}.xlsx` // 自定义下载文件的名称
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

  })

}
// 处理excel文件
const handleBeforeUploads = async (file, fileList) => {
  let param = new FormData();
  param.append('file', file.file);
  importDeviceApi(param).then(res => {
    if (res.code == '0') {
      ElMessage({
        message: '文件上传成功',
        type: "success",
      });
      fileList = [];
      handleQuery()
    } else {
      ElMessage({
        message: '文件上传失败',
        type: "error",
      });
    }
  })
  return false;
};
function handleDelete(row: any) {
  if (app.colorStyle === 'light') {
    state.rowObj = row;
    state.dialogVisibleDel = {
      title: app.language === 'zh-cn' ? "提示" : 'Tips',
      visible: true,
    };
  } else {
    ElMessageBox.confirm(t('label.confirm') + t('label.delete') + t('label.camera') + row.CAMERAID + "？", t('label.Tips'), {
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
          cameraId: data.CAMERAID,
          ip: data.IP,
          port: data.PORT,
          username: data.USERNAME,
          password: data.PASSWORD,
          cIndex: data.CINDEX,
          cameraDesc: data.CAMERADESC,
        };

        deleteCamera(p).then((res) => {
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

  nextTick(() => {
    if (state.selectItem) {
      state.formData = {
        id: state.selectItem.ID,
        machineName: state.selectItem.MACHINENAME,
        cameraId: state.selectItem.CAMERAID,
        ip: state.selectItem.IP,
        port: isEmpty(state.selectItem.PORT) ? null : parseInt(state.selectItem.PORT),
        username: state.selectItem.USERNAME,
        password: state.selectItem.PASSWORD,
        cindex: isEmpty(state.selectItem.CINDEX) ? null : parseInt(state.selectItem.CINDEX),
        cameraDesc: state.selectItem.CAMERADESC,
      };
    } else {
      state.formData = {};
    }
  });
}

/**
 * 取消关闭弹窗
 */
function cancel() {
  state.dialog.visible = false;
  state.formData = {};
}

function dialogVisibleConfigurationCancel() {
  state.dialogVisibleConfiguration.visible = false;
  state.formDataConfiguration = {};
}

/**
 * 保存
 */
function submitForm() {
  formDataRef.value.validate((isValid: boolean) => {
    // let address: any[] = ipInputRef.value.ipAddress;
    // let ip = "";
    // if (isNotEmpty(address[0].value) && isNotEmpty(address[1].value) && isNotEmpty(address[2].value) && isNotEmpty(address[3].value)) {
    //   ip = address[0].value + "." + address[1].value + "." + address[2].value + "." + address[3].value;
    // }
    // state.formData.ip = ip;

    if (isValid) {
      if (state.selectItem) {
        // 编辑
        editCamera(state.formData).then((res) => {
          ElMessage({
            message: t('label.HaveBeenSaved'),
            type: "success",
          });

          cancel();
          handleQuery();
        });
      } else {
        createCamera(state.formData).then((res) => {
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



function ConfigurationSubmitForm() {
  formDataRefConfiguration.value.validate((isValid: boolean) => {
    if (isValid) {
      let obj = {
        "ip": state.formDataConfiguration.IP,
        "port": state.formDataConfiguration.Port,
        "secret": state.formDataConfiguration.Secret,
        "appKey": state.formDataConfiguration.Appkey,
      }
      modifyConfig(obj).then((res) => {
        ElMessage({
          message: t('label.HaveBeenSaved'),
          type: "success",
        });

        dialogVisibleConfigurationCancel();
        handleQuery();
      });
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
    cameraId: data.CAMERAID,
    ip: data.IP,
    port: data.PORT,
    username: data.USERNAME,
    password: data.PASSWORD,
    cIndex: data.CINDEX,
    cameraDesc: data.CAMERADESC,
  };
  deleteCamera(p).then((res) => {
    ElMessage({
      message: t('label.AlreadyRemoved'),
      type: "success",
    });
    state.dialogVisibleDel.visible = false
    handleQuery();
  });
}


</script>

<style lang="scss">
.camera_Management {
  margin-top: 5px;
}

.select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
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
