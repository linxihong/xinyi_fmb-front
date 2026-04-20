<template>
  <div class="cameraManagement_shelf">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons"/>
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app"  :operateWidth="operateWidth"/>
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total"
        :queryParams="queryParams" :operationButtons="operationButtons" @update-row="handleUpdate"
        @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight" :fieldHandlers="fieldHandlers" />
    </div>
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
      :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content: space-between; flex-wrap: wrap;margin: 0 0 0 40px;"
          class="dialog_div_cls">
          <el-form-item :label="$t('label.DeviceCoding')" prop="machineName">
            <el-select clearable filterable v-model="formData.machineName" size="small" class="select_cls_dialog"
              v-if="['New storage location', '新增库位'].includes(dialog.title)">
              <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
            <el-input v-else v-model="formData.machineName" :placeholder="$t('label.input') + $t('label.DeviceCoding')"
              class="select_cls_dialog" disabled="true" />
          </el-form-item>
          <el-form-item :label="$t('label.TypeOfEquipmentUnit')" prop="unitKind"
            v-if="['New storage location', '新增库位'].includes(dialog.title)">
            <el-input v-model="formData.unitKind" placeholder="Shelf" class="select_cls_dialog" disabled />
          </el-form-item>
          <el-form-item :label="$t('label.AreaCoding')" prop="zoneName"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-input v-model="formData.zoneName" :placeholder="$t('label.input') + $t('label.AreaCoding')"
              class="select_cls_dialog" disabled />
          </el-form-item>
          <el-form-item :label="$t('label.FeedPortAlias')" prop="aliasName"
            v-if="['New storage location', '新增库位'].includes(dialog.title)">
            <el-input v-model="formData.aliasName" :placeholder="$t('label.input') + $t('label.FeedPortAlias')"
              class="select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.LibraryLocationCoding')" prop="unitName"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-input v-model="formData.unitName"
              :placeholder="$t('label.input') + $t('label.LibraryLocationCoding')" class="select_cls_dialog"
              disabled />
          </el-form-item>
          <el-form-item :label="$t('label.AppointmentStatus')" prop="reserved"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-select clearable filterable v-model="formData.reserved" size="small" class="select_cls_dialog">
              <el-option v-for="item in reservedList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DisabledState')" prop="banned"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-select clearable filterable v-model="formData.banned" size="small" class="select_cls_dialog">
              <el-option v-for="item in bannedList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.OccupiedState')" prop="occupied"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-select clearable filterable v-model="formData.occupied" size="small" :disabled="selectItem.CARRIERNAME"
              class="select_cls_dialog">
              <el-option v-for="item in occupiedList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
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
        t('label.AreaCoding') + state.rowObj.ZONE_DECS + state.rowObj.UNITNAME + "？" }}</div>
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
import { reactive, ref, onMounted, toRefs, toRaw, nextTick, computed } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryCamera, getCameraList } from "@/api/camera.js";
import { unitCreate, unitModify, unitDelete } from "@/api/machine.js";
import { isEmpty, isNotEmpty, getTableMaxHeight } from "@/utils/common";
import { ElMessage } from "element-plus";
import IPInput from "@/components/IPInput/index.vue";
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../components/form/formItem/CustomTable.vue";
import useStore from "@/store";
import { useI18n } from 'vue-i18n'
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { app } = useStore();
const { t } = useI18n()
const topArea = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 30));
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const debouncedSubmitForm = ref(null);
const ipInputRef = ref();
const formItemList = [
  {
    label: "DeviceCoding",
    param: "machineName",
    type: "select",
    // width: 270,
    data: [],
    span: 4,
  },
  {
    label: "AreaCoding",
    param: "zonename",
    type: "select",
    // width:200,
    data: [],
    span: 3,
  },
  {
    label: "LibraryLocationCoding",
    param: "unitname",
    type: "input",
    // width:260,
    span: 3,
  },
  {
    label: "AppointmentStatus",
    param: "reserved",
    type: "select",
    // width:200,
    data: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
    span: 3,
  },
  {
    label: "DisabledState",
    param: "banned",
    type: "select",
    // width:200,
    data: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
    span: 3,
  },
  {
    label: "OccupiedState",
    param: "occupied",
    type: "select",
    // width:200,
    data: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
    span: 3,
  },

];
const state = reactive({
  operateWidth:'98%',
  dialogVisibleDel: {
    title: "提示",
    visible: false,
  },
  rowObj: {},
  fieldHandlers: [],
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
  searchbarButtons:[
  {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:shelf:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:shelf:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [
    {
      text: "edit",
      handler: handleUpdate,
      perms: ["sys:shelf:update"],
    },
    {
      text: "delete",
      handler: handleDelete,
      perms: ["sys:shelf:delete"],
    },
  ],
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  rsa: "",
  queryParams: {
    params: {
      machineName: "" as any,
      zonename: "" as any,
      unitname: "" as any,
      reserved: "" as any,
      banned: "" as any,
      occupied: "" as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  machineList: [] as any,
  parameterList: [] as any,
  GetZoneLists: [] as any,
  dialog: {
    title: "新增摄像头",
    visible: false,
  },
  formData: {
    id: '',
    machineName: "",
    aliasName: "",
    unitKind: "Shelf",
    zoneName: "",
    unitName: "",
    reserved: "",
    banned: "",
    occupied: "",
  } as any,
  rules: {
    machineName: [{ required: true, message: "请输入设备编码", trigger: "blur" }],
    cameraId: [{ required: true, message: "请输入摄像头ID", trigger: "blur" }],
    ip: [
      // { required: false, message: "请输入IP", trigger: "blur" },
      // { validator: validateIPAddress, trigger: "blur" },
    ],
  },
  reservedList: [
    { value: "Y", label: "是" },
    { value: "N", label: "否" },
  ],
  bannedList: [
    { value: "Y", label: "是" },
    { value: "N", label: "否" },
  ],
  occupiedList: [
    { value: "Y", label: "是" },
    { value: "N", label: "否" },
  ],
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
});
const { queryParams, total, loading, reservedList, bannedList,searchbarButtons, occupiedList, machineList, parameterList, dialog, formData, rules, column, selectItem, currentTime, dialogTop, dialogLeft, GetZoneLists, buttons, operationButtons, fieldHandlers, dialogVisibleDel, rowObj,operateWidth } = toRefs(state);
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);

const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return parameterList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getMachineList();
  GetZoneListFun();
  debouncedSubmitForm.value = _.debounce(submitForm, 300); // 300 毫秒是延迟时间 
  state.column = [
    { header: "TemporaryStorageBinCode", field: "MACHINENAME", hide: false },
    { header: "AreaCoding", field: "ZONE_DECS", hide: false },
    { header: "LibraryLocationCoding", field: "UNITNAME", hide: false },
    { header: "AppointmentStatus", field: "RESERVED", hide: false },
    { header: "DisabledState", field: "BANNED", hide: false },
    { header: "OccupiedState", field: "OCCUPIED", hide: false },
    { header: "rackID", field: "CARRIERNAME", hide: false },
    { header: "LastUpdatedTime", field: "LASTEVENTTIME", hide: false },
    // { header: "IP", field: "IP", hide: false },
    // { header: "端口", field: "PORT", hide: false },
    // { header: "用户名", field: "USERNAME", hide: false },
  ];
  handleQuery();
});

// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}

// function validateIPAddress(rule: any, value: any, callback: any) {
//   // let address: any[] = ipInputRef.value.ipAddress;
//   if (isEmpty(address[0].value) && isEmpty(address[1].value) && isEmpty(address[2].value) && isEmpty(address[3].value)) {
//     callback();
//   } else if (isNotEmpty(address[0].value) && isNotEmpty(address[1].value) && isNotEmpty(address[2].value) && isNotEmpty(address[3].value)) {
//     callback();
//   } else {
//     callback(new Error("请输入完整的IP"));
//   }
// }

function getMachineList() {
  let p = {
    queryName: "GetCanTransMachineList",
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
    formItemList[0].data = list
    state.machineList = list;
  });
}
function GetZoneListFun() {
  let p = {
    queryName: "GetZoneList",
    versionCode: "V0001",
    bindMap: {},
  };
  queryCamera(p).then((res) => {
    formItemList[1].data = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ZONENAME };
    });
    state.GetZoneLists = formItemList[1].data
  });
}

function handleQuery() {
  let p = {
    queryName: "GetShelfList",
    versionCode: "V0001",
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,
      UNITNAME: isEmpty(queryParams.value.params.unitname) ? "" : queryParams.value.params.unitname,
      ZONENAME: isEmpty(queryParams.value.params.zonename) ? "" : queryParams.value.params.zonename,
      RESERVED: isEmpty(queryParams.value.params.reserved) ? "" : queryParams.value.params.reserved,
      BANNED: isEmpty(queryParams.value.params.banned) ? "" : queryParams.value.params.banned,
      OCCUPIED: isEmpty(queryParams.value.params.occupied) ? "" : queryParams.value.params.occupied,
    },
  };

  getCameraList(p).then((res) => {
    let list = res.data || [];
    state.parameterList = list;
    state.total = list.length || 0;
    showCurrentTime();
  });
}
function SearchBtn(data: any) {
  queryParams.value.params.machineName = data.value.machineName;
  queryParams.value.params.unitname = data.value.unitname;
  queryParams.value.params.zonename = data.value.zonename;
  queryParams.value.params.reserved = data.value.reserved;
  queryParams.value.params.banned = data.value.banned;
  queryParams.value.params.occupied = data.value.occupied;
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
    title: app.language === 'zh-cn' ? "新增库位" : 'New storage location',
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
    title: app.language === 'zh-cn' ? "编辑库位" : 'Edit library location',
    visible: true,
  };
}

function handleDelete(row: any) {
  if (app.colorStyle === 'light') {
    state.rowObj = row;
    state.dialogVisibleDel = {
      title: app.language === 'zh-cn' ? "提示" : 'Tips',
      visible: true,
    };
  } else {
    ElMessageBox.confirm(t('label.confirm') + t('label.delete') + t('label.AreaCoding') + row.ZONE_DECS + row.UNITNAME + "？", t('label.Tips'), {
      confirmButtonText: app.colorStyle === 'light' ? t('label.delete') : t('label.save'),
      cancelButtonText: t('label.cancel'),
      type: "warning",
      cancelButtonClass: app.colorStyle === 'light' ? 'btnConfirm_delete' : '',
      confirmButtonClass: app.colorStyle === 'light' ? 'ExitConfirmButton_light' : 'ExitConfirmButton',
    })
      .then(() => {
        let p = {
          id: row.ID,
        };

        unitDelete(p).then((res) => {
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
        aliasName: state.selectItem.ALIASNAME,
        unitKind: state.selectItem.UNITKIND,
        unitName: state.selectItem.UNITNAME,
        zoneName: state.selectItem.ZONENAME,
        reserved: state.selectItem.RESERVED || "N",
        banned: state.selectItem.BANNED || "N",
        occupied: state.selectItem.OCCUPIED || "N",
      };
    } else {
      state.formData = {
        unitKind: "Shelf",
      };
    }
  });
}

/**
 * 取消关闭弹窗
 */
function cancel() {
  state.dialog.visible = false;
  state.formData = {
    unitKind: "Shelf",
  };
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
        unitModify(state.formData).then((res) => {
          ElMessage({
            message: t('label.HaveBeenSaved'),
            type: "success",
          });

          cancel();
          handleQuery();
        });
      } else {
        unitCreate(state.formData).then((res) => {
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
  let p = {
    id: state.rowObj.ID,
  };
  unitDelete(p).then((res) => {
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
.cameraManagement {
  margin-top: 10px;
}

.cameraManagement_shelf {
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

.dialog_tip_cls {
  font-size: 14px;
  color: #333333;
  text-align: left;
  line-height: 24px;
  margin-left: 5px;
  font-weight: bold;
}

.dialog_div_cls {
  // padding:var(--dialog-div-padding) !important
}
</style>