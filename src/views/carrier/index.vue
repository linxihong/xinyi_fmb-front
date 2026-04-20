<template>
  <div class="machineManagement">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons" />
    </div>
    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :app="app" :operateWidth="operateWidth" />
      <!-- 如点表格弹框 @handleRowClick="handleRowClick"  如勾选表格 :selection="selection"  @handleSelectionChange="handleSelectionChange"-->
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total" :colorType="colorType"
        :queryParams="queryParams" :operationButtons="operationButtons" @update-row="handleUpdate"
        @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight" :getStatusText="getStatusText" :imgIcons="imgIcons"
        :getClorFun="getClorFun" :fieldHandlers="fieldHandlers" />
    </div>
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
      class="div_dialog" :top="dialogTop" :left="dialogLeft" @click.stop>
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div :style="getStyleDialog(dialog.title)" @click.stop>
          <el-form-item :label="$t('label.vehicleID')" prop="carrierName">
            <el-input v-model="formData.carrierName" :placeholder="$t('label.input') + $t('label.vehicleID')"
              class="carrierManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.areaType')" prop="carrierKind">
            <el-select clearable filterable v-model="formData.carrierKind" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in carrierKindList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.CarryingState')" prop="state">
            <el-select clearable filterable v-model="formData.state" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in carrierStateList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.ReservationOrNot')" prop="reserved">
            <el-select clearable filterable v-model="formData.reserved" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in reserveList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DeviceType')" prop="machineKind">
            <el-select clearable filterable v-model="formData.machineKind" size="small"
              class="carrierManagement_select_cls_dialog" @change="onDeviceBindChange">
              <el-option v-for="item in machineKindList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DeviceCoding')" prop="machineName">
            <el-select clearable filterable v-model="formData.machineName" size="small"
              class="carrierManagement_select_cls_dialog" @change="destMachineTrigger" @clear="handleClear">
              <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DeviceUnit')" prop="unitName">
            <el-select clearable filterable v-model="formData.unitName" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in destunitnameList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.EmptyAndFullState')" prop="productEmpty">
            <el-select clearable filterable v-model="formData.productEmpty" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in emptyStateList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <!-- <el-form-item :label="$t('label.QuantityOfMaterial')" prop="productQuantity"
            v-if="formData.productEmpty !== 'Y' && formData.productEmpty">
            <el-input-number v-model="formData.productQuantity"
              :placeholder="$t('label.input') + $t('label.QuantityOfMaterial')" :min="0" style="width: 100%"
              class="carrierManagement_select_cls_dialog" />
          </el-form-item> -->
          <el-form-item :label="$t('label.FrozenState')" prop="holded">
            <el-select clearable filterable v-model="formData.holded" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in holdStateList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.state')" prop="repairState">
            <el-select clearable filterable v-model="formData.repairState" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in maintenanceList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.LocationInformationReset')" prop="LocationInformationReset"
            v-has-perm="['sys:carrier:informationReset']" @click.stop.prevent
            v-if="['EditingVehicle', '编辑载具'].includes(dialog.title)">
            <span @click.stop.prevent style="width: 30px;">
              <el-switch v-model="gridLineShow" class="ml-2 carrierManagement_select_cls_dialog" style="width: 30px;"
                v-has-perm="['sys:carrier:informationReset']" @click.native="statusSwitchChange($event)"
                :class="app.colorStyle === 'light' ? 'swicth_color_btn_light' : 'swicth_color_btn_dark'" />
            </span>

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
    <!-- 搬送 -->
    <el-dialog v-model="dialogs.visible" :title="dialogs.title" width="47%" @close="transportCancel" :top="dialogTop"
      :left="dialogLeft">
      <!-- <MyForm :formItems="defaultExport.formItems" :ruleForm="defaultExport.ruleForm" :rules="defaultExport.rules" @submitForm="submitForm" @cancel="cancel"></MyForm> -->

      <el-form ref="formDataRefs" :model="transportformData" :rules="convey" label-position="top">
        <div style="display: flex; justify-content: space-between; flex-wrap: wrap;margin: 0 0 0 40px;"
          class="dialog_div_cls">
          <el-form-item :label="$t('label.vehicleID')" prop="carrierName">
            <el-input v-model="transportformData.carrierName" :placeholder="$t('label.input') + $t('label.vehicleID')"
              class="carrierManagement_select_cls_dialog" disabled="true" />
            <!-- <el-select clearable filterable v-model="transportformData.carrierName" size="small"
              class="carrierManagement_select_cls_dialog" disabled="true">
              <el-option v-for="item in carrierIdList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select> -->
          </el-form-item>
          <el-form-item :label="$t('label.OriginDevice')" prop="sourceMachineName">
            <el-input v-model="transportformData.sourceMachineName"
              :placeholder="$t('label.input') + $t('label.OriginDevice')" class="carrierManagement_select_cls_dialog"
              disabled="true" />
            <!-- <el-select clearable filterable v-model="transportformData.sourceMachineName" size="small" disabled="true"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in machineIdList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select> -->
          </el-form-item>
          <el-form-item :label="$t('label.OriginUnit')" prop="sourceUnitName">
            <el-input v-model="transportformData.sourceUnitName"
              :placeholder="$t('label.input') + $t('label.OriginUnit')" class="carrierManagement_select_cls_dialog"
              disabled="true" />
            <!-- <el-select clearable filterable v-model="transportformData.sourceUnitName" size="small" disabled="true"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in machineIdList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select> -->
          </el-form-item>
          <el-form-item :label="$t('label.TerminalEquipment')" prop="destMachineName">
            <el-select clearable filterable v-model="transportformData.destMachineName" size="small"
              @change="destMachineTriggers" @clear="carryClear" class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in destMachineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.TerminalUnit')" prop="destUnitName">
            <el-select clearable filterable v-model="transportformData.destUnitName" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in destunitnameList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.priority')" prop="priority">
            <el-input-number v-model="transportformData.priority" :min="10"
              :placeholder="$t('label.input') + $t('label.priority')" style="width: 223px"
              class="carrierManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.NoteInformation')" prop="description">
            <el-input v-model="transportformData.description"
              :placeholder="$t('label.input') + $t('label.NoteInformation')"
              class="carrierManagement_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>

      <template #footer>
        <el-button @click="transportCancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="debouncedAnotherAction" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>



<script lang="ts">
export default {
  name: "carrierManagement",
};
</script>

<script lang="ts" setup>
import _ from 'lodash';
import { reactive, ref, onMounted, toRefs, toRaw, computed, watch } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryCommon, getCommonList, createCarrier, editCarrier, deleteCarrier, createTransportJob } from "@/api/carrier.js";
import { isEmpty, isNotEmpty, getTableMaxHeight } from "@/utils/common";
import { ElMessage } from "element-plus";
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../components/form/formItem/CustomTable.vue";
import { useI18n } from 'vue-i18n'
import useStore from "@/store";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确
const topArea = ref(null);
const { app } = useStore();
const { t } = useI18n()
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const formDataRefs = ref(ElForm);
const debouncedSubmitForm = ref(null);
const debouncedAnotherAction = ref(null);
const formItemList = [
  {
    label: "rackID",
    param: "carrierId",
    type: "select",
    data: [],
    span: 3
  },
  // {
  //   label: "VehicleType",
  //   param: "carrierKind",
  //   type: "select",
  //   data: [],
  //   span: 3
  // },
  {
    label: "CarryingState",
    param: "state",
    type: "select",
    data: [],
    span: 3
  },
  {
    label: "FrozenState",
    param: "holded",
    type: "select",
    data: [],
    span: 3
  },
  {
    label: "location",
    param: "position",
    type: "input",
    span: 3
  },
  {
    label: "EmptyAndFullState",
    param: "productempty",
    type: "select",
    data: [
      { value: "Y", label: "空" },
      { value: "N", label: "满" },
    ],
    span: 3
  },
]
const state = reactive({
  operateWidth: '91%',
  fieldHandlers: ['STATE'],
  colorType: true,
  imgIcons:true,

  buttons: [
    {
      type: "add",
      buttonType: "",
      text: "create",
      perms: ["sys:carrier:add"],
      // iconClass: "el-icon-success",
      onClick: handleAdd,
    },
    {
      type: "standard",
      buttonType: "",
      text: "Refresh",
      perms: ["sys:carrier:reset"],
      // iconClass: "el-icon-success",
      onClick: refresh,
    },
    {
      type: "settings",
    },
  ],
  searchbarButtons: [
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:carrier:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:carrier:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [
    {
      text: "carry",
      handler: handleSending,
      perms: ["sys:carrier:carry"],
    },
    {
      text: "edit",
      handler: handleUpdate,
      perms: ["sys:carrier:update"],
    },
  ],


  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  rsa: "",
  queryParams: {
    params: {
      carrierId: "" as any,
      carrierKind: "" as any,
      state: "" as any,
      holded: "" as any,
      position: "" as any,
      productempty: "" as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  gridLineShow: false,
  carrierList: [] as any,
  carrierIdList: [] as any,
  reserveList: [] as any,
  maintenanceList: [] as any,
  carrierStateList: [] as any,
  carrierKindList: [] as any,
  machineKindList: [] as any,
  machineList: [] as any,
  unitList: [] as any,
  emptyStateList: [] as any,
  holdStateList: [] as any,
  capacityList: [] as any,
  processTypeList: [] as any,
  destunitnameList: [] as any,
  destMachineList: [] as any,
  machineIdList: [] as any,
  dialog: {
    title: "新增设备",
    visible: false,
  },
  dialogs: {
    title: "新增设备",
    visible: false,
  },
  formData: {
    id: "",
    carrierName: "",
    type: "",
    machineName: "",
    unitName: "",
    carrierKind: "",
    repairState: "",
    reserved: "",
    machineKind: "",
    state: "",
    emptyState: "",
    holded: "",
    productQuantity: 0,
    productEmpty: "",
  } as any,
  transportformData: {
    carrierName: "",
    sourceMachineName: "",
    sourceUnitName: "",
    destMachineName: "",
    destUnitName: "",
    priority: 10,
    productempty: "",
    productQuantity: 0,
    // lotName: "",
    description: "",
    id: "",
    holded: "",
    reserved: "",
    repairState: "",
  } as any,
  rules: {
    carrierName: [{ required: true, message: t('label.input') + t('label.vehicleID'), trigger: "blur" }],
    productEmpty: [
      // { required: true, message: t('label.PleaseSelect') + t('label.EmptyAndFullState'), trigger: "blur" },
      { validator: validateNotEmptyString, trigger: "blur" }

    ],
    // unitName: [{ required: true, message: t('label.PleaseSelect') + t('label.DeviceUnit'), trigger: "blur" }],
  },
  convey: {},
  column: [] as any,
  selectItem: undefined as any,
  selectItems: undefined as any,
  currentTime: "",
});
const { queryParams, total, loading, carrierList, carrierIdList,imgIcons, reserveList, searchbarButtons, carrierStateList, carrierKindList, machineKindList, machineList, unitList, emptyStateList, holdStateList, capacityList, processTypeList, dialog, formData, rules, column, selectItem, currentTime, dialogTop, dialogLeft, maintenanceList, destunitnameList, dialogs, transportformData, machineIdList, destMachineList, gridLineShow, convey, buttons, colorType, operationButtons, fieldHandlers, operateWidth } = toRefs(state);
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);

const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return carrierList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getCarrierIdList();
  getReserveList();
  getReserveLists();
  geCarrierStateList();
  //getCarrierKindList();
  getMachineKindList();
  getMachineList(null);
  // getUnitList();
  getEmptyStateList();
  getHoldStateList();
  getCapacityList();
  getProcessTypeList();
  getDestMachineList();
  debouncedSubmitForm.value = _.debounce(submitForm, 300); // 300 毫秒是延迟时间  
  debouncedAnotherAction.value = _.debounce(transportSubmitForm, 300); // 300 毫秒是延迟时间 
  state.column = [
    { header: "rackID", field: "ID", hide: false },
    // { header: "载具名称", field: "CARRIERNAME", hide: false },
    { header: "CarryingState", field: "STATE", hide: false },
    { header: "AppointmentStatus", field: "RESERVED", hide: false },
    { header: "VehicleType", field: "CARRIERKIND", hide: false },
    { header: "DeviceCoding", field: "MACHINENAME", hide: false },
    { header: "DeviceUnit", field: "UNITNAME", hide: false },
    { header: "EmptyAndFullState", field: "PRODUCTEMPTY", hide: false },
    { header: "FrozenState", field: "HOLDED", hide: false },
    { header: "state", field: "REPAIRSTATE", hide: false },
    // { header: "GlassQuantity", field: "PRODUCTQUANTITY", hide: false },
    { header: "LastUpdatedTime", field: "LASTEVENTTIME", hide: false },
    // { header: "ProcessType", field: "PROCESSID", hide: false },
  ];
  handleQuery();
});
watch(
  gridLineShow,
  (value) => {
    if (value) {
      let strText = app.language === 'zh-cn' ? '该操作会清空料架位置信息和绑定玻璃信息，请慎重考虑，确定要重置吗？' : 'This operation will empty the shelf position information and binding glass information, please carefully consider, are you sure to reset?'
      ElMessageBox.confirm(
        strText,
        t('label.Tips'),
        {
          confirmButtonText: t('label.save'),
          cancelButtonText: t('label.cancel'),
          type: 'warning',
          confirmButtonClass: "ExitConfirmButton",
        }
      )
        .then(() => {
          state.gridLineShow = true;
          updateFormData(state, true);
        })
        .catch(() => {
          state.gridLineShow = false;
          updateFormData(state, false);
        })
    } else {
      state.gridLineShow = false;
      updateFormData(state, false);
    }
  },
  {
    // 初始化立即执行
    immediate: true,
  }
);
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}

// 提取重复逻辑到函数  
function updateFormData(state, isConfirmed) {
  const UNKNOWN = '未知';
  const NA = 'NA';
  if (isConfirmed) {
    state.formData.machineName = UNKNOWN;
    state.formData.unitName = UNKNOWN;
    state.formData.state = NA;
    state.formData.productEmpty = 'Y';
    state.formData.productQuantity = 0;
    state.destunitnameList = [];
  } else {
    state.formData.machineName = state.selectItem?.MACHINENAME === NA || !state.selectItem?.MACHINENAME ? UNKNOWN : state.selectItem?.MACHINENAME;
    state.formData.unitName = state.selectItem?.UNITNAME === NA || !state.selectItem?.UNITNAME ? UNKNOWN : state.selectItem?.UNITNAME;
    state.formData.state = state.selectItem?.STATE || "";
    state.formData.productEmpty = !state.selectItem?.productEmpty ? 'Y' : state.selectItem?.productEmpty;
    state.formData.productQuantity = 0;
    state.destunitnameList = []
  }
}

function getStyleDialog(data) {

  return {
    display: 'flex',
    justifyContent: data === '注册设备' ? 'space-between' : 'flex-start',
    flexWrap: 'wrap',
    margin: '0 0 0 40px',
    padding: app.colorStyle === 'light' ? '10px' : ''
  };
}
function validateNotEmptyString(rule, value, callback) {
  if (state.formData.machineName && state.formData.machineName !== '未知' && state.formData.unitName && state.formData.unitName !== '未知' && !state.formData.productEmpty) {
    callback(new Error(t('label.PleaseSelect') + t('label.EmptyAndFullState')));
  } else {
    callback();
  }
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
    state.carrierIdList = formItemList[0].data
  });
}
const getClorFun = (data: any) => {
  let colorStatus = {
    WAITIN: "carrierManagementCircle carrierManagementinactive2-row",
    WAITOUT: "carrierManagementCircle carrierManagementinactive-row",
    COMPLETED: "carrierManagementCircle carrierManagementinfoactive-row",
    TRANSFERING: "carrierManagementCircle carrierManagementstatative2-row",
    INSTALLED: "carrierManagementCircle carrierManagementstatative-row2",
    NA: "carrierManagementCircle carrierManagementstatative3-row",
  };

  return colorStatus[data] || data;
};
function getLanguageType(data) {
  let obj = {
    '搬送中': 'Transfering',
    'T型料架': 'T_Rack',
    "等待搬入": 'WAITIN',
    "等待搬出": 'WAITOUT',
    "搬送完成": 'COMPLETED',
    "安装完成": 'INSTALLED',
    "未知": 'NA',
    "NA": '未知',
    '暂存仓': 'TemporaryStorageBin',
    '工艺设备': 'ProcessEquipment',
    '空': 'emptyValue',
    '满': 'full',
    '冻结': 'Frozen',
    '非冻结': 'nonfreezing'
  }
  return t(`label.${obj[data]}`) || data

}
const getStatusText = (data: string | undefined | null): string => {
  const statusTexts = {
    'zh-cn': {
      WAITIN: "等待IN",
      WAITOUT: "等待OUT",
      COMPLETED: "搬送完成",
      TRANSFERING: "搬送中",
      INSTALLED: "安装完成",
      NA: "未知",
    },
    default: {
      WAITIN: 'WAITIN',
      WAITOUT: 'WAITOUT',
      COMPLETED: 'COMPLETED',
      TRANSFERING: 'TRANSFERING',
      INSTALLED: 'INSTALLED',
      NA: 'NA',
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
function getReserveList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "CarrierReserved",
    },
  };

  queryCommon(p).then((res) => {
    state.reserveList = res.data.map((item: any) => {
      return { label: labelTypeName(item.ENUMVALUE), value: item.ENUMVALUE };
    });
  });
}
function labelTypeName(data) {

  return data === 'Y' ? '是' : '否'

}

function SearchBtn(data) {
  queryParams.value.params.carrierKind = data.value.carrierKind;
  queryParams.value.params.carrierId = data.value.carrierId;
  queryParams.value.params.holded = data.value.holded;
  queryParams.value.params.position = data.value.position;
  queryParams.value.params.state = data.value.state;
  queryParams.value.params.productempty = data.value.productempty;
  handleQuery();
}
function handleSending(row) {
  state.dialogs = {
    title: app.language === 'zh-cn' ? "搬送" : 'carry',
    visible: true,
  };
  let { CARRIERNAME, ID, MACHINENAME, UNITNAME, PRODUCTEMPTY, PRODUCTQUANTITY, HOLDED, RESERVED, REPAIRSTATE } = row;
  state.transportformData = {
    carrierName: CARRIERNAME,
    sourceMachineName: MACHINENAME,
    sourceUnitName: UNITNAME,
    priority: 10,
    productEmpty: PRODUCTEMPTY,
    productQuantity: 0,
    id: ID,
    holded: HOLDED,
    reserved: RESERVED,
    repairState: REPAIRSTATE,
  };
  // state.selectItems = row
}
function refresh() {
  handleQuery();
}
function getReserveLists() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "RepairState",
    },
  };

  queryCommon(p).then((res) => {
    state.maintenanceList = res.data.map((item: any) => {
      return { label: labelTypeName(item.ENUMVALUE), value: item.ENUMVALUE };
    });
  });
}

function geCarrierStateList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "CarrierState",
    },
  };
  queryCommon(p).then((res) => {
    formItemList[1].data = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
    state.carrierStateList = formItemList[1].data;
  });
}

// function getCarrierKindList() {
//   let p = {
//     queryName: "GetEnumDefValueList",
//     versionCode: "V0001",
//     bindMap: {
//       ENUMNAME: "CarrierKind",
//     },
//   };
//   queryCommon(p).then((res) => {

//     formItemList[1].data = res.data.map((item: any) => {
//       return { label: item.DESCRIPTION, value: item.ENUMVALUE };
//     });
//     state.carrierKindList = formItemList[1].data;
//   });
// }
function destMachineTrigger(val: any) {
  state.formData.unitName = ''
  if (val) {
    let p = {
      queryName: "GetDestinationUnitName",
      versionCode: "V0001",
      bindMap: {
        MACHINENAME: val,
      },
    };
    queryCommon(p).then((res) => {
      state.destunitnameList = res.data.map((item: any) => {
        return { label: item.UNITNAME, value: item.UNITNAME };
      });
    });
  }
}
function getDestMachineList() {
  let p = {
    queryName: "GetDestinationMachine",
    versionCode: "V0001",
    bindMap: {},
  };
  queryCommon(p).then((res) => {
    state.destMachineList = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.MACHINENAME };
    });
  });
}
function destMachineTriggers(val: any) {
  if (val) {
    let p = {
      queryName: "GetDestinationUnitName",
      versionCode: "V0001",
      bindMap: {
        MACHINENAME: val,
      },
    };
    queryCommon(p).then((res) => {
      // console.log(res,'resresresresresresresresresresres');
      state.destunitnameList = res.data.map((item: any) => {
        return { label: item.UNITNAME, value: item.UNITNAME };
      });
    });
  }
}

function getMachineKindList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "MachineKind",
    },
  };
  queryCommon(p).then((res) => {
    state.machineKindList = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
  });
}

function getMachineList(data) {
  let p = {
    queryName: "GetTransferMachineNameList",
    versionCode: "V0001",
    bindMap: {
      MACHINEKIND: data ? data : "",
    },
  };
  queryCommon(p).then((res) => {
    state.machineList = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.MACHINENAME };
    });
  });
}

function getUnitList() {
  let p = {
    queryName: "GetUnitList",
    versionCode: "V0001",
  };
  queryCommon(p).then((res) => {
    state.unitList = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.UNITNAME };
    });
  });
}

function getEmptyStateList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "CarrierEmptyState",
    },
  };
  queryCommon(p).then((res) => {
    state.emptyStateList = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
  });
}

function getHoldStateList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "CarrierHoldState",
    },
  };
  queryCommon(p).then((res) => {

    formItemList[2].data = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
    state.holdStateList = formItemList[2].data;
  });
}
function getCapacityList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "CarrierCapacity",
    },
  };
  queryCommon(p).then((res) => {
    state.capacityList = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
  });
}
function getProcessTypeList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "CarrierProcessType",
    },
  };
  queryCommon(p).then((res) => {
    state.processTypeList = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
  });
}
function onDeviceBindChange(value) {
  getMachineList(value);
}

function handleQuery() {
  let p = {
    queryName: "GetCarrierList",
    versionCode: "V0002",
    bindMap: {
      ID: isEmpty(queryParams.value.params.carrierId) ? "" : queryParams.value.params.carrierId,
      CARRIERKIND: isEmpty(queryParams.value.params.carrierKind) ? "" : queryParams.value.params.carrierKind,
      STATE: isEmpty(queryParams.value.params.state) ? "" : queryParams.value.params.state,
      HOLDED: isEmpty(queryParams.value.params.holded) ? "" : queryParams.value.params.holded,
      UNITNAME: isEmpty(queryParams.value.params.position) ? "" : queryParams.value.params.position,
      PRODUCTEMPTY: isEmpty(queryParams.value.params.productempty) ? "" : queryParams.value.params.productempty,
    },
  };

  getCommonList(p).then((res) => {
    let list = res.data || [];
    state.carrierList = list;
    state.total = list.length || 0;
    // const listLengths = useListLengths();
    // listLengths.updateMaxLength(state.total);
    showCurrentTime();
  });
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
 * 新增 dialog
 */
function handleAdd() {
  selectItem.value = undefined;
  dialog.value = {
    title: app.language === 'zh-cn' ? "新增载具" : 'NewVehicle',
    visible: true,
  };
}
/**
 * 编辑 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title: app.language === 'zh-cn' ? "编辑载具" : 'EditingVehicle',
    visible: true,
  };
  state.selectItem = row;
  destMachineTrigger(row.MACHINENAME)
}

function handleDelete(row: any) {
  let text = app.language === 'zh-cn' ? '此操作不可逆,请慎重删除' : 'This operation is irreversible. Therefore, delete it with caution'
  ElMessageBox.confirm(t('label.confirm') + t('label.delete') + row.ID + "？" + text, t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    confirmButtonClass: "ExitConfirmButton",
  })
    .then(() => {
      let data = toRaw(row);
      let p = {
        id: data.ID,
        carrierName: data.CARRIERNAME,
        // state: data.STATE,
        // reserved: data.RESERVED,
        // carrierKind: data.CARRIERKIND,
        // machineName: data.MACHINENAME,
        // unitName: data.UNITNAME,
        // controlState: data.PRODUCTEMPTY,
      };

      deleteCarrier(p).then((res) => {
        ElMessage({
          message: t('label.AlreadyRemoved'),
          type: "success",
        });
        handleQuery();
      });
    })
    .catch((error) => { });
}

function dialogOpend() {
  formDataRef.value.resetFields();
  if (state.selectItem) {
    state.formData = {
      id: state.selectItem.ID,
      carrierName: state.selectItem.CARRIERNAME,
      holded: state.selectItem.HOLDED,
      state: state.selectItem.STATE,
      reserved: state.selectItem.RESERVED,
      carrierKind: state.selectItem.CARRIERKIND,
      machineName: state.selectItem.MACHINENAME === 'NA' || !state.selectItem.MACHINENAME ? '未知' : state.selectItem.MACHINENAME,
      unitName: state.selectItem.UNITNAME === 'NA' || !state.selectItem.UNITNAME ? '未知' : state.selectItem.UNITNAME,
      // state: state.selectItem.PRODUCTEMPTY,
      repairState: state.selectItem.REPAIRSTATE,
      machineKind: state.selectItem.MACHINEKIND || "",
      // carrierState: state.selectItem.STATE,
      productEmpty: state.selectItem.PRODUCTEMPTY ? state.selectItem.PRODUCTEMPTY : 'Y',
      // holdState: state.selectItem.HOLDED,
      productQuantity: 0,//state.selectItem.PRODUCTQUANTITY,
    };
  }
}
/**
 * 取消关闭弹窗
 */
function cancel() {
  state.dialog.visible = false;
  state.gridLineShow = false;
  state.destunitnameList = []
}
function transportCancel() {
  state.dialogs.visible = false;
  formDataRefs.value.resetFields();
  state.destunitnameList = []
}
/**
 * 保存
 */
function submitForm() {
  formDataRef.value.validate((isValid: boolean) => {
    if (isValid) {
      if (state.selectItem) {
        if (state.formData.machineName === '未知' || !state.formData.machineName) state.formData.machineName = 'NA'
        if (state.formData.unitName === '未知' || !state.formData.unitName) state.formData.unitName = 'NA'
        // 编辑
        editCarrier(state.formData).then((res) => {
          ElMessage({
            message: t('label.HaveBeenSaved'),
            type: "success",
          });

          cancel();
          state.formData = {};
          state.gridLineShow = false;
          handleQuery();
        });
      } else {
        if (state.formData.machineName === '未知' || !state.formData.machineName) state.formData.machineName = 'NA'
        if (state.formData.unitName === '未知' || !state.formData.unitName) state.formData.unitName = 'NA'
        createCarrier(state.formData).then((res) => {
          ElMessage({
            message: t('label.HaveAlreadyBeenCreated'),
            type: "success",
          });

          cancel();
          state.formData = {};
          handleQuery();
        });
      }
    }
  });
}
function transportSubmitForm() {
  formDataRefs.value.validate((isValid: boolean) => {
    if (isValid) {
      if (state.transportformData.reserved === "Y") {
        ElMessage({
          message: app.language === 'zh-cn' ? "该架子已被预约，无法重复搬送" : 'The shelf has been booked and cannot be moved again',
          type: "error",
        });
        return;
      } else if (state.transportformData.repairstate === "Y") {
        ElMessage({
          message: app.language === 'zh-cn' ? "该架子在维修中，无法搬送" : 'The shelf is under repair and cannot be moved',
          type: "error",
        });
        return;
      } else if (state.transportformData.holded === "Y") {
        ElMessage({
          message: app.language === 'zh-cn' ? "该架子已被冻结，无法搬送" : 'The shelf has been frozen and cannot be moved',
          type: "error",
        });
        return;
      }
      createTransportJob(state.transportformData).then((res) => {
        ElMessage({
          message: t('label.HaveAlreadyBeenCreated'),
          type: "success",
        });
        transportCancel();
        state.transportformData = {};
        handleQuery();
      });
    }
  });
}
function statusSwitchChange(event: any) {
  event.stopPropagation();
  //  state.gridLineShow = event
}
function handleClear() {
  state.formData.machineName = ''
  state.formData.unitName = ''
  state.destunitnameList = []
}

function carryClear() {
  state.transportformData.destMachineName = ''
  state.transportformData.destUnitName = ''
  state.destunitnameList = []
}
</script>

<style lang="scss">
.ExitConfirmButton {
  background: red;
  color: #fff !important;
}

.carrierManagement_select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
}

.machineManagement {
  margin-top: 5px;
  color: #fff !important;
}

.carrierManagementCircle {
  position: absolute;
  left: 6px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.swicth_color_btn_dark {
  --el-switch-on-color: #00cfbe;
  --el-switch-off-color: #575d6f;
}

.swicth_color_btn_light {
  --el-switch-on-color: #0067cc;
  --el-switch-off-color: #c8c9cc;
}

.carrierManagementstatative2-row {
  background-color: greenyellow;
}

.carrierManagementinactive-row {
  background-color: #e57a00;
}

.carrierManagementinactive2-row {
  background-color: #ababab;
}

.carrierManagementinfoactive-row {
  background-color: #3e971d;
}

.carrierManagementstatative-row {
  background-color: #b51717;
}

.carrierManagementstatative-row2 {
  background-color: blue;
}

.carrierManagementstatative3-row {
  background-color: #9373ee;
}

.dialog_div_cls {
  // padding:var(--dialog-div-padding) !important
}
</style>
