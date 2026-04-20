<template>
  <div class="machineManagement_transportJob">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons"/>
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :gridLineShows="gridLineShow" :app="app"/>
      <!-- 如点表格弹框 @handleRowClick="handleRowClick"  如勾选表格 :selection="selection"  @handleSelectionChange="handleSelectionChange"-->
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total" :colorType="colorType"
        :queryParams="queryParams" :operationButtons="operationButtons" @update-row="handleUpdate"
        @delete-row="handleDelete" :tableMaxHeight="tableMaxHeight" :getStatusText="getStatusText"
        :operationWidth="operationWidth" :getClorFun="getClorFun" :fieldHandlers="fieldHandlers" :btnWidth="btnWidth" />
    </div>
    <!--  新增  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" :top="dialogTop"
      :left="dialogLeft">
      <!-- <TransportJobForm  
      :formData="formData"  
      :rules="rules"  
      :formItems="formItems"  
      formRef="formDataRef"  
      @submit="handleSubmit"  
      @cancel="handleCancel"  
    />   -->
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content: flex-start; flex-wrap: wrap;margin: 0 0 0 40px;"
          class="dialog_div_cls">
          <el-form-item :label="$t('label.vehicleID')" prop="carrierName">
            <el-select clearable filterable v-model="formData.carrierName" size="small" @change="selectTrigger"
              class="transportJobManagement_select_cls_dialog">
              <el-option v-for="item in carrierIdList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.OriginDevice')" prop="sourceMachine">
            <el-input v-model="formData.sourceMachineName" :placeholder="$t('label.input') + $t('label.OriginDevice')"
              disabled="true" class="transportJobManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.OriginUnit')" prop="sourceUnitName">
            <el-input v-model="formData.sourceUnitName" :placeholder="$t('label.input') + $t('label.OriginUnit')"
              disabled="true" class="transportJobManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.TerminalEquipment')" prop="destMachine">
            <el-select clearable filterable v-model="formData.destMachineName" size="small" @change="destMachineTrigger" @clear="handleClear"
              class="transportJobManagement_select_cls_dialog">
              <el-option v-for="item in destMachineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.TerminalUnit')" prop="destunitname">
            <el-select clearable filterable v-model="formData.destUnitName" size="small"
              class="transportJobManagement_select_cls_dialog">
              <el-option v-for="item in destunitnameList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.priority')" prop="priority">
            <el-select  clearable filterable v-model="formData.priority" size="small"
              class="transportJobManagement_select_cls_dialog">
              <el-option v-for="item in priorityList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.NoteInformation')" prop="description">
            <el-input v-model="formData.description" :placeholder="$t('label.input') + $t('label.NoteInformation')"
              class="transportJobManagement_select_cls_dialog" />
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
    <!-- 变更目的地 -->
    <el-dialog v-model="UpdateDialog.visible" :title="UpdateDialog.title" width="47%" @close="alterationClose"
      @opened="dialogOpendDialog" :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRefUp" :model="formDataUpdateDialog" :rules="alterationrules" label-position="top">
        <div style="display: flex; justify-content: flex-start; flex-wrap: wrap;margin: 0 0 0 40px;"
          class="dialog_div_cls">
          <el-form-item :label="$t('label.vehicleID')" prop="carrierName">
            <el-input v-model="formDataUpdateDialog.carrierName"
              :placeholder="$t('label.input') + $t('label.vehicleID')" disabled="true"
              class="transportJobManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.OriginDevice')" prop="sourceMachine">
            <el-input v-model="formDataUpdateDialog.sourceMachineName"
              :placeholder="$t('label.input') + $t('label.OriginDevice')" disabled="true"
              class="transportJobManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.OriginUnit')" prop="sourceUnitName">
            <el-input v-model="formDataUpdateDialog.sourceUnitName"
              :placeholder="$t('label.input') + $t('label.OriginUnit')" disabled="true"
              class="transportJobManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.NewDestinationDeviceId')" prop="newDestMachineName">
            <el-select clearable filterable v-model="formDataUpdateDialog.newDestMachineName" size="small"
              @change="destMachineTrigger"  @clear="handleDestinationClear" class="transportJobManagement_select_cls_dialog">
              <el-option v-for="item in destMachineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.IdOfTheNewDestinationDeviceUnit')" prop="newDestUnitName">
            <el-select clearable filterable v-model="formDataUpdateDialog.newDestUnitName" size="small"
              class="transportJobManagement_select_cls_dialog">
              <el-option v-for="item in destunitnameList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.priority')" prop="priority">
            <el-select clearable filterable v-model="formDataUpdateDialog.priority" size="small"
              class="transportJobManagement_select_cls_dialog">
              <el-option v-for="item in priorityList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.NoteInformation')" prop="description">
            <el-input v-model="formDataUpdateDialog.description"
              :placeholder="$t('label.input') + $t('label.NoteInformation')"
              class="transportJobManagement_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>

      <template #footer>
        <el-button @click="alterationClose" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>  
        <el-button type="primary" @click="debouncedAnotherAction" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>
    <!--优先级 -->
    <el-dialog v-model="visdte" :title="$t('label.priority')" width="47%" @close="priorityCancel" :top="dialogTop"
      :left="dialogLeft" class="transportJobManagement_dialog">
      <el-form ref="formDataRefs" :model="priorityFormData" label-position="top">
        <div style="display: flex; justify-content: space-between; flex-wrap: wrap;margin: 0 0 0 40px;"
          class="dialog_div_cls">
          <el-form-item :label="$t('label.IdOfTheMovingTask')" prop="id">
            <el-input v-model="priorityFormData.id" class="transportJobManagement_select_cls_dialog" disabled />
          </el-form-item>
          <el-form-item :label="$t('label.vehicleID')" prop="carriername">
            <el-input v-model="priorityFormData.carriername" class="transportJobManagement_select_cls_dialog"
              disabled />
          </el-form-item>
          <el-form-item :label="$t('label.priority')" prop="priority">
            <el-select clearable filterable v-model="priorityFormData.priority" size="small"
              class="transportJobManagement_select_cls_dialog">
              <el-option v-for="item in priorityList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.reason')" prop="reason">
            <el-input v-model="priorityFormData.reason" :placeholder="$t('label.input') + $t('label.reason')"
              class="transportJobManagement_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="priorityCancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="prioritySubmitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>
    <!-- 取消 -->
    <el-dialog v-model="cancellationVisible" :title="$t('label.Tips')" width="600" @close="CancelBtn" :top="dialogTop"
      :left="dialogLeft" class="transportJobManagement_dialog">
      <el-form ref="cancellationDataRefs" :model="cancellationData" label-position="top">
        <div style="display: flex; justify-content: center; flex-wrap: wrap">
          <el-form-item :label="$t('label.GroundsForCancellation')" prop="reason " style="">
            <el-input v-model="cancellationData.reason"
              :placeholder="$t('label.input') + $t('label.GroundsForCancellation')"
              class="transportJobManagement_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="CancelBtn" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="centerSubmitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>

    <!-- 删除弹框 -->
    <el-dialog v-model="dialogVisibleDel.visible" :title="dialogVisibleDel.title" width="440" :top="dialogTop"
      :left="dialogLeft" :before-close="handleCloseDel">
      <template #header>
        <div style="display: flex;align-items: center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" style="width: 20px;height: 20px;">
            <path fill="#F3A200 "
              d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 192a58.432 58.432 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.432 58.432 0 0 0 512 256m0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4">
            </path>
          </svg>
          <span class="dialog_tip_cls">{{
            $t('label.Tips') }}
          </span>
        </div>
      </template>
      <div style="text-align: center;color: #818181;font-size: 14px;"> {{ t('label.confirm') + t('label.delete') +
        state.rowObj.ID + "？" }}</div>
      <br>
      <div style="display: flex;justify-content: center;margin-right: 35px;"><el-input v-model="deleteReason"
          style="width: 240px" :placeholder="t('label.input') + t('label.delete') + t('label.reason')" /> </div>
      <template #footer>
        <div class="dialog-footer" style=" display: flex;justify-content: flex-end;margin-right: 20px;">
          <el-button @click="handleCloseDel" :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.Cancel')
            }}</el-button>
          <el-button type="primary" class="ExitConfirmButton_light" @click="submitFormDel">
            {{ $t('label.save') }}
          </el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 异常错误弹框 -->
    <el-dialog v-model="dialogVisibleErr.visible" :title="dialogVisibleErr.title" width="440" :top="dialogTop"
      :left="dialogLeft" :before-close="handleCloseErr">
      <template #header>
        <div style="display: flex;align-items: center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" class="icon-error"
            style="width: 20px;height: 20px;">
            <path fill="#f0000f"
              d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 393.664L407.936 353.6a38.4 38.4 0 1 0-54.336 54.336L457.664 512 353.6 616.064a38.4 38.4 0 1 0 54.336 54.336L512 566.336 616.064 670.4a38.4 38.4 0 1 0 54.336-54.336L566.336 512 670.4 407.936a38.4 38.4 0 1 0-54.336-54.336z">
            </path>
          </svg>
          <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" style="width: 20px;height: 20px;">
            <path fill="#F3A200 "
              d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 192a58.432 58.432 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.432 58.432 0 0 0 512 256m0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4">
            </path>
          </svg> -->
          <span class="dialog_tip_cls">{{
            $t('label.Error') }}
          </span>
        </div>
      </template>
      <div style="text-align: center;color: #818181;font-size: 14px;"> {{ dialogVisibleErr.message }} </div>

      <template #footer>
        <div class="dialog-footer" style=" display: flex;justify-content: flex-end;margin-right: 20px;">
          <el-button type="primary" :class="getButtonStyle(app.colorStyle, 'query')" @click="submitFormErr">
            {{ $t('label.save') }}
          </el-button>
        </div>
      </template>
    </el-dialog>


  </div>
</template>

<script lang="ts">
export default {
  name: "transportJobManagement",
};
</script>

<script lang="ts" setup>
import _ from 'lodash';
import { reactive, ref, onMounted, toRefs, toRaw, computed, watch, onBeforeUnmount } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryCommon, getCommonList, createTransportJob, editTransportJob, deleteTransportJob, cancelTransportJob, terminateTransportJob, changedestTransportJob, changePriority } from "@/api/transportJob.js";
import { isEmpty, isNotEmpty, getTableMaxHeight } from "@/utils/common";
import { ElMessage } from "element-plus";
import router from "@/router";
import { useI18n } from 'vue-i18n'
import Searchbar from "../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../components/form/formItem/CustomTable.vue";
// import TransportJobForm from '../components/form/formItem/TransportJobForm.vue';  
import useStore from "@/store";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { t } = useI18n()
const { app } = useStore();
const topArea = ref(null);
const debouncedSubmitForm = ref(null);
const debouncedAnotherAction = ref(null);  
const formItemList = [
  {
    label: "OriginDevice",
    param: "sourceMachine",
    type: "select",
    data: [],
    span: 4,
  },
  {
    label: "TerminalEquipment",
    param: "destMachine",
    type: "select",
    data: [],
    span: 4,
  },
  {
    label: "TaskId",
    param: "transportJobName",
    type: "input",
    span: 3,
  },
  {
    label: "rackID",
    param: "carrierId",
    type: "select",
    data: [],
    span: 3,
  },
  {
    label: "status",
    param: "transportJobState",
    type: "select",
    data: [],
    span: 3,
  },
];
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const formDataRefUp = ref(ElForm);
const cancellationDataRefs = ref(ElForm);
const state = reactive({
  rowObj: {},
  deleteReason: '',
  btnWidth: '200',
  operationWidth: true,
  fieldHandlers: ['STATE'],
  colorType: true,
  // 搜索框下方 创建按钮那一行 --搜索栏按钮配置数组
  buttons: [
    {
      // switch
      type: "switch",
      buttonType: "",
      text: "AutoRefresh",
      onColor: '',
      offColor: '#575d6f',
      perms: ["sys:transportJob:add"],
      // iconClass: "el-icon-success",
      change: handleChange,
    },
    {
      type: "add",
      buttonType: "",
      text: "create",
      // iconClass: "el-icon-success",
      perms: ["sys:transportJob:add"],
      onClick: handleAdd,
    },
    {
      type: "standard",
      buttonType: "",
      text: "Refresh",
      perms: ["sys:transportJob:add"],
      // iconClass: "el-icon-success",
      onClick: refresh,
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
      perms: ["sys:transportJob:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:transportJob:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [
    {
      text: "ChangeDestination",
      handler: handleUpdate,
      perms: ["sys:transportJob:update"],
    },
    {
      text: "ModifyPriority",
      handler: handleEdit,
      perms: ["sys:transportJob:priority"],
    },
    {
      text: "cancel",
      handler: handleClose,
      perms: ["sys:transportJob:cancel"],
    },
    {
      text: "delete",
      handler: handleDelete,
      perms: ["sys:transportJob:delete"],
    },
  ],
  priorityList: [
    { label: '高', value: 99 },
    { label: '中', value: 50 },
    { label: '低', value: 10 }
  ],
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  // 设置一个定时器ID，以便之后可以清除定时器
  pollTimer: null as number | null,
  gridLineShow: true,
  cancellationVisible: false,
  cancellationData: {
    reason: "" as any,
  } as any,
  queryParams: {
    params: {
      sourceMachine: "" as any,
      destMachine: "" as any,
      transportJobName: "" as any,
      carrierId: "" as any,
      transportJobState: "" as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  machineIdList: [] as any,
  originMachineIdList: [] as any,
  destinationMachineIdList: [] as any,
  destMachineList: [] as any,
  destunitnameList: [] as any,
  carrierIdList: [] as any,
  transportStateList: [] as any,
  transportJobList: [] as any,
  dialog: {
    title: "新增搬送任务",
    visible: false,
  },
  UpdateDialog: {
    title: "变更目的地",
    visible: false,
  },
  dialogVisibleDel: {
    title: "提示",
    visible: false,
  },
  dialogVisibleErr: {
    title: "错误",
    visible: false,
    message: ''
  },
  formData: {
    carrierName: "",
    sourceMachineName: "",
    sourceUnitName: "",
    destMachineName: "",
    destUnitName: "",
    priority: 10,
    productEmpty: "",
    productQuantity: "",
    // lotName: "",
    description: "",
    holded: "",
    reserved: "",
    repairState: "",
  } as any,
  formDataUpdateDialog: {
    carrierName: "",
    sourceMachineName: "",
    sourceUnitName: "",
    // destMachineName: "",
    // destUnitName: "",
    priority: 10,
    productEmpty: "",
    productQuantity: "",
    // lotName: "",
    description: "",
    holded: "",
    reserved: "",
    repairState: "",
    newDestMachineName: "",
    newDestUnitName: "",
    oldDestMachineName: "",
    oldDestUnitName: "",
  } as any,
  priorityFormData: {
    id: "",
    carriername: "",
    priority: "",
    // lotName: "",
    reason: "",
  } as any,
  rowData: {} as any,
  rules: {
    carrierName: [{ required: true, message: t('label.PleaseSelect') + t('label.vehicleID'), trigger: "blur" }],
    priority: [{ required: true, message: t('label.PleaseSelect') + t('label.priority'), trigger: "blur" }],
  },
  alterationrules: {
    carrierName: [{ required: true, message: t('label.PleaseSelect') + t('label.vehicleID'), trigger: "blur" }],
    priority: [{ required: true, message: t('label.PleaseSelect') + t('label.priority'), trigger: "change" }],
  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
  visdte: false,
});
const { queryParams, total, loading, machineIdList, originMachineIdList, destinationMachineIdList,searchbarButtons, carrierIdList, transportStateList, transportJobList, dialog, formData, column, selectItem, currentTime, destMachineList, destunitnameList, dialogTop, dialogLeft, rules, visdte, priorityFormData, gridLineShow, pollTimer, UpdateDialog, formDataUpdateDialog, alterationrules, cancellationVisible, cancellationData, rowData, buttons, colorType, operationButtons, fieldHandlers, operationWidth, priorityList, btnWidth, dialogVisibleDel, rowObj, deleteReason, dialogVisibleErr } = toRefs(state);
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);

const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return transportJobList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getMachineIdList();
  getCarrierIdList();
  getDestMachineList();
  // getdDstunitnameList();
  getTransportStateList();
  debouncedSubmitForm.value = _.debounce(submitForm, 300); // 300 毫秒是延迟时间  
  debouncedAnotherAction.value = _.debounce(submitFormAlteration, 300); // 300 毫秒是延迟时间  
  state.column = [
    { header: "TaskId", field: "ID", hide: false },
    { header: "rackID", field: "CARRIERNAME", hide: false },
    { header: "OriginDevice", field: "SOURCEMACHINENAME", hide: false },
    { header: "OriginDeviceName", field: "SOURCEMACHINENAME_DESC", hide: false },
    { header: "OriginUnit", field: "SOURCEUNITNAME", hide: false },
    { header: "TerminalEquipment", field: "DESTMACHINENAME", hide: false },
    { header: "TerminalDeviceName", field: "DESTMACHINENAME_DESC", hide: false },
    { header: "TerminalUnit", field: "DESTUNITNAME", hide: false },
    { header: "status", field: "STATE", hide: false },
    { header: "TaskType", field: "JOBTYPE", hide: false },
    { header: "TakeTime", field: "ELAPSEDTIME", hide: false },
    { header: "createTime", field: "CREATETIME", hide: false },
    { header: "LastUpdatedTime", field: "LASTEVENTTIME", hide: false },
    { header: "LastUpdatedEvent", field: "LASTEVENTNAME", hide: false },
    // { header: "备注", field: "DESCRIPTION", hide: false },
  ];
  handleQuery();
});

// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}

function getMachineIdList() {
  let p = {
    queryName: "GetCanTransMachineList",
    versionCode: "V0001",
    bindMap: {},
  };
  queryCommon(p).then((res) => {
    const mappedItems = mapMachineItems(res.data as MachineItem[]);
    // formItemList[0].data = res.data.map((item: any) => {
    //   return { label: item.DESCRIPTION, value: item.MACHINENAME };
    // });
    // formItemList[1].data = res.data.map((item: any) => {
    //   return { label: item.DESCRIPTION, value: item.MACHINENAME };
    // });
    formItemList[0].data = mappedItems;
    formItemList[1].data = mappedItems.slice(); // 如果需要深拷贝
    state.originMachineIdList = formItemList[0].data;
    state.destinationMachineIdList = formItemList[1].data;
  });
}
// 封装映射函数
function mapMachineItems(items: MachineItem[]): Array<{ label: string; value: string }> {
  return items.map((item) => ({
    label: item.DESCRIPTION,
    value: item.MACHINENAME,
  }));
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

function selectTrigger(val: any) {
  if (val) {
    let p = {
      queryName: "GetCarrierCurrentPosition",
      versionCode: "V0001",
      bindMap: {
        CARRIERNAME: val,
      },
    };
    queryCommon(p).then((res) => {
      let datas = res.data[0] || [];
      if (datas) {
        state.formData.sourceMachineName = datas.MACHINENAME || "";
        state.formData.sourceUnitName = datas.UNITNAME || "";
        state.formData.productEmpty = datas.PRODUCTEMPTY || "";
        state.formData.productQuantity = datas.PRODUCTQUANTITY // datas.PRODUCTQUANTITY || "";
        state.formData.holded = datas.HOLDED || "";
        state.formData.reserved = datas.RESERVED || "";
        state.formData.repairState = datas.REPAIRSTATE || "";
      }
    });
  }
}

// function selectChange(event: any) {
//   const selectedOption = state.destunitnameList.find(
//         (item: any) => item  
//       );

// }
function handleClear(){
  state.formData.destMachineName = ''
  state.formData.destUnitName = ''
  state.destunitnameList = []
}
function handleDestinationClear(){
  state.formDataUpdateDialog.newDestMachineName = ''
  state.formDataUpdateDialog.newDestUnitName = ''
  state.destunitnameList = []
}
function destMachineTrigger(val: any) {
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
function handleEdit(row) {
  let { ID, CARRIERNAME, PRIORITY, REASON } = row;
  state.priorityFormData = {
    id: ID,
    carriername: CARRIERNAME,
    priority: PRIORITY,
    reason: REASON,
  };
  state.visdte = true;
}
function priorityCancel() {
  state.priorityFormData = {};
  state.visdte = false;
}
function CancelBtn() {
  state.cancellationData = {};
  state.cancellationVisible = false;
}
// 优先级
function prioritySubmitForm() {
  let { id, carriername, priority, reason } = state.priorityFormData;
  let obj = {
    carrierName: carriername,
    id: id,
    reason: state.priorityFormData.reason || reason,
    priority: state.priorityFormData.priority || priority,
  };
  changePriority(obj).then((res) => {
    // console.log(res);
    if (res.code === "0") {
      ElMessage({
        message: t('label.HaveBeenModified'),
        type: "success",
      });
    }
    state.visdte = false;
    handleQuery();
  });
}
function refresh() {
  handleQuery();
}
// function getdDstunitnameList() {
//   console.log(state.formData.destunitname,'fasfasf');

//   let p = {
//     queryName: "GetDestinationUnitName",
//     versionCode: "V0001",
//     bindMap: {
//       MACHINENAME: state.formData.destunitname,
//     },
//   };
//   queryCommon(p).then((res) => {
//     console.log(res,'0000000000000000000');

//     state.destunitnameList = res.data.map((item: any) => {
//       return { label: item.UNITNAME, value: item.UNITNAME };
//     });
//   });
// }
function getCarrierIdList() {
  let p = {
    queryName: "GetCarrierIdList",
    versionCode: "V0001",
    bindMap: {},
  };

  queryCommon(p).then((res) => {
    formItemList[3].data = res.data.map((item: any) => {
      return { label: item.ID, value: item.ID };
    });
    state.carrierIdList = formItemList[3].data;
  });
}

function getTransportStateList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "TransportJobState",
    },
  };
  queryCommon(p).then((res) => {
    formItemList[4].data = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
    state.transportStateList = formItemList[4].data;
  });
}

function handleQuery() {
  let p = {
    queryName: "GetTransportJobList",
    versionCode: "V0001",
    bindMap: {
      SOURCEMACHINENAME: isEmpty(queryParams.value.params.sourceMachine) ? "" : queryParams.value.params.sourceMachine,
      DESTMACHINENAME: isEmpty(queryParams.value.params.destMachine) ? "" : queryParams.value.params.destMachine,
      ID: isEmpty(queryParams.value.params.transportJobName) ? "" : queryParams.value.params.transportJobName,
      CARRIERNAME: isEmpty(queryParams.value.params.carrierId) ? "" : queryParams.value.params.carrierId,
      STATE: isEmpty(queryParams.value.params.transportJobState) ? "" : queryParams.value.params.transportJobState,
    },
  };

  getCommonList(p).then((res) => {
    let list = res.data || [];
    state.transportJobList = list;
    state.total = list?.length || 0;
    showCurrentTime();
  });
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
  selectItem.value = undefined;
  dialog.value = {
    title: app.language === 'zh-cn' ? "新增任务" : 'NewTask',
    visible: true,
  };
  // state.formData = {}
}
/**
 * 编辑用户 dialog
 */
function handleUpdate(row: any) {
  state.UpdateDialog = {
    title: app.language === 'zh-cn' ? "变更目的地" : 'ChangeOfDestination',
    visible: true,
  };
  state.selectItem = row;
}
/**
 * 表格取消按钮
 */
function handleClose(row: any) {
  state.cancellationVisible = true;
  state.rowData = row;
}
function handleCloseDel() {
  ElMessage({
    message: t('label.undeleted'),
    type: "info",
    // duration:3000
  });
  state.dialogVisibleDel.visible = false
}
function handleCloseErr() {
  state.dialogVisibleErr.visible = false
}
/**
 * 表格中止按钮
 */
function handleStop(row: any) {
  let obj = {
    transportjobid: row.ID,
    carriername: row.CARRIERNAME,
  };
  terminateTransportJob(obj).then((res) => {
    ElMessage({
      message: t('label.Completed'),
      type: "success",
    });
    handleQuery();
  });
}
// 表格根据状态增加背景色
const getClorFun = (data: any) => {
  let colorStatus = {
    Completed: "transportJobinactive transportJobinfoactive-row",
    Queuing: "transportJobinactive transportJobinactive-row",
    Waiting: "transportJobinactive transportJobinactive2-row",
    Deposited: "transportJobinactive transportJobstatative-row",
    Moving: "transportJobinactive transportJobstatatives-row",
    Started: "transportJobinactive transportJobStarted-row",
  };

  return colorStatus[data] || "";
};

// const getStatusText = (data: any) => {
//   let textStatus = {
//     // 搬送任务状态Queuing：排队中,Waiting：等待中,Started：开发搬送,Moving：搬送中,Deposited：已已卸载,Completed：已完成
//     Queuing: "排队中",
//     Waiting: "等待中",
//     Started: "开始搬送",
//     Moving: "搬送中",
//     Deposited: "已卸载",
//     Completed: "已完成",
//   };

//   return textStatus[data] || data;
// };
const getStatusText = (data: string | undefined | null): string => {
  const statusTexts = {
    'zh-cn': {
      Queuing: "排队中",
      Waiting: "等待中",
      Started: "开始搬送",
      Moving: "搬送中",
      Deposited: "已卸载",
      Completed: "已完成",
    },
    default: {
      Queuing: "Bequeuing",
      Waiting: "Waiting",
      Started: "Started",
      Moving: "Moving",
      Deposited: "Deposited",
      Completed: "Completed",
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
function handleDelete(row: any) {
  if (app.colorStyle === 'light') {
    state.rowObj = row;
    state.dialogVisibleDel = {
      title: app.language === 'zh-cn' ? "提示" : 'Tips',
      visible: true,
    };
  } else {
    ElMessageBox.prompt(t('label.confirm') + t('label.delete') + row.ID + "？", t('label.Tips'), {
      type: "warning",
      inputPattern: null, // 去掉input验证
      customClass: "custom-input-width", // 应用自定义样式类名
      confirmButtonText: app.colorStyle === 'light' ? t('label.delete') : t('label.save'),
      inputPlaceholder: t('label.input') + t('label.delete') + t('label.reason'),
      cancelButtonText: t('label.cancel'),
      cancelButtonClass: app.colorStyle === 'light' ? 'btnConfirm_delete' : '',
      confirmButtonClass: app.colorStyle === 'light' ? 'ExitConfirmButton_light' : 'ExitConfirmButton',
    })
      .then(({ value }) => {
        let p = {
          id: row.ID,
          reason: value ? value : "",
        };

        deleteTransportJob(p).then((res) => {
          ElMessage({
            message: t('label.AlreadyRemoved'),
            type: "success",
          });
          handleQuery();
        });
      })
      .catch(() => {
        ElMessage({
          message: t('label.undeleted'),
          type: "info",
          // duration:3000
        });
      });
  }
}
function centerSubmitForm() {
  const { ID, CARRIERNAME } = state.rowData || {};
  let obj = {
    id: ID,
    carrierName: CARRIERNAME,
    reason: state.cancellationData.reason || "",
  };
  cancelTransportJob(obj).then((res) => {
    ElMessage({
      message: t('label.Completed'),
      type: "success",
    });
    CancelBtn();
    handleQuery();
  });
}

function dialogOpendDialog() {
  formDataRefUp.value.resetFields();
  if (state.selectItem) {
    state.formDataUpdateDialog = {
      sourceMachineName: state.selectItem.SOURCEMACHINENAME,
      oldDestMachineName: state.selectItem.DESTMACHINENAME,
      id: state.selectItem.ID,
      carrierName: state.selectItem.CARRIERNAME,
      description: state.selectItem.DESCRIPTION,
      sourceUnitName: state.selectItem.SOURCEUNITNAME,
      priority: state.selectItem.PRIORITY,
      oldDestUnitName: state.selectItem.DESTUNITNAME,
    };
  }
}

/**
 * 取消关闭弹窗
 */
function cancel() {
  state.formData = {};
  state.dialog.visible = false;
  state.destunitnameList = []
  formDataRef.value.resetFields();
}
function alterationClose() {
  state.formDataUpdateDialog = {};
  state.destunitnameList = [];
  state.UpdateDialog.visible = false;
}
function onExport() {
  // getExport(this.formData).then(res => {
  // const Blob = res.data;
  // const a = document.createElement("a");
  // a.download = `${Number(new Date())}预算报表.xlsx`;
  // a.href = URL.createObjectURL(Blob);
  // document.body.appendChild(a);
  // a.click();
  // a.remove();
  // });
}
/** 附件上传失败回调 */
function onUpdateErr(err, file, fileList) {
  ElMessage({
    message: "导入失败",
    type: "error",
  });
}
/** 附件上传成功回调 */
function onUptadeSuccess(response, file, fileList) {
  ElMessage({
    message: "导入成功！",
    type: "success",
  });
}
/**
 * 保存
 */
function getDialogText(data) {
  let msg = ''
  if (data.reserved === 'Y') {
    msg = app.language === 'zh-cn' ? "该架子已被预约，无法重复搬送" : 'The shelf has been booked and cannot be moved again'
  } else if (data.repairstate === "Y") {
    msg = app.language === 'zh-cn' ? "该架子在维修中，无法搬送" : 'The shelf is under repair and cannot be moved'
  } else if (data.holded === "Y") {
    msg = app.language === 'zh-cn' ? "该架子已被冻结，无法搬送" : 'The shelf has been frozen and cannot be moved'
  }
  return msg
}
function submitForm() {
  formDataRef.value.validate((isValid: boolean) => {
    if (isValid) {
      if (app.colorStyle === 'light') {
        if (state.formData.reserved === "Y" || state.formData.repairstate === "Y" || state.formData.holded === "Y") {
          state.dialogVisibleErr = {
            title: app.language === 'zh-cn' ? "错误" : 'Error',
            visible: true,
            message: getDialogText(state.formData)
          };
          return
        } else {
          createTransportJob(state.formData).then((res) => {
            ElMessage({
              message: t('label.HaveAlreadyBeenCreated'),
              type: "success",
            });
            cancel();
            handleQuery();
          });
        }
      } else {
        if (state.formData.reserved === "Y") {
          ElMessage({
            message: app.language === 'zh-cn' ? "该架子已被预约，无法重复搬送" : 'The shelf has been booked and cannot be moved again',
            type: "error",
          });
          return;
        } else if (state.formData.repairstate === "Y") {
          ElMessage({
            message: app.language === 'zh-cn' ? "该架子在维修中，无法搬送" : 'The shelf is under repair and cannot be moved',
            type: "error",
          });
          return;
        } else if (state.formData.holded === "Y") {
          ElMessage({
            message: app.language === 'zh-cn' ? "该架子已被冻结，无法搬送" : 'The shelf has been frozen and cannot be moved',
            type: "error",
          });
          return;
        }
        createTransportJob(state.formData).then((res) => {
          ElMessage({
            message: t('label.HaveAlreadyBeenCreated'),
            type: "success",
          });
          cancel();
          handleQuery();
        });
      }
    }
    // }
  });
}
function submitFormAlteration() {
  formDataRefUp.value.validate((isValid: boolean) => {
    if (isValid) {
      if (state.selectItem) {
        // 编辑
        changedestTransportJob(state.formDataUpdateDialog).then((res) => {
          ElMessage({
            message: t('label.HaveBeenSaved'),
            type: "success",
          });

          alterationClose();
          handleQuery();
        });
      }
    }
  });
}
//开启自动刷新
function startPolling() {
  // 设置定时器，每 5 秒调用一次 fetchData 方法
  state.pollTimer = setInterval(async () => {
    handleQuery();
  }, 2000); // 每5秒轮询一次
}
// 定义停止轮询的函数
function stopPolling() {
  if (state.pollTimer) {
    clearInterval(state.pollTimer);
    state.pollTimer = null;
  }
}
function SearchBtn(data: any) {
  queryParams.value.params.sourceMachine = data.value.sourceMachine;
  queryParams.value.params.destMachine = data.value.destMachine;
  queryParams.value.params.transportJobName = data.value.transportJobName;
  queryParams.value.params.carrierId = data.value.carrierId;
  queryParams.value.params.transportJobState = data.value.transportJobState;
  handleQuery();
}
function handleChange(value: any) {
  state.gridLineShow = value
}

function submitFormDel() {
  let p = {
    id: state.rowObj.ID,
    reason: state.deleteReason ? state.deleteReason : "",
  };

  deleteTransportJob(p).then((res) => {
    ElMessage({
      message: t('label.AlreadyRemoved'),
      type: "success",
    });
    state.dialogVisibleDel.visible = false
    handleQuery();
  });
}
// 异常错误弹框-确定
function submitFormErr() {
  state.dialogVisibleErr.visible = false
}
onBeforeUnmount(() => {
  stopPolling();
});

watch(
  () => gridLineShow,
  (newValue, oldValue) => {
    if (newValue.value) {
      startPolling();
    } else {
      stopPolling();
    }
  },
  {
    immediate: true,
    deep: true,
  }
);

watch(
  () => router,
  (newValue, oldValue) => {
    if (oldValue) {
      if (newValue.options.history.location !== oldValue.options.history.state.back) {
        if (state.gridLineShow) {
          // 切换页面的时候 暂停轮询
          stopPolling();
        }
      }
      // 切换回来
      if (newValue.options.history.location === "/transportJob/transportJobManagement") {
        if (state.gridLineShow) {
          startPolling();
        }
      }
    }
  },
  {
    immediate: true,
    deep: true,
  }
);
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

:deep(.el-dialog__body) {
  height: 200px !important;
}

.machineManagement_transportJob {
  margin-top: 5px;
}

.transportJobManagement_select_cls_dialog {
  width: 220px;
  margin: 20px 50px 10px 0;
}

.machineManagement .machineManagement {
  color: #fff !important;
}

.machineManagement {
  // margin-top: 40px;
}

.transportJobinactive {
  position: absolute;
  left: 6px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.transportJobinactive-row {
  background-color: #e57a00;
}

.transportJobinactive2-row {
  background-color: #ababab;
}

.transportJobinfoactive-row {
  background-color: #3e971d;
}

.transportJobstatative-row {
  background-color: #b51717;
}

.transportJobstatatives-row {
  background-color: gold;
}

.transportJobStarted-row {
  background-color: greenyellow;
}

.list_swithBtn {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 5px 0 0;

  span {
    margin: 0 5px 0 0;
    color: var(--txt-color) !important;
  }
}

.custom-input-width .el-input {
  width: 200px;
  /* 修改为你想要的宽度 */
  margin-left: 32px;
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

.dialog_div_cls {
  //  padding:var(--dialog-div-padding) !important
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
