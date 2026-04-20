<template>
    <!-- 添加用户的弹窗  -->
    <el-dialog
      :key="Math.random()"
      :title="addUserDialog.title"
      width="80%"
      v-model="addUserDialog.visible"
      @opened="addUserDialogOpened"
      destroy-on-close
      @closed="addUserDialogClose"
    >
      <div class="vue-element-page-wrap">
        <el-row class="page-search" justify="space-between" align="middle">
          <el-form ref="queryFormRef" :model="queryParams" :inline="true">
            <el-row :gutter="20">
              <el-col :span="5">
                <el-form-item :label="$t('label.UserName')" prop="params.text">
                  <el-input v-model="queryParams.params.text" :placeholder="$t('label.input') + $t('label.JobNumber')" style="width: 155px;"/>
                  <!-- <CustomInput
                    v-model:params="queryParams.params.text"
                    placeholder="用户名称"
                    clearable
                    @keyUpEvent="handleQuery"
                  /> -->
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <div class="page-search-btns">
            <el-button @click="handleQuery" class="btn-queryCls" >{{ $t('label.Query') }}</el-button>
            <el-button @click="resetQuery" class="btn-cancels" >{{ $t('label.Reset') }}</el-button>
          </div>
        </el-row>

        <div class="vue-element-page-table">
          <div class="page-table-operate">
            <!-- <span>更新时间：{{currentTime}}</span> -->
            <div class="page-table-operateBtns">
              <el-popover :persistent="false" placement="right" popper-class="config-table-wrap" trigger="click">
                <template #reference>
                  <el-button class="operateBtns-setting btn-cancels">
                    <el-icon><Setting /></el-icon>
                    <!-- <svg-icon icon-class="table_title" width="16px" height="16px"/> -->
                  </el-button>
                </template>
                <ConfigTable :list="column" @updateList="updateList"/>
              </el-popover>
            </div>
          </div>
          <el-table
            border
            ref="allUserTableRef"
            :data="tableData()"
            highlight-current-row
            row-key="dataId"
            style="width: 100%;height: 90%;"
            @selection-change="handleSelectionChange"
          >
            <el-table-column
              type="selection"
              width="40"
              align="center"
              :selectable="checkSelectable"
            />
            <template
              v-for="(col,index) in column"
              :key="index"
            >
              <el-table-column
                v-if="!col.hide"
                :label="getheadTextFun(col.header)"
                show-overflow-tooltip
              >
                <template #default="scope">
              <span v-if="col.field === 'status'">
                <span v-if="scope.row[col.field]" class="table-status-active">{{ $t('label.enable') }}</span>
                <span v-else class="table-status-inActive">{{ $t('label.forbidden') }}</span>
              </span>
                  <span v-else>{{ scope.row[col.field] }}</span>
                </template>
              </el-table-column>
            </template>
            <template v-slot:empty>
              <svg-icon icon-class="noData" width="160px" height="160px"/>
            </template>
          </el-table>
          <pagination
            v-if="total>0"
            :total="total"
            v-model:pageNumTo="queryParams.pageNum"
            v-model:pageSizeTo="queryParams.pageSize"
            @pagination="handleQuery"
            style="padding: 0;"
          />
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="addUserDialogClose" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel') }}</el-button>
          <el-button @click="saveLinkUser" :class="getButtonStyle(app.colorStyle, 'query')">{{ $t('label.save') }}</el-button>
        </span>
      </template>
    </el-dialog>
</template>

<script lang="ts" setup>
import {reactive, ref, onMounted, toRefs, getCurrentInstance, watch, computed, nextTick} from 'vue';
import { ElForm, ElMessageBox,ElTable  } from 'element-plus';
import {
  enableUserList, saveLinkUserData,
} from '@/api/userGroup';
import { useI18n } from 'vue-i18n'
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { t } = useI18n()

const props = defineProps({
  selectedUsers: {
    type: Array as any,
  },
  addUserDialog: {
    type: Object
  },
  selectGroup: {
    type: Object
  },
  app: {
    type: Object
  },
});

const queryFormRef = ref(ElForm);
const { proxy }: any = getCurrentInstance();
const allUserTableRef = ref<InstanceType<typeof ElTable>>()

const state = reactive({
  currentTime:'',
  queryParams: {
    params: {
      text:''
    },
    pageNum: 1,
    pageSize: 10
  },
  total: 0,
  column: [] as any,
  allUserList: [] as any,
  multiSelection: [] as any
})
const {
  currentTime,
  queryParams,
  column,
  total,
  allUserList,
  multiSelection
} = toRefs(state);
const emit = defineEmits(['updateVisible']);
onMounted(() => {
  state.column = [
    { header: 'AccountNumber',field:'account',hide: false },
    { header: 'name',field:'name',hide: false },
    { header: 'JobNumber',field:'jobNo',hide: false },
    { header: 'MobilePhoneNumber',field:'phone',hide: false },
    { header: 'mailbox',field:'email',hide: false },
  ]
  handleQuery();
});
const tableData = () => {
  return allUserList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};
// 更新列
function updateList(col: any) {
  state.column = col;
}
function handleQuery() {
  enableUserList(state.queryParams)
    .then((res:any)=>{
      state.allUserList = res.data.list;
      state.total = res.data.total;
      showCurrentTime();
    })
    .catch(() => {});
}
function resetQuery() {
  queryFormRef.value.resetFields();
  handleQuery();
}
function showCurrentTime() {
  let date = new Date()
  state.currentTime = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate() + ' ' + date.getHours() + ":" +
    (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds())
}
// 处理回显数据
function checkSelectable(row:any,index: any) {
  let flag = true;
  for(let i=0;i<props.selectedUsers.length;i++) {
    if(row.dataId === props.selectedUsers[i].dataId) {
      flag = false;
      break;
    }
  }
  return flag;
}
// 分配的用户弹框打开后
function addUserDialogOpened() {
  state.allUserList.forEach((item:any,index: number)=>{
    props.selectedUsers.forEach((child:any)=>{
      if(item.dataId == child.dataId) {
        allUserTableRef.value!.toggleRowSelection(state.allUserList[index], true)
      }
    })
  })
}
const handleSelectionChange = (val: any) => {
  state.multiSelection = val;
}
function saveLinkUser() {
  let sourceIds:any = [];
  let relIds:any = [];
  props.selectGroup!.forEach((item:any)=>{
    sourceIds.push(item.dataId)
  });
  state.multiSelection.forEach((item:any)=>{
    relIds.push(item.dataId);
  })

  let params = {
    data:{
      sourceIds:sourceIds,
      relIds: relIds
    }
  }
  saveLinkUserData(params).then(() => {
    proxy.$ElMessage.success( props.app.language === 'zh-cn' ? "分配成功" :'Allocation success');
    addUserDialogClose();
  });
}
function getheadTextFun(data) {
  return t(`label.${data}`) || data
}
function addUserDialogClose() {
  emit('updateVisible');
}
</script>
<style scoped lang="scss">
.dialog-btn-cancel {
  background-image: linear-gradient(180deg, #FFFFFF 0%, #E0E6F2 100%);
  border: 1px solid #D0D4DF;
  box-shadow: inset 0 -2px 0 0 #D0D4DF;
  border-radius: 4px;
  color: var(--btnCancel-color) !important;
}
.dialog-btn-query {
  background-image: linear-gradient(180deg, #3399FF 0%, #0067CC 100%);
  box-shadow: inset 0 -2px 0 0 #00488F;
  border-radius: 4px;

}
.btn-queryCls {
  background-image: var(--button-bg-gradient);
  box-shadow: var(--button-bg-shadow);
  border-radius: var(--button-border-radius);
}

.btn-cancels {
  background-color: var(--btn-cancel-bg);
  color: var(--btn-cancel-text-color);
  // background: var(--button-bg-gradient);
  // background-image: var(--button-cancel-bg-gradien);
  border: var(--btn-cancel-border);
  box-shadow: var(--button-cancel-shadow);
  border-radius: var(--button-border-radius);
}

.btn-cancels :hover {
  color: var(--button-hover-color) !important;
}
</style>
