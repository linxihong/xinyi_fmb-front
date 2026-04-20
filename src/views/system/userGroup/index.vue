<template>
  <div class="vue-element-page-wrap_userGroup">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons"/>
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app"/>
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total" :colorType="colorType"
        :queryParams="queryParams" :operationButtons="operationButtons" :tableMaxHeight="tableMaxHeight"
        :getStatusText="getStatusText" :getClorFun="getClorFun" :fieldHandlers="fieldHandlers" :roleType="roleType"
        :operationWidth="operationWidth" :selection="selection" @handleSelectionChange="handleSelectionChange" />
    </div>
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
      :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top" >
        <div style="display: flex; justify-content:flex-start; flex-wrap: wrap; margin:0 0 0 40px;" class="dialog_div_cls">
          <el-form-item :label="$t('label.name')" prop="name">
            <el-input v-model="formData.name" :placeholder="$t('label.input') + $t('label.name')" class="user_group_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.encoding')" prop="code">
            <el-input v-model="formData.code" :placeholder="$t('label.input') + $t('label.encoding')" class="user_group_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.remark')" prop="remark">
            <el-input v-model="formData.remark" :placeholder="$t('label.input') + $t('label.remark')" class="user_group_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>

      <template #footer>
        <el-button @click="cancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel') }}</el-button>
        <el-button type="primary" @click="submitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.save') }}</el-button>
      </template>
    </el-dialog>
    <!-- 用户清单的抽屉 -->
    <UserListDrawer v-if="userListDrawer.visible" :selectItem="selectItem" :userListDrawer="userListDrawer" :app="app">
    </UserListDrawer>
    <!-- 分配用户的弹窗 -->
    <AddUserDialog v-if="addUserDialog.visible" :selectGroup="multiSelection" :selectedUsers="[]" :app="app"
      :addUserDialog="addUserDialog" @updateVisible="updateUserVisible"></AddUserDialog>
    <!-- 角色清单的抽屉 -->
    <RoleListDrawer v-if="roleListDrawer.visible" :selectItem="selectItem" :roleListDrawer="roleListDrawer" :app="app">
    </RoleListDrawer>
    <!-- 分配角色的弹窗 -->
    <AddRoleDialog v-if="addRoleDialog.visible" :selectGroup="multiSelection" :selectedRoles="[]" :app="app"
      :addRoleDialog="addRoleDialog" @updateVisible="updateRoleVisible"></AddRoleDialog>
  </div>
</template>

<script lang="ts">
export default {
  name: "user-group",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, getCurrentInstance, computed } from "vue";
import { ElForm, ElMessageBox } from "element-plus";
import { getGroupList, addGroup, updateGroup, enableGroup, disableGroup } from "@/api/userGroup";
import UserListDrawer from "./userListDrawer.vue";
import AddUserDialog from "./addUserDialog.vue";
import RoleListDrawer from "./roleListDrawer.vue";
import AddRoleDialog from "./addRoleDialog.vue";
import { getTableMaxHeight } from "@/utils/common";
import Searchbar from "../../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../../components/form/formItem/CustomTable.vue";
import { useI18n } from 'vue-i18n'
import useStore from "@/store";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { app } = useStore();
const { t } = useI18n()
const formItemList = [
  {
    label: "encoding",
    param: "code",
    type: "input",
    span: 3,
  },
  {
    label: "name",
    param: "name",
    type: "input",
    span: 3,
  },
];
const topArea = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));

const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const { proxy }: any = getCurrentInstance();
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);

const state = reactive({
  operationWidth: true,
  fieldHandlers: ['status'],
  colorType: true,
  selection: true,
  roleType: true,
  searchbarButtons:[
  {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:user-group:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:user-group:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  buttons: [
    {
      type: "openUser",
      buttonType: "",
      text: "AssignedUser",
      perms: ["sys:user-group:designUser"],
      onClick: openAddUserDialog,
    },
    {
      type: "openRole",
      buttonType: "",
      text: "AssignRoles",
      perms: ["sys:user-group:designRole"],
      onClick: openAddRoleDialog,
    },
    {
      type: "add",
      buttonType: "",
      text: "create",
      perms: ["sys:user-group:add"],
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
      perms: ["sys:user-group:update"],
    },
    {
      text: "enable",
      handler: enable,
      perms: ["sys:user-group:enable"],
    },
    {
      text: "forbidden",
      handler: disable,
      perms: ["sys:user-group:disable"],
    },
    { text: "UserList", handler: openUserListDrawer, perms: ["sys:user-group:userlist"] },
    { text: "RoleList", handler: openRoleListDrawer, perms: ["sys:user-group:rolelist"] },
  ],
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  loading: false,
  queryParams: {
    params: {
      code: "",
      name: "",
    },
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  userGroup: [] as any,
  dialog: {
    title: "新增",
    visible: false,
  },
  formData: {
    code: "",
    name: "",
    remark: "",
  } as any,
  rules: {
    name: [{ required: true, message: t('label.input') + t('label.AccountNumber'), trigger: "blur" }],
  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
  multiSelection: [] as any,
  userListDrawer: {
    // 用户清单
    title: "用户清单",
    visible: false,
  },
  addUserDialog: {
    // 分配用户
    title: "分配用户",
    visible: false,
  },
  roleListDrawer: {
    // 角色清单
    title: "角色清单",
    visible: false,
  },
  addRoleDialog: {
    // 分配角色
    title: "分配角色",
    visible: false,
  },
});
const { queryParams, total, userGroup, dialog, formData, rules, column, selectItem, currentTime, multiSelection, userListDrawer, addUserDialog, roleListDrawer, addRoleDialog, dialogTop, dialogLeft, buttons, operationButtons, fieldHandlers, roleType, loading, colorType, selection, operationWidth,searchbarButtons } = toRefs(state);
const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return userGroup.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};
onMounted(() => {
  state.column = [
    { header: "encoding", field: "code", hide: false },
    { header: "name", field: "name", hide: false },
    { header: "status", field: "status", hide: false },
    { header: "founder", field: "createUserName", hide: false },
    { header: "createTime", field: "createTime", hide: false},
    { header: "regenerator", field: "lastUpdateUserName", hide: false },
    { header: "Updatetime", field: "lastUpdateTime", hide: false},
    { header: "remark", field: "remark", hide: false },
  ];
  handleQuery();
});
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
function handleQuery() {
  getGroupList(state.queryParams)
    .then((res: any) => {
      state.userGroup = res.data.list;
      state.total = res.data.total;
      showCurrentTime();
    })
    .catch(() => { });
}
function resetQuery() {
  queryFormRef.value.resetFields();
  handleQuery();
}
function showCurrentTime() {
  let date = new Date();
  state.currentTime = date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate() + " " + date.getHours() + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
}
const handleSelectionChange = (val: any) => {
  state.multiSelection = val;
};
/**
 *  启用
 */
function enable(row: any) {
  state.selectItem = row;
  ElMessageBox.confirm(t('label.confirm') + t('label.enable') + '?',  t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    cancelButtonClass:  app.colorStyle === 'light' ?'btnCancel_enable' : '',
    confirmButtonClass: app.colorStyle === 'light' ?'btnConfirm_enable' : '',
  })
    .then(() => {
      enableGroup({
        data: {
          dataId: row.dataId,
        },
      }).then(() => {
        proxy.$ElMessage.success(app.language === 'zh-cn' ? "启用成功" :'Enabled successfully');
        cancel();
        handleQuery();
      });
    })
    .catch(() => { });
}
/**
 *  禁用
 */
function disable(row: any) {
  state.selectItem = row;
  ElMessageBox.confirm(t('label.confirm') + t('label.forbidden') + '?', t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    cancelButtonClass:  app.colorStyle === 'light' ?'btnCancel_disable' : '',
    confirmButtonClass: app.colorStyle === 'light' ?'btnConfirm_disable' : '',
  })
    .then(() => {
      disableGroup({
        data: {
          dataId: row.dataId,
        },
      }).then(() => {
        proxy.$ElMessage.success(app.language === 'zh-cn' ?"禁用成功":'Disable successfully');
        cancel();
        handleQuery();
      });
    })
    .catch(() => { });
}

/**
 * 新增用户 dialog
 */
function handleAdd() {
  selectItem.value = undefined;
  dialog.value = {
    title:app.language === 'zh-cn' ? "新增" :'add',
    visible: true,
  };
}
/**
 * 编辑用户 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title:app.language === 'zh-cn' ? "编辑" :'edit',
    visible: true,
  };
  state.selectItem = row;
}

function dialogOpend() {
  formDataRef.value.resetFields();
  if (state.selectItem) {
    state.formData = {
      code: state.selectItem.code,
      name: state.selectItem.name,
      remark: state.selectItem.remark,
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
        state.formData.dataId = state.selectItem.dataId;
        updateGroup({ data: state.formData }).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn' ?"修改成功":'Modified successfully');
          cancel();
          handleQuery();
        });
      } else {
        addGroup({ data: state.formData }).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn'?"新增成功":'New success');
          cancel();
          handleQuery();
        });
      }
    }
  });
}
/******************************* 用户清单 start *****************************/
function openUserListDrawer(row: any) {
  state.selectItem = row;
  state.userListDrawer.visible = true;
  state.userListDrawer.title = app.language === 'zh-cn' ? "用户清单" : 'User list';
}
function openAddUserDialog() {
  if (state.multiSelection && state.multiSelection.length === 0) {
    proxy.$ElMessage.warning(app.language === 'zh-cn' ? "请选择用户组" : 'Please select a user group');
    return;
  }
  state.addUserDialog.visible = true;
  state.addUserDialog.title = app.language === 'zh-cn' ? "分配用户" : 'Assigned user';
}
function updateUserVisible() {
  state.addUserDialog.visible = false;
  handleQuery();
}
/******************************* 用户清单 end *****************************/
/******************************* 角色清单 start *****************************/
function openRoleListDrawer(row: any) {
  state.selectItem = row;
  state.roleListDrawer.visible = true;
  state.roleListDrawer.title = app.language === 'zh-cn' ? "角色清单" : 'Role list'
}
function openAddRoleDialog() {
  if (state.multiSelection && state.multiSelection.length === 0) {
    proxy.$ElMessage.warning(app.language === 'zh-cn' ? "请选择用户组" : 'Please select a user group');
    return;
  }
  state.addRoleDialog.visible = true;
}
function updateRoleVisible() {
  state.addRoleDialog.visible = false;
  state.addRoleDialog.title = app.language === 'zh-cn' ? "分配角色" : 'Assign roles'
  handleQuery();
}
function SearchBtn(data) {
  state.queryParams.params.code = data.value.code;
  state.queryParams.params.name = data.value.name;
  handleQuery();
}
const getClorFun = (data: any) => {
  let colorStatus = {
    1: "userGroup_status_indication_on",
    0: "userGroup_status_indication_off",
  };
  return colorStatus[data] || data
};
const getStatusText = (data: any) => {
  let textStatus = {
    1: app.language === 'zh-cn' ? "启用" : 'enable',
    0: app.language === 'zh-cn' ? "禁用" : 'forbidden',
  };
  return textStatus[data] || data;
};

/******************************* 角色清单 end *****************************/
</script>
<style lang="scss">
.dialog-btn-cancel,
.btnCancel_enable,
.btnCancel_disable {
  background-image: linear-gradient(180deg, #FFFFFF 0%, #E0E6F2 100%);
  border: 1px solid #D0D4DF;
  box-shadow: inset 0 -2px 0 0 #D0D4DF;
  border-radius: 4px;
  color: var(--btnCancel-color) !important;
}
.dialog-btn-query,
.btnConfirm_enable,
.btnConfirm_disable {
  background-image: linear-gradient(180deg, #3399FF 0%, #0067CC 100%);
  box-shadow: inset 0 -2px 0 0 #00488F;
  border-radius: 4px;

}
.user_group_select_cls_dialog {
  width: 220px;
  margin: 20px 50px 10px 0;
}

.vue-element-page-wrap_userGroup {
  margin-top: 5px;
}

.userGroup_status_indication_on {
  position: absolute;
  left: 5px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #3e971d;
}

.userGroup_status_indication_off {
  position: absolute;
  left: 5px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #b51717;
}
.dialog_div_cls {
  // padding: var(--dialog-div-padding) !important
}

</style>
