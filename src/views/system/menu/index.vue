<template>
  <div class="page-menu-wrap">
    <div class="page-menu-catalog">
      <div class="page-menu-catalog-title">
        <span class="title_icon_cls">{{ $t('label.catalogue') }}</span>
        <el-icon @click="addCatalog" class="title_icon_cls">
          <Plus />
        </el-icon>
      </div>
      <div class="page-menu-catalog-tree">
        <el-input v-model="filterText" :placeholder="$t('label.Query')" />
        <el-scrollbar>
          <el-tree ref="treeRef" class="filter-tree" :data="treeData" :props="defaultProps" default-expand-all
            :filter-node-method="filterNode" @node-click="treeNodeClick">
            <template #default="{ node, data }">
              <span class="custom-tree-node" @contextmenu.prevent="openMenu(node, $event)">
                <span>{{ node.label }}</span>
                <span v-if="node.type">({{ node.type == 1 ? "PC端" : node.type == 2 ? "PDA端" : node.type == 3 ? "PAD端" :
                  "" }})</span>
              </span>
            </template>
          </el-tree>
        </el-scrollbar>
      </div>
    </div>
    <div class="vue-element-page-wrap">
      <div ref="topArea">
        <Searchbar :formItemList="formItemList" @search="SearchBtn" :app="app" :searchbarButtons="searchbarButtons"/>
      </div>

      <div class="vue-element-page-table">
        <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList" :app="app" :operateWidth="operateWidth"/>
        <CustomTable ref="customTable" :tableData="tableData()" :column="column" :loading="loading" :total="total" :colorType="colorType"
          :queryParams="queryParams" :operationButtons="operationButtons" :tableMaxHeight="tableMaxHeight"
          :getStatusText="getStatusText" :getClorFun="getClorFun" :fieldHandlers="fieldHandlers" :roleType="roleType"
          :resourceType="resourceType" :operationWidth="operationWidth" />
      </div>
      <!--  新增或编辑页面  -->

      <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancel" @opened="dialogOpend"
        :top="dialogTop" :left="dialogLeft">
        <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
          <div style="display: flex; justify-content:flex-start; flex-wrap:wrap;margin: 0 0 0 40px;">
            <el-form-item :label="$t('label.PageName')" prop="name">
              <el-input v-model="formData.name" :placeholder="$t('label.input') + $t('label.PageName')"
                class="resource_select_cls_dialog" />
            </el-form-item>
            <el-form-item :label="$t('label.PageAddress')" prop="url">
              <el-input v-model="formData.url" :placeholder="$t('label.input') + $t('label.PageAddress')"
                class="resource_select_cls_dialog" />
            </el-form-item>
            <el-form-item :label="$t('label.SelectDirectory')" prop="catalogId" class="form-tree-select"
              >
              <el-icon @click="clearPageCatalog" class="clear-content" v-if="formData.catalogId">
                <CircleClose />
              </el-icon>
              <el-tree-select class="resource_select_cls_dialog" v-model="formData.catalogId" :data="menuData"
                check-strictly :render-after-expand="false" :props="defaultProps" node-key="id"
                @node-click="selectCatalog" />
            </el-form-item>
            <el-form-item :label="$t('label.serialNo')" prop="seq" >
              <el-input-number class="resource_select_cls_dialog" v-model="formData.seq" :min="1"
                controls-position="left" />
            </el-form-item>
            <el-form-item :label="$t('label.PageType')" prop="type">
              <el-radio-group v-model="formData.type" class="resource_select_cls_dialog_type">
                <el-radio :label="1">{{ app.language === 'zh-cn' ? "静态路由" : 'Static route' }}</el-radio>
                <el-radio :label="2">{{ app.language === 'zh-cn' ? "模型页面" : 'Model page' }}</el-radio>
                <el-radio :label="3">{{ app.language === 'zh-cn' ? "外部链接" : 'External link' }}</el-radio>
                <el-radio :label="4">{{ app.language === 'zh-cn' ? "自定义页面" : 'Custom page' }}</el-radio>
              </el-radio-group>
            </el-form-item>
          </div>
        </el-form>

        <template #footer>
          <el-button @click="cancel" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel') }}</el-button>
          <el-button @click="submitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.save') }}</el-button>
        </template>
      </el-dialog>
      <el-dialog v-model="catalog.visible" :title="catalog.title" width="47%" @close="catalog.visible = false"
        @opened="catalogOpend" :top="dialogTop" :left="dialogLeft">
        <el-form ref="catalogFormRef" :model="catalogForm" :rules="catalogRules" label-position="top">
          <div style="display: flex; justify-content:flex-start;flex-wrap: wrap;margin: 0 0 0 40px;">
            <el-form-item :label="$t('label.DirectoryName')" prop="name">
              <el-input v-model="catalogForm.name" :placeholder="$t('label.input') + $t('label.DirectoryName')"
                class="menu_select_cls_dialog" />
            </el-form-item>
            <el-form-item :label="$t('label.ParentDirectory')" prop="parentId"
              class="form-tree-select menu_select_cls_dialog">
              <el-icon @click="clearCatalogParent" class="clear-content" v-if="catalogForm.parentId">
                <CircleClose />
              </el-icon>
              <el-tree-select style="width: 100%" v-model="catalogForm.parentId" :data="menuData" check-strictly
                :render-after-expand="false" :props="defaultProps" node-key="id" @node-click="selectParentId" />
            </el-form-item>
            <el-form-item :label="$t('label.serialNo')" prop="seq" class="menu_select_cls_dialog">
              <el-input-number style="width: 100%" v-model="catalogForm.seq" :min="1" controls-position="right" />
            </el-form-item>
            <el-form-item :label="$t('label.OwningPlatform')" prop="platform">
              <el-radio-group v-model="catalogForm.platform" class="menu_select_cls_dialog">
                <el-radio :label="1">{{ app.language === 'zh-cn' ? "PC端" : 'PC terminal' }}</el-radio>
                <el-radio :label="2">{{ app.language === 'zh-cn' ? "PDA端" : 'PDA terminal' }}</el-radio>
                <el-radio :label="3">{{ app.language === 'zh-cn' ? "PAD端" : 'PAD terminal' }}</el-radio>
              </el-radio-group>
            </el-form-item>
          </div>
        </el-form>

        <template #footer>
          <el-button @click="catalog.visible = false" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel') }}</el-button>
          <el-button type="primary" @click="submitCatalog" :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.save') }}</el-button>
        </template>
      </el-dialog>
    </div>
    <!--  目录右键  -->
    <ul v-show="contextShow" :style="{ left: left + 'px', top: top + 'px' }" class="catalog-context-menu">
      <li v-if="isEnable()" @click="disableCatalog()">{{ $t('label.forbidden') }}</li>
      <li v-if="!isEnable()" @click="enableCatalog()">{{ $t('label.enable') }}</li>
      <li v-if="!isEnable()" @click="updateCatalog()">{{ $t('label.edit') }}</li>
      <li v-if="!isEnable()" @click="deleteCatalog()">{{ $t('label.delete') }}</li>
    </ul>
    <!--  按钮清单的抽屉  -->
    <!-- 角色清单的抽屉 -->
    <ButtonListDrawer v-if="buttonListDrawer.visible" :selectItem="selectItem" :buttonListDrawer="buttonListDrawer"
      :app='app'>
    </ButtonListDrawer>
  </div>
</template>

<script lang="ts">
export default {
  name: "resource",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, getCurrentInstance, watch, computed } from "vue";
import { ElForm, ElMessageBox, ElTree,ElMessage } from "element-plus";
import { getCatalogTree, addCatalogData, updateCatalogData, getPageList, addPage, updatePage, enablePage, disablePage, deletePage, disableCatalogData, enableCatalogData, deleteCatalogData } from "@/api/menu";
import ButtonListDrawer from "./buttonListDrawer.vue";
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
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 20));
const formItemList = [
  {
    label: "URL",
    param: "url",
    type: "input",
    span: 4,
  },
];
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const catalogFormRef = ref(ElForm);
const { proxy }: any = getCurrentInstance();
const menuMode = computed(() => app.menuMode);
interface Tree {
  catalogId: number;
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
  operateWidth:'93%',
  fieldHandlers: ['status'],
  operationWidth: true,
  resourceType: true,
  colorType: true,
  roleType: true,
  searchbarButtons:[
  {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:resource:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:resource:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  buttons: [
    {
      type: "add",
      buttonType: "",
      text: "create",
      perms: ["sys:resource:add"],
      // iconClass: "el-icon-success",
      onClick: handleAdd,
    },
    {
      type: "settings",
    },
  ],
  operationButtons: [
    { text: "edit", handler: handleUpdate, perms: ["sys:resource:update"] },
    { text: "enable", handler: enable, perms: ["sys:resource:enable"] },
    { text: "forbidden", handler: disable, perms: ["sys:resource:disable"] },
    { text: "ButtonList", handler: openButtonDrawer, perms: ["sys:resource:buttonlist"] },
    { text: "delete", handler: handleDelete, perms: ["sys:resource:delete"] },
  ],

  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  filterText: "",
  treeData: [], //左侧树
  menuData: [], //新增编辑页面的menu tree
  queryParams: {
    params: {
      catalogId: null,
      url: "",
    },
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  pageList: [] as any,
  dialog: {
    title: "新增页面",
    visible: false,
  },
  formData: {
    type: 1,
    name: "",
    url: "",
    catalogId: "" as any,
    seq: 1,
  } as any,
  rules: {
    type: [{ required: true, message: t('label.input') + t('label.PageType'), trigger: "blur" }],
    name: [{ required: true, message: t('label.input') + t('label.PageName'), trigger: "blur" }],
    url: [{ required: true, message: t('label.input') + t('label.PageAddress'), trigger: "blur" }],
    catalogId: [{ required: true, message: t('label.PleaseSelect') + t('label.SelectDirectory'), trigger: "blur" }],
    seq: [{ required: true, message: t('label.input') + t('label.serialNo'), trigger: "blur" }],
  },
  column: [] as any,
  selectItem: undefined as any, // 选中的页面项
  currentTime: "",
  catalog: {
    // 目录
    title: "新增目录",
    visible: false,
  } as any,
  catalogForm: {
    name: "",
    platform: 1,
    parentId: undefined as any,
    seq: 1,
  },
  catalogRules: {
    name: [{ required: true, message: t('label.input') + t('label.DirectoryName'), trigger: "blur" }],
    platform: [{ required: true, message: t('label.input') + t('label.OwningPlatform'), trigger: "blur" }],
    seq: [{ required: true, message: t('label.input') + t('label.serialNo'), trigger: "blur" }],
  },
  catalogItem: undefined as any, // 选中的目录项
  contextShow: false, //目录右键菜单显隐
  left: 0,
  top: 0,
  buttonListDrawer: {
    // 按钮清单
    title: "按钮清单",
    visible: false,
  },
  loading: false,
});
const { filterText, treeData, menuData, queryParams, total, pageList, loading, dialog,searchbarButtons, formData, rules, column, selectItem, currentTime, catalog, catalogForm, catalogRules, catalogItem, contextShow, left, top, buttonListDrawer, dialogTop, dialogLeft, colorType, buttons, operationButtons, fieldHandlers, roleType, operationWidth, resourceType,operateWidth } = toRefs(state);
const tableData = () => {
  if (customTable.value){
    customTable.value.resetScrollPosition();
  }
  return pageList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};
watch(filterText, (val) => {
  treeRef.value!.filter(val);
});
watch(contextShow, (value) => {
  if (value) {
    document.body.addEventListener("click", closeMenu);
  } else {
    document.body.removeEventListener("click", closeMenu);
  }
});
function closeMenu() {
  contextShow.value = false;
}
onMounted(() => {
  state.column = [
    { header: "PageName", field: "name", hide: false },
    { header: "URL", field: "url", hide: false },
    { header: "PageType", field: "type", hide: false },
    { header: "serialNo", field: "seq", hide: false },
    { header: "status", field: "status", hide: false },
    { header: "founder", field: "createUserName", hide: false },
    { header: "createTime", field: "createTime", hide: false },
    { header: "regenerator", field: "lastUpdateUserName", hide: false },
    { header: "Updatetime", field: "lastUpdateTime", hide: false },
  ];
  getAllCatalog(); //目录树
  handleQuery();
});
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}
/****************************** 目录树 start *****************************/
const filterNode = (value: string, data: Tree) => {
  // 过滤树
  if (!value) return true;
  return data.label.includes(value);
};
function treeNodeClick(node: any) {
  // 选择目录
  state.catalogItem = node;
  state.queryParams.params.catalogId = node.id;
  handleQuery();
}
// 获取目录树
function getAllCatalog() {
  getCatalogTree()
    .then((res: any) => {
      state.menuData = res.data;
      state.treeData = [
        {
          catalogId: "",
          label: "目录",
          children: res.data,
        },
      ] as any;
    })
    .catch(() => { });
}
// 目录右键菜单
function openMenu(node: any, e: MouseEvent) {
  treeNodeClick(node.data);
  const menuMinWidth = 105;
  const offsetLeft = proxy?.$el.getBoundingClientRect().left; // container margin left
  const offsetWidth = proxy?.$el.offsetWidth; // container width
  const maxLeft = offsetWidth - menuMinWidth; // left boundary
  const l = e.clientX - offsetLeft + 30; // 15: margin right
  if (l > maxLeft) {
    left.value = maxLeft;
  } else {
    left.value = l;
  }
  top.value = e.clientY - (app.menuMode == "vertical" ? 60 : 80);
  contextShow.value = true;
}
// 判断目录是否处于启用状态
function isEnable() {
  try {
    return state.catalogItem.relObj.status ? true : false;
  } catch (err) {
    return false;
  }
}
// 禁用目录
function disableCatalog() {
  ElMessageBox.confirm(t('label.confirm') + t('label.forbidden') + t('label.catalogue') + '?', t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    cancelButtonClass:  app.colorStyle === 'light' ?'btnCancel_disable' : '',
    confirmButtonClass: app.colorStyle === 'light' ?'btnConfirm_disable' : '',
    type: "warning",
  })
    .then(() => {
      disableCatalogData({
        data: {
          dataId: state.catalogItem.id,
        },
      }).then(() => {
        proxy.$ElMessage.success(app.language === 'zh-cn' ? "禁用成功" : 'Disable successfully');
        getAllCatalog();
      });
    })
    .catch(() => { });
}
//启用目录
function enableCatalog() {
  ElMessageBox.confirm(t('label.confirm') + t('label.enable') + t('label.catalogue') + '?', t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    cancelButtonClass:  app.colorStyle === 'light' ?'btnCancel_enable' : '',
    confirmButtonClass: app.colorStyle === 'light' ?'btnConfirm_enable' : '',
    type: "warning",
  })
    .then(() => {
      enableCatalogData({
        data: {
          dataId: state.catalogItem.id,
        },
      }).then(() => {
        proxy.$ElMessage.success(app.language === 'zh-cn' ? "启用成功" : 'Enabled successfully');
        getAllCatalog();
      });
    })
    .catch(() => { });
}
//删除目录
function deleteCatalog() {
  ElMessageBox.confirm(t('label.confirm') + t('label.delete') + t('label.catalogue') + '?', t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    cancelButtonClass:  app.colorStyle === 'light' ?'btnCancel_delete' : '',
    confirmButtonClass: app.colorStyle === 'light' ?'btnConfirm_delete' : 'ExitConfirmButton',
  })
    .then(() => {
      deleteCatalogData({
        dataId: state.catalogItem.id,
      }).then(() => {
        proxy.$ElMessage.success(app.language === 'zh-cn' ? "删除成功" : 'Successfully deleted');
        getAllCatalog();
      });
    })
    .catch(() => { });
}

// 新增目录弹框
function addCatalog() {
  state.catalogItem = undefined;
  state.catalog = {
    title: app.language === 'zh-cn' ? "新增目录" : 'New directory',
    visible: true,
  };
}
// 更新目录弹框
function updateCatalog() {
  state.catalog = {
    title: app.language === 'zh-cn' ? "编辑目录" : 'Edit directory',
    visible: true,
  };
}

function selectParentId(node: any) {
  // 选择上级目录
  state.catalogForm.parentId = node.id;
}
// 清除上级目录
function clearCatalogParent() {
  state.catalogForm.parentId = null;
}
function cancelCatalog() {
  state.catalog.visible = false;
}
function catalogOpend() {
  catalogFormRef.value.resetFields();
  if (state.catalogItem) {
    state.catalogForm = {
      name: state.catalogItem.relObj.name,
      platform: Number(state.catalogItem.relObj.platform),
      parentId: state.catalogItem.relObj.parentId,
      seq: state.catalogItem.relObj.seq,
    };
  }
}
function submitCatalog() {
  catalogFormRef.value.validate((isValid: boolean) => {
    if (isValid) {
      if (state.catalogItem) {
        // 编辑
        let data = {
          data: { ...state.catalogForm, dataId: state.queryParams.params.catalogId },
        };
        updateCatalogData(data).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn' ? "修改成功" : 'Modified successfully');
          cancelCatalog();
          getAllCatalog();
        });
      } else {
        addCatalogData({ data: state.catalogForm }).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn' ? "新增成功" : 'New success');
          cancelCatalog();
          getAllCatalog();
        });
      }
    }
  });
}
function SearchBtn(data: any) {
  state.queryParams.params.url = data.value.url;
  handleQuery();
}
/****************************** 目录树 end *****************************/
function handleQuery() {
  getPageList(state.queryParams)
    .then((res: any) => {
      state.pageList = res.data.list;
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
      enablePage({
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
    cancelButtonClass:  app.colorStyle === 'light' ?'btnCancel_disable' : '',
    confirmButtonClass: app.colorStyle === 'light' ?'btnConfirm_disable' : '',
  })
    .then(() => {
      disablePage({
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
 * 删除页面
 */
function handleDelete(row: any) {
  state.selectItem = row;
  ElMessageBox.confirm(t('label.confirm') + t('label.delete') + '?', t('label.Tips'), {
    confirmButtonText: app.colorStyle === 'light' ? t('label.delete') : t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    cancelButtonClass:  app.colorStyle === 'light' ?'btnConfirm_delete' : '',
    confirmButtonClass: app.colorStyle === 'light' ?'ExitConfirmButton_light' : 'ExitConfirmButton',
  })
    .then(() => {
      deletePage({
        dataId: row.dataId,
      }).then(() => {
        proxy.$ElMessage.success(app.language === 'zh-cn' ? "删除成功" : 'Successfully deleted');
        cancel();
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

/**
 * 新增页面 dialog
 */
function handleAdd() {
  selectItem.value = undefined;
  dialog.value = {
    title: app.language === 'zh-cn' ? "新增页面" : 'New page',
    visible: true,
  };
}
/**
 * 编辑页面 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title: app.language === 'zh-cn' ? "编辑页面" : 'Edit page',
    visible: true,
  };
  state.selectItem = row;
}

function dialogOpend() {
  formDataRef.value.resetFields();
  state.formData.catalogId = state.catalogItem?.id || "";
  if (state.selectItem) {
    state.formData = {
      type: state.selectItem.type,
      name: state.selectItem.name,
      url: state.selectItem.url,
      catalogId: state.selectItem.catalogId,
      seq: state.selectItem.seq,
    };
  }
}

/**
 * 取消关闭弹窗
 */
function cancel() {
  state.dialog.visible = false;
}
/*选择目录树*/
function selectCatalog(node: any) {
  state.formData.catalogId = node.id;
}
// 清除所选目录
function clearPageCatalog() {
  state.formData.catalogId = null;
}
/**
 * 页面保存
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
        updatePage({ data: params }).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn' ? "修改成功" : 'Modified successfully');
          cancel();
          handleQuery();
        });
      } else {
        addPage({ data: state.formData }).then(() => {
          proxy.$ElMessage.success(app.language === 'zh-cn' ? "新增成功" : 'New success');
          cancel();
          handleQuery();
        });
      }
    }
  });
}
/******************  按钮清单 start  *****************/
function openButtonDrawer(row: any) {
  state.selectItem = row;
  state.buttonListDrawer.visible = true;
  state.buttonListDrawer.title = app.language === 'zh-cn' ? "按钮清单" : 'Button list';
}

/******************  按钮清单 end  *****************/
const getClorFun = (data: any) => {
  let colorStatus = {
    1: "status_indication_on_menu",
    0: "status_indication_off_menu",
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
</script>
<style lang="scss">
@import "./index.scss";
.dialog-btn-cancel,
.btnCancel_delete,
.btnCancel_enable,
.btnCancel_disable {
  background-image: linear-gradient(180deg, #FFFFFF 0%, #E0E6F2 100%);
  border: 1px solid #D0D4DF;
  box-shadow: inset 0 -2px 0 0 #D0D4DF;
  border-radius: 4px;
  color: var(--btnCancel-color) !important;
}
.dialog-btn-query,
.btnConfirm_delete,
.btnConfirm_enable,
.btnConfirm_disable {
  background-image: linear-gradient(180deg, #3399FF 0%, #0067CC 100%);
  box-shadow: inset 0 -2px 0 0 #00488F;
  border-radius: 4px;

}

.menu_select_cls_dialog {
  width: 235px;
  margin: 20px 40px 10px 0;
}

.resource_select_cls_dialog_type {
  margin:  20px 20px 0 0;;
}

.resource_select_cls_dialog {
  width: 220px;
  margin:  20px 50px 0 0;;
  // margin: 20px 0 10px 20px;
}

.status_indication_on_menu {
  position: absolute;
  left: 8px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #3e971d;
}

.status_indication_off_menu {
  position: absolute;
  left: 8px;
  top: var(--active-color-top);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #b51717;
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
.title_icon_cls {
  color: var(--txt-color)
}
</style>