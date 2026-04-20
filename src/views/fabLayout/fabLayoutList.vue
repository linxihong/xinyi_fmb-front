<template>
  <div class="vue-element-page-wrap_fabLayoutList">
    <div ref="topArea">
      <Searchbar :formItemList="formItemList" @search="SearchBtn" :searchbarButtons="searchbarButtons" />
    </div>
    <div class="vue-element-page-table">
      <PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @update-list="handleUpdateList"
        :app="app" :operateWidth="operateWidth" />
      <el-table ref="customTable" :data="tableData()" :style="{ width: '100%', height: tableMaxHeight - 20 + 'px' }
        " :default-expand-all="true">
        <el-table-column type="expand">
          <template #default="props">
            <el-table :data="props.row.family" style="padding: 0 0 0 30px;background-color: #040404;">
              <el-table-column :label="$t('label.ModelingName')" prop="layoutName" />
              <el-table-column :label="$t('label.Factory')" prop="factoryName" />
              <!-- <el-table-column :label="$t('label.ModelingSequence')" prop="layoutOrder" /> -->
              <el-table-column :label="$t('label.VersionNumber')" prop="version" />
              <el-table-column fixed="right" :label="$t('label.operation')" width="anto">
                <template #default="scope">
                  <el-button link type="primary" size="small" @click="view(scope.row)"
                    v-has-perm="['sys:modeling:view']">
                    {{ $t('label.view') }}
                  </el-button>
                  <el-button link type="primary" size="small" v-has-perm="['sys:modeling:update']"
                    @click="handleUpdate(scope.row)">
                    {{ $t('label.edit') }}
                  </el-button>
                  <el-button link :type="scope.row.state === 'Y' ? 'info' : 'primary'" size="small"
                    v-has-perm="['sys:modeling:publish']" @click="handlePublish(scope.row)"> {{
                      scope.row.state === 'Y' ? $t('label.Cancel') + $t('label.publish') : $t('label.publish')
                    }}</el-button>
                  <el-button link type="primary" size="small" v-has-perm="['sys:modeling:delete']"
                    @click="handleDelete(scope.row)"> {{
                      $t('label.delete') }}</el-button>
                </template>
              </el-table-column>
            </el-table>
          </template>
        </el-table-column>
        <template v-for="(col, index) in column" :key="index">
          <el-table-column :label="getheadTextFun(col.header)" show-overflow-tooltip
            :width="col.width ? col.width : 'anto'" style="background-color: blue;">
            <template #default="scope">
              {{ scope.row[col.field] }}
            </template>
          </el-table-column>
        </template>
      </el-table>
      <div class="pagination_cls">
        <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
          small :page-sizes="[20, 50, 100]" :page-size="pageSize" layout="->,total, sizes, prev, pager, next, jumper"
          :total="currentTotal">
        </el-pagination>
      </div>
    </div>

  </div>
</template>

<script lang="ts">
export default {
  name: "fabLayoutList",
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, getCurrentInstance, nextTick, computed } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { getFabLayoutList, deleteFabLayout, getLayoutList, release } from "@/api/fabLayout.js";
import Searchbar from "../components/form/formItem/SearchBar.vue";
import { isEmpty, isNotEmpty, getTableMaxHeight } from "@/utils/common";
import { useRoute, useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import PageTableOperate from "../components/form/formItem/PageTableOperate.vue";
import CustomTable from "../components/form/formItem/CustomTable.vue";
import { useI18n } from 'vue-i18n'
import useStore from "@/store";
const topArea = ref(null);
const customTable = ref(null);
const { app } = useStore();
const { t } = useI18n()
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const queryFormRef = ref(ElForm);
const router = useRouter();
const formItemList = [
  {
    label: 'ModelingName',
    param: "layoutName",
    type: "input",
    width: 260,
    span: 3
  },
];
const state = reactive({
  currentPage: 1,
  pageSize: 20,
  currentTotal: 0,
  operateWidth: '94%',
  fieldHandlers: [],
  searchbarButtons: [
    {
      type: "search",
      buttonType: "",
      text: "Query",
      perms: ["sys:modeling:search"],
      // iconClass: "el-icon-success",
    },
    {
      type: "reset",
      buttonType: "",
      text: "Reset",
      perms: ["sys:modeling:reset"],
      // iconClass: "el-icon-success",
    },
  ],
  // 搜索框下方 创建按钮那一行 --搜索栏按钮配置数组
  buttons: [
    {
      type: "add",
      buttonType: "",
      text: "create",
      perms: ["sys:modeling:add"],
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
      text: "view",
      handler: view,
      perms: ["sys:modeling:view"],
    },
    {
      text: "edit",
      handler: handleUpdate,
      perms: ["sys:modeling:update"],
    },
    {
      text: "publish",
      handler: handlePublish,
      perms: ["sys:modeling:publish"],
    },
    {
      text: "delete",
      handler: handleDelete,
      perms: ["sys:modeling:delete"],
    },
  ],
  rsa: "",
  queryParams: {
    params: {
      layoutName: "",
    },
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  layoutList: [] as any,
  column: [] as any,
  currentTime: "",
});
const { queryParams, total, loading, layoutList, column, currentTotal, currentPage, pageSize, currentTime, buttons, fieldHandlers, operationButtons, operateWidth, searchbarButtons } = toRefs(state);
const tableData = () => {
  return layoutList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};
onMounted(() => {
  state.column = [
    { header: 'ModelingName', field: "LAYOUTNAME", hide: false },
    { header: "Factory", field: "FACTORYNAME", hide: false },
    { header: "ModelingSequence", field: "LAYOUTORDER", hide: false },
    // { header: "ModelingType", field: "LAYOUTTYPE", hide: false },
    { header: "VersionNumber", field: "VERSION", hide: false },
  ];
  handleQuery();
});
// 更新列
function handleUpdateList(col: any) {
  state.column = col;
}

function handleQuery() {
  // let p = {
  //   queryName: "GetLayout",
  //   versionCode: "V0001",
  //   bindMap: {
  //     LAYOUTNAME: "",
  //   },
  // };
  getLayoutList(queryParams.value.params.layoutName).then((res) => {
    let list = null;
    if (!isEmpty(queryParams.value.params.layoutName)) {
      list = res.data.filter(function (item: any) {
        return item.LAYOUTNAME.includes(queryParams.value.params.layoutName);
      });
    } else {
      list = res.data;
    }

    state.layoutList = list;
    state.currentTotal = list.length;
    // const listLengths = useListLengths();
    // listLengths.updateMaxLength(state.total);
    showCurrentTime();
    if(customTable.value){
        customTable.value.setScrollTop(0);
    }
  });
}
function SearchBtn(data) {
  queryParams.value.params.layoutName = data.value.layoutName;
  handleQuery();
}
function getheadTextFun(data) {
  return t(`label.${data}`) || data
}
function handleSizeChange(val) {
  state.pageSize = val;
  handleQuery()
}
function resetQuery() {
  queryFormRef.value.resetFields();
  state.queryParams.params = {};
  handleQuery();
}
function handleCurrentChange(val) {
  state.currentPage = val;
  handleQuery()
}
function showCurrentTime() {
  let date = new Date();
  state.currentTime = date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate() + " " + date.getHours() + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
}

function view(row: any) {
  localStorage.setItem("layoutName", row.layoutName);
  localStorage.setItem("layoutId", row.id);

  router.push({ name: "fabLayoutDashboard" });
}

function handlePublish(row: any) {
  ElMessageBox.confirm(
    app.language === 'zh-cn' ? `是否要${row.state === 'Y' ? '取消发布' : '发布'}?` : 'Publish or not',
    app.language === 'zh-cn' ? '提示' : 'Tips',
    {
      confirmButtonText: app.language === 'zh-cn' ? '确认' : 'save',
      cancelButtonText: app.language === 'zh-cn' ? '取消' : 'cancel',
      type: 'warning',
    }
  )
    .then(() => {
      let p = {
        "state": row.state === 'Y' ? 'N' : 'Y',
        "id": row.id,
      }
      release(p).then(res => {
        if (res.code === '0') {
          ElMessage({
            message: app.language === 'zh-cn' ? '操作成功' : "Successful operation",
            type: "success",
          });
          handleQuery()
        }

      })

    })
    .catch(() => {

    })
}
function handleUpdate(row: any) {
  localStorage.setItem("layoutName", row.layoutName);
  router.push("/fabLayout/editFabLayout/" + row.id);
}

function handleDelete(row: any) {
  ElMessageBox.confirm(t('label.confirm') + t('label.delete') + row.layoutName + "？", t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    cancelButtonClass: app.colorStyle === 'light' ? 'btnCancel_delete' : '',
    confirmButtonClass: app.colorStyle === 'light' ? 'btnConfirm_delete' : 'ExitConfirmButton',
  })
    .then(() => {
      let p = {
        id: row.id,
      };

      deleteFabLayout(p).then((res) => {
        ElMessage({
          message: t('label.AlreadyRemoved'),
          type: "success",
        });
        handleQuery();
      });
    })
    .catch((error) => {
      //console.log(error);
    });
}

function handleAdd() {
  router.push("/fabLayout/createFabLayout");
}
</script>
<style scoped lang="scss">
.pagination_cls {
  margin-top: 18px;
}

:deep(.el-table .el-table__empty-block) {
  background-color: #040404;

}

:deep(.el-pagination--small .el-pager li) {
  margin: 4px;
}

:deep(.el-pagination .el-pager .number.is-active) {
  color: #fff;
}

.pagination_cls :deep(.el-pagination .btn-prev .el-icon) {
  color: #a8abb2 !important;
}

.pagination_cls :deep(.el-pagination .btn-next .el-icon) {
  color: #a8abb2 !important;
}

// :deep(.el-pagination .btn-prev){
//   background-color: #a8abb2 !important;
// }
:deep(.el-table--enable-row-transition .el-table__body td.el-table__cell) {
  padding: 0px;
}

:deep(.el-icon) {
  color: #ffffff !important;
}
</style>
<style lang="scss">
.ExitConfirmButton {
  background: red;
  color: #fff !important;
}

.btnCancel_delete {
  background-image: linear-gradient(180deg, #FFFFFF 0%, #E0E6F2 100%);
  border: 1px solid #D0D4DF;
  box-shadow: inset 0 -2px 0 0 #D0D4DF;
  border-radius: 4px;
  color: var(--btnCancel-color) !important;
}

.btnConfirm_delete {
  background-image: linear-gradient(180deg, #3399FF 0%, #0067CC 100%);
  box-shadow: inset 0 -2px 0 0 #00488F;
  border-radius: 4px;

}

.vue-element-page-wrap_fabLayoutList {
  margin-top: 5px;
}
</style>
