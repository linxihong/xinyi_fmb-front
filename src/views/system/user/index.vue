<template>
  <div class="vue-element-page-wrap_user">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons" />
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :app="app" :operateWidth="operateWidth" />
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total" :colorType="colorType"
        :queryParams="queryParams" :operationButtons="operationButtons" :tableMaxHeight="tableMaxHeight"
        :getStatusText="getStatusText" :getClorFun="getClorFun" :fieldHandlers="fieldHandlers" :roleType="roleType"
        :operationWidth="operationWidth" />
    </div>
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
      :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content: flex-start; flex-wrap: wrap;margin: 0 0 0 40px;"
          class="dialog_div_cls">
          <el-form-item :label="$t('label.AccountNumber')" prop="account">
            <el-input v-model="formData.account" :placeholder="$t('label.input') + $t('label.AccountNumber')"
              class="user_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.name')" prop="name">
            <el-input v-model="formData.name" :placeholder="$t('label.input') + $t('label.name')"
              class="user_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.Password')" prop="pwd">
            <el-input name="password" show-password v-model="formData.pwd"
              :placeholder="$t('label.input') + $t('label.Password')" class="user_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.MobilePhoneNumber')" prop="phone">
            <el-input v-model="formData.phone" :placeholder="$t('label.input') + $t('label.MobilePhoneNumber')"
              class="user_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.mailbox')" prop="email">
            <el-input v-model="formData.email" :placeholder="$t('label.input') + $t('label.mailbox')"
              class="user_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.JobNumber')" prop="jobNo">
            <el-input v-model="formData.jobNo" :placeholder="$t('label.input') + $t('label.JobNumber')"
              class="user_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>

      <template #footer>
        <el-button @click="cancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="submitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>
    <!--  分配角色  -->
    <!-- <el-drawer v-model="roleDialog.visible" @close="cancelRoleDialog" @opened="roleDialogOpend" class="drawer-show-table" modal-class="userRoleModel">
      <template #header>
        <div class="drawer-show-table-title">
          <svg-icon icon-class="close" width="20px" height="20px" @click="cancelRoleDialog" />
          <span>{{ roleDialog.title }}</span>
        </div>
        <el-button type="primary" @click="submitUserRole()">确 定</el-button>
      </template>
      <el-table border ref="roleTableRef" :data="allRole" highlight-current-row row-key="dataId" style="width: 100%">
        <el-table-column label="序号" type="index" width="50" />
        <el-table-column type="selection" width="40" align="center" />
        <el-table-column prop="code" label="角色编码" show-overflow-tooltip></el-table-column>
        <el-table-column prop="name" label="角色名称" show-overflow-tooltip></el-table-column>
        <el-table-column prop="remark" label="备注" show-overflow-tooltip></el-table-column>
      </el-table>
    </el-drawer> -->
    <el-dialog v-model="roleDialog.visible" width="47%" @opened="roleDialogOpend" @close="cancelRoleDialog"
      class="user-dialog-cls" :top="dialogTop" :left="dialogLeft">
      <template #header>
        <div class="drawer-show-table-title">
          <!-- <svg-icon icon-class="close" width="20px" height="20px" @click="cancelRoleDialog" /> -->
          <span class="dialog_title_cls2">{{ roleDialog.title }}</span>
        </div>
      </template>
      <el-table border ref="roleTableRef" :data="allRole" highlight-current-row row-key="dataId" style="width: 100%">
        <el-table-column :label="$t('label.serialNo')" type="index" width="80" />
        <el-table-column type="selection" width="40" align="center" />
        <el-table-column prop="code" :label="$t('label.RoleCoding')" show-overflow-tooltip></el-table-column>
        <el-table-column prop="name" :label="$t('label.RoleName')" show-overflow-tooltip></el-table-column>
        <el-table-column prop="remark" :label="$t('label.remark')" show-overflow-tooltip></el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="cancelRoleDialog" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" style="margin: 10px" @click="submitUserRole()"
          :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.save') }}</el-button>
        <!-- 
        <el-button type="primary" @click="submitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button> -->
      </template>
    </el-dialog>

    <!--  分配菜单  -->
    <el-drawer :title="menuDialog.title" v-model="menuDialog.visible"
      @close="cancelMenuDialog" style="height: 96%;position: absolute; top: 38px;" class="derw_cls">
      <el-table :data="tableDataS" style="width: 100%" @selection-change="handleSelectionChange" ref="multipleTableRef"
        :row-key="row => row.id">
        <el-table-column type="selection" width="55">
        </el-table-column>
        <el-table-column prop="LAYOUTNAME" label="建模名称" width="anto">
        </el-table-column>
        <el-table-column prop="LASTEVENTTIME" label="创建时间" width="anto">
        </el-table-column>
        <!-- 其他列 -->
      </el-table>
      <!-- <el-tree ref="treeRef" :data="menuTree" show-checkbox node-key="id" highlight-current :props="defaultProps" /> -->
      <template #footer>
        <el-button :class="getButtonStyle(app.colorStyle, 'cancel')" @click="cancelMenuDialog">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="submitRoleMenu" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script lang="ts">
export default {
  name: "user",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, getCurrentInstance, nextTick, computed } from "vue";
import { ElForm, ElMessageBox, ElTable, ElTree } from "element-plus";
import { getUserList, addUser, updateUser, enableUser, disableUser, getUserRoleList, saveUserRole, getCurrentLayout, setLayoutCheck } from "@/api/user";
import { getRSAPublic } from "@/api/auth";
import { JSEncrypt } from "jsencrypt";
import { getTableMaxHeight } from "@/utils/common";
import Searchbar from "../../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../../components/form/formItem/CustomTable.vue";
import { useI18n } from 'vue-i18n'
import useStore from "@/store";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { t } = useI18n()
const topArea = ref(null);
const { app } = useStore();
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const formItemList = [
  {
    label: "AccountNumber",
    param: "account",
    type: "input",
    span: 4,
  },
  {
    label: "UserName",
    param: "name",
    type: "input",
    span: 4,
  },
];
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const { proxy }: any = getCurrentInstance();
const treeRef = ref<InstanceType<typeof ElTree>>();
const roleTableRef = ref<InstanceType<typeof ElTable>>();
const multipleTableRef = ref<InstanceType<typeof ElTable>>();
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);
const state = reactive({
  tableDataS: [], // 表格数据
  selectedRows: [], // 已选行数据
  fieldHandlers: ['status'],
  operateWidth: '94%',
  colorType: true,
  roleType: true,
  operationWidth: true,
  searchbarButtons: [
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:user:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:user:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  buttons: [
    {
      type: "add",
      buttonType: "",
      text: "create",
      perms: ["sys:user:add"],
      // iconClass: "el-icon-success",
      onClick: handleAdd,
    },
    {
      type: "settings",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [
    { text: "edit", handler: handleUpdate, perms: ["sys:user:update"] },
    { text: "enable", handler: enable, perms: ["sys:user:enable"] },
    { text: "forbidden", handler: disable, perms: ["sys:user:disable"] },
    { text: "Character", handler: handleRole, perms: ["sys:user:role"] },
    { text: "KanbanPermission", handler: handleKanbanPermission, perms: ["sys:user:KanbanPermission"] },
  ],

  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  rsa: "",
  queryParams: {
    params: {
      account: "",
      name: "",
    },
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  userList: [] as any,
  dialog: {
    title: "新增用户",
    visible: false,
  },
  formData: {
    account: "",
    name: "",
    pwd: "",
    phone: "",
    email: "",
    jobNo: "",
  } as any,
  rules: {
    account: [{ required: true, message: t('label.input') + t('label.AccountNumber'), trigger: "blur" }],
    name: [{ required: true, message: t('label.input') + t('label.name'), trigger: "blur" }],
    pwd: [{ required: true, message: t('label.input') + t('label.Password'), trigger: "blur" }],
  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
  roleDialog: {
    title: "分配角色",
    visible: false,
  },
  menuDialog: {
    title: "授权",
    visible: false,
  },
  menuTree: [] as any,
  checkedMenu: [] as any,
  allRole: [] as any,
});
const { rsa, queryParams, menuDialog, tableDataS, selectedRows, menuTree, checkedMenu, total, loading, userList, dialog, formData, rules, column, selectItem, currentTime, roleDialog, allRole, dialogTop, dialogLeft, colorType, buttons, operationButtons, fieldHandlers, roleType, operationWidth, operateWidth, searchbarButtons } = toRefs(state);
const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return userList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};
onMounted(() => {
  state.column = [
    { header: "AccountNumber", field: "account", hide: false },
    { header: "name", field: "name", hide: false },
    // { header: "MobilePhoneNumber", field: "phone", hide: false },
    // { header: "mailbox", field: "email", hide: false },
    // { header: "JobNumber", field: "jobNo", hide: false },
    { header: "status", field: "status", hide: false },
    { header: "OwnershipAuthority", field: "roleName", hide: false },
    { header: "founder", field: "createUserName", hide: false },
    { header: "createTime", field: "createTime", hide: false },
    { header: "regenerator", field: "lastUpdateUserName", hide: false },
    { header: "Updatetime", field: "lastUpdateTime", hide: false },
  ];
  handleQuery();
  getRSA();
});
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
function getRSA() {
  getRSAPublic()
    .then((res: any) => {
      state.rsa = res.data;
    })
    .catch(() => { });
}
const getClorFun = (data: any) => {
  let colorStatus = {
    1: "status_indication_on",
    0: "status_indication_off",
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

function SearchBtn(data) {
  state.queryParams.params.account = data.value.account;
  state.queryParams.params.name = data.value.name;
  handleQuery();
}
function handleQuery() {
  getUserList(state.queryParams)
    .then((res: any) => {
      state.userList = res.data.list;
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
function cancelMenuDialog() {
  state.menuDialog.visible = false;
}
function handleSelectionChange(val) {
  state.selectedRows = val;
}
/**
 *  启用
 */
function enable(row: any) {
  state.selectItem = row;
  ElMessageBox.confirm(t('label.confirm') + t('label.enable') + '?', t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    cancelButtonClass: app.colorStyle === 'light' ? 'btnCancel_enable' : '',
    confirmButtonClass: app.colorStyle === 'light' ? 'btnConfirm_enable' : '',
  })
    .then(() => {
      enableUser({
        data: {
          dataId: row.dataId,
        },
      }).then(() => {
        proxy.$ElMessage.success(app.language === 'zh-cn' ? "启用成功" : 'Enabled successfully');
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
    cancelButtonClass: app.colorStyle === 'light' ? 'btnCancel_disable' : '',
    confirmButtonClass: app.colorStyle === 'light' ? 'btnConfirm_disable' : '',
  })
    .then(() => {
      disableUser({
        data: {
          dataId: row.dataId,
        },
      }).then(() => {
        proxy.$ElMessage.success(app.language === 'zh-cn' ? "禁用成功" : 'Disable successfully');
        cancel();
        handleQuery();
      });
    })
    .catch(() => { });
}
function handleKanbanPermission(row: any) {
  getCurrentLayout(row.dataId).then(res => {
    if (res.code === '0') {
      let datas = res.data || []
      state.tableDataS = datas
      state.menuDialog.visible = true;
      state.menuDialog.title = app.language === 'zh-cn' ? "授权" : 'accredit';
      state.selectedRows = state.tableDataS 
      state.selectedRows.map((row) => {
        if (row.ISMATCHED) {
          //此条语句是对每一行添加选择的，如果要清空选择，可以使用multipleTableRef.value.clearSelection()方法
          nextTick(() => {
            multipleTableRef.value!.toggleRowSelection(row, true);
          });
        }
      });
      state.selectItem = row
    }
  })

}
function submitRoleMenu() {
  let arr = []
  state.selectedRows.forEach(element => {
    if (element.LAYOUTNAME) {
      arr.push(element.LAYOUTNAME)
    }

  });
  let params = {
    userId: state.selectItem.dataId,
    layoutId: arr// 提取选中的行的id
  };
  setLayoutCheck(params).then((res: any) => {
    if (res.code === '0') {
      proxy.$ElMessage.success(app.language === 'zh-cn' ? "授权成功" : 'Authorization success');
      cancelMenuDialog();
      handleQuery();
    }

  })
    .catch(() => { });
}
/**
 * 新增用户 dialog
 */
function handleAdd() {
  selectItem.value = undefined;
  dialog.value = {
    title: app.language === 'zh-cn' ? "新增用户" : 'Add user',
    // title: "新增用户",
    visible: true,
  };
  state.rules.pwd[0].required = true;
}
/**
 * 编辑用户 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title: app.language === 'zh-cn' ? "编辑用户" : 'Edit user',
    // title: "编辑用户",
    visible: true,
  };
  state.selectItem = row;
  state.rules.pwd[0].required = false;
}

function dialogOpend() {
  formDataRef.value.resetFields();
  if (state.selectItem) {
    state.formData = {
      account: state.selectItem.account,
      name: state.selectItem.name,
      pwd: state.selectItem.pwd,
      phone: state.selectItem.phone,
      email: state.selectItem.email,
      jobNo: state.selectItem.jobNo,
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
        let encrypt = new JSEncrypt(); // 新建JSEncrypt对象
        encrypt.setPublicKey(state.rsa); // 设置公钥
        let encrypted = encrypt.encrypt(state.formData.pwd); // 对密码进行加密
        state.formData.pwd = encrypted;
        // 编辑
        let params = {
          dataId: state.selectItem.dataId,
          ...state.formData,
        };
        updateUser({ data: params }).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn' ? "修改成功" : 'Modified successfully');
          cancel();
          handleQuery();
        });
      } else {
        let encrypt = new JSEncrypt(); // 新建JSEncrypt对象
        encrypt.setPublicKey(state.rsa); // 设置公钥
        let encrypted = encrypt.encrypt(state.formData.pwd); // 对密码进行加密
        state.formData.pwd = encrypted;
        addUser({ data: state.formData }).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn' ? "新增成功" : 'New success');
          cancel();
          handleQuery();
        });
      }
    }
  });
}
/****************************** 分配角色 ***************************/
function handleRole(row: any) {
  state.roleDialog.title = app.language === 'zh-cn' ? "分配角色" : 'Assign roles'
  state.roleDialog.visible = true;
  state.allRole = [];
  state.selectItem = row;
}
function cancelRoleDialog() {
  state.roleDialog.visible = false;
}
function roleDialogOpend() {
  getUserRoleList({
    dataId: state.selectItem.dataId,
  })
    .then((res: any) => {
      state.allRole = res.data.list;
      let rows = state.allRole.filter((item: any) => res.data.checked.includes(item.dataId));
      rows.forEach((item: any) => {
        nextTick(() => {
          roleTableRef.value!.toggleRowSelection(item, true);
        });
      });
    })
    .catch(() => { });
}
function submitUserRole() {
  let checkedRole = [] as any;
  roleTableRef.value!.getSelectionRows().forEach((item: any) => {
    checkedRole.push(item.dataId);
  });
  if (checkedRole.length === 0) {
    proxy.$ElMessage.error(app.language === 'zh-cn' ? "分配角色不能为空" : 'The assigned role cannot be empty');
    return
  }
  let params = {
    dataId: state.selectItem.dataId,
    relIds: checkedRole,
  };
  saveUserRole({
    data: params,
  })
    .then((res: any) => {
      proxy.$ElMessage.success(app.language === 'zh-cn' ? "关联成功" : 'Association success');
      cancelRoleDialog();
      handleQuery();
    })
    .catch(() => { });
}
</script>
<style scoped>
:deep(.el-drawer) {
  width: 20% !important;

}
</style>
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

.dialog_title_cls2 {
  color: var(--txt-color);
  font-size: 13px
}

.user_select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
}

.vue-element-page-wrap_user {
  margin-top: 5px;
}

.status_indication_on {
  position: absolute;
  left: 8px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #3e971d;
}

.status_indication_off {
  position: absolute;
  left: 8px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #b51717;
}

.dialog_div_cls {
  // padding: var(--dialog-div-padding) !important
}

.user-dialog-cls {
  padding: var(--dialog-div-padding) !important
}

/* 设置滚动容器的滚动条宽度 */
.el-overlay {
  overflow-y: scroll;
  scrollbar-width: thin; /* 可以设置为 'auto', 'thin', 'none' */
}
 
/* 自定义竖向滚动条轨道样式 */
.el-overlay::-webkit-scrollbar {
  width: 2px; 
}
 
/* 自定义竖向滚动条的样式 */
.el-overlay::-webkit-scrollbar-thumb {
  background-color: darkgrey; 
  border-radius: 5px;
}
 
/* 自定义竖向滚动条轨道的样式 */
.el-overlay::-webkit-scrollbar-track {
  // background: lightgrey;
}
</style>
