<template>
  <div class="vue-element-page-wrap_role">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons"/>
    </div>

    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app" :operateWidth="operateWidth"/>
      <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total" :colorType="colorType"
        :queryParams="queryParams" :operationButtons="operationButtons" :tableMaxHeight="tableMaxHeight"
        :getStatusText="getStatusText" :getClorFun="getClorFun" :fieldHandlers="fieldHandlers" :roleType="roleType" :operationWidth="operationWidth" />
    </div>
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
      :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content: flex-start; flex-wrap: wrap;margin: 0 0 0 40px;">
          <el-form-item :label="$t('label.RoleCoding')" prop="code">
            <el-input v-model="formData.code" :placeholder="$t('label.input') + $t('label.RoleCoding')"
              class="role_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.RoleName')" prop="name">
            <el-input v-model="formData.name" :placeholder="$t('label.input') + $t('label.RoleName')"
              class="role_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.remark')" prop="remark">
            <el-input v-model="formData.remark" :placeholder="$t('label.input') + $t('label.remark')"
              class="role_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>

      <template #footer>
        <el-button @click="cancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel') }}</el-button>
        <el-button type="primary" @click="submitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.save') }}</el-button>
      </template>
    </el-dialog>
    <!--  分配菜单  -->
    <el-drawer :title="menuDialog.title" v-model="menuDialog.visible" @opened="menuDialogOpend"
      @close="cancelMenuDialog" style="height: 96%;position: absolute; top: 38px;" class="derw_cls">
      <el-tree ref="treeRef" :data="menuTree" show-checkbox node-key="id" highlight-current :props="defaultProps" />
      <template #footer>
        <el-button :class="getButtonStyle(app.colorStyle, 'cancel')" @click="cancelMenuDialog">{{ $t('label.Cancel') }}</el-button>
        <el-button type="primary" @click="submitRoleMenu" :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.save') }}</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script lang="ts">
export default {
  name: "role",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, getCurrentInstance, computed } from "vue";
import { ElForm, ElMessageBox, ElTree } from "element-plus";
import { getRoleList, addRole, updateRole, enableRole, disableRole, getRoleMenu, saveRoleMenu } from "@/api/role";
import { getTableMaxHeight } from "@/utils/common";
import Searchbar from "../../components/form/formItem/SearchBar.vue";
import PageTableOperate from "../../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../../components/form/formItem/CustomTable.vue";
import { useI18n } from 'vue-i18n'
import useStore from "@/store";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { app } = useStore();
const { t } = useI18n()
const topArea = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24)); 
const formItemList = [
  {
    label: "RoleCoding",
    param: "code",
    type: "input",
    span: 4,
  },
  {
    label: "RoleName",
    param: "name",
    type: "input",
    span: 4,
  },
];
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const { proxy }: any = getCurrentInstance();

interface Tree {
  id: number;
  label: string;
  children?: Tree[];
}

const defaultProps = {
  children: "children",
  label: "label",
};
const treeRef = ref<InstanceType<typeof ElTree>>();
const customTable = ref<InstanceType<typeof CustomTable> | null>(null);

const state = reactive({
  operateWidth:'94%',
  fieldHandlers: ['status'],
  colorType: true,
  roleType: true,
  operationWidth: true,
  searchbarButtons:[
  {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:role:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:role:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  buttons: [
    {
      type: "add",
      buttonType: "",
      text: "create",
      perms: ["sys:role:add"],
      // iconClass: "el-icon-success",
      onClick: handleAdd,
    },
    {
      type: "settings",
    },
  ],
  // 表格操作那一行 --按钮配置数组
  operationButtons: [
    { text: "edit", handler: handleUpdate, perms: ["sys:role:update"] },
    { text: "enable", handler: enable, perms: ["sys:role:enable"] },
    { text: "forbidden", handler: disable, perms: ["sys:role:disable"] },
    { text: "accredit", handler: handleMenu, perms: ["sys:role:auth"] },
  ],
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  queryParams: {
    params: {
      code: "",
      name: "",
    },
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  roleList: [] as any,
  dialog: {
    title: "新增角色",
    visible: false,
  },
  formData: {
    code: "",
    name: "",
    remark: "",
  } as any,
  rules: {
    code: [{ required: true, message: t('label.input') + t('label.RoleCoding'), trigger: "blur" }],
    name: [{ required: true, message: t('label.input') + t('label.RoleName'), trigger: "blur" }],
  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
  menuDialog: {
    title: "授权",
    visible: false,
  },
  menuTree: [] as any,
  checkedMenu: [] as any,
});
const { queryParams, total, loading, roleList, dialog, formData, rules, column, selectItem,searchbarButtons, currentTime, menuDialog, menuTree, dialogTop, dialogLeft, colorType, buttons, operationButtons, fieldHandlers, roleType, operationWidth,operateWidth } = toRefs(state);
const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return roleList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};
onMounted(() => {
  state.column = [
    { header: "RoleCoding", field: "code", hide: false },
    { header: "RoleName", field: "name", hide: false },
    { header: "status", field: "status", hide: false },
    { header: "founder", field: "createUserName", hide: false },
    { header: "createTime", field: "createTime", hide: false },
    { header: "regenerator", field: "lastUpdateUserName", hide: false },
    { header: "Updatetime", field: "lastUpdateTime", hide: false },
    { header: "remark", field: "remark", hide: false },
  ];
  handleQuery();
});
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
function handleQuery() {
  getRoleList(state.queryParams)
    .then((res: any) => {
      state.roleList = res.data.list;
      state.total = res.data.total;
      // const listLengths = useListLengths();
      // listLengths.updateMaxLength(state.total);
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
const getClorFun = (data: any) => {
  let colorStatus = {
    1: "role_status_indication_on",
    0: "role_status_indication_off",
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
/**
 *  启用
 */
function enable(row: any) {
  state.selectItem = row;
  ElMessageBox.confirm(t('label.confirm') + t('label.enable') + '?', t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    cancelButtonClass:  app.colorStyle === 'light' ?'btnCancel_enable' : '',
    confirmButtonClass: app.colorStyle === 'light' ?'btnConfirm_enable' : '',
  })
    .then(() => {
      enableRole({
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
    // cancelButtonClass: 'btnCancel',
    cancelButtonClass:  app.colorStyle === 'light' ?'btnCancel_enable' : '',
    confirmButtonClass: app.colorStyle === 'light' ?'btnConfirm_enable' : '',
  })
    .then(() => {
      disableRole({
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

/**
 * 新增用户 dialog
 */
function handleAdd() {
  selectItem.value = undefined;
  dialog.value = {
    title: app.language === 'zh-cn' ? "新增用户" : 'Add role',
    visible: true,
  };
}
/**
 * 编辑用户 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title: app.language === 'zh-cn' ? "编辑角色" : 'Edit role',
    visible: true,
  };
  state.selectItem = row;
}
function SearchBtn(data) {
  state.queryParams.params.code = data.value.code;
  state.queryParams.params.name = data.value.name;
  handleQuery();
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
        let params = {
          dataId: state.selectItem.dataId,
          ...state.formData,
        };
        updateRole({ data: params }).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn' ? "修改成功" : 'Modified successfully');
          cancel();
          handleQuery();
        });
      } else {
        addRole({ data: state.formData }).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn' ? "新增成功" : 'New success');
          cancel();
          handleQuery();
        });
      }
    }
  });
}

/************************* 授权（分配菜单） **************************/
function handleMenu(row: any) {
  state.menuDialog.visible = true;
  state.menuDialog.title = app.language === 'zh-cn' ? "授权" : 'accredit';
  state.selectItem = row;
  state.menuTree = [];
  state.checkedMenu = [];
}
function cancelMenuDialog() {
  state.menuDialog.visible = false;
}
function menuDialogOpend() {
  // dialog 打开后
  getRoleMenu({
    dataId: state.selectItem.dataId,
  })
    .then((res: any) => {
      state.menuTree = res.data.treeData;
      state.checkedMenu = res.data.checked;
      treeRef.value!.setCheckedKeys(state.checkedMenu, false);
    })
    .catch(() => { });
}
function submitRoleMenu() {
  let params = {
    dataId: state.selectItem.dataId,
    checked: treeRef.value!.getCheckedKeys(false),
    halfChecked: treeRef.value!.getHalfCheckedKeys(),
  };
  saveRoleMenu({
    data: params,
  })
    .then((res: any) => {
      proxy.$ElMessage.success(app.language === 'zh-cn' ? "关联成功" : 'Association success');
      cancelMenuDialog();
      handleQuery();
    })
    .catch(() => { });
}
</script>
<style lang="scss">
.btn-cancel{
  background-color: var(--btn-cancel-bg);
  color: var(--btn-cancel-text-color);
}
.derw_cls {
  border: 5px solid var(--storage-color) !important
}

.el-tree--highlight-current .el-tree-node.is-current>.el-tree-node__content {
  background: none;
}
</style>
<style lang="scss" scoped>
// .el-drawer.rtl{
//   top: 60 !important;
// }
.vue-element-page-wrap_role {
  margin-top: 5px;
}

.role_select_cls_dialog {
  width: 220px;
  margin: 20px 55px 10px 0;
}

.role_status_indication_on {
  position: absolute;
  left: 5px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #3e971d;
}

.role_status_indication_off {
  position: absolute;
  left: 5px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #b51717;
}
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
:deep(.el-drawer__header .el-drawer__title) {
  font-size: 0.1rem;
}
</style>
