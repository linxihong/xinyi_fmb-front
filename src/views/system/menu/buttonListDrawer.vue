<template>
  <!-- 按钮清单的抽屉 -->
  <el-dialog v-model="buttonListDrawer.visible" width="47%" @opened="buttonListDrawerOpened"
    @close="buttonListDrawer.visible = false" :top="dialogTop" :left="dialogLeft">
    <template #header>
      <div class="drawer-show-table-title">
        <!-- <svg-icon icon-class="close" width="20px" height="20px" @click="buttonListDrawer.visible = false" /> -->
        <span class="dialog_title_cls">{{ buttonListDrawer.title }}</span>
      </div>
      <!-- <el-button type="primary" style="margin: 10px" @click="addButtonLine()" class="btn-queryCls"
        v-has-perm="['sys:resource:buttonlist:add']">{{ app.language === 'zh-cn' ? "添加按钮" : 'Add button' }}</el-button> -->
    </template>
    <el-table border :data="linkButtonList" highlight-current-row row-key="dataId" style="width: 100%">
      <el-table-column prop="name" :label="$t('label.name')" show-overflow-tooltip>
        <template #default="scope">
          <el-input v-if="isEditable(scope.$index)" v-model="scope.row.name"></el-input>
          <span v-else>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="perm" :label="$t('label.identification')" show-overflow-tooltip>
        <template #default="scope">
          <el-input v-if="isEditable(scope.$index)" v-model="scope.row.perm"></el-input>
          <span v-else>{{ scope.row.perm }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="status" :label="$t('label.status')" show-overflow-tooltip>
        <template #default="scope">
          <el-select v-if="isEditable(scope.$index)" v-model="scope.row.status">
            <el-option v-for="item in allStatus" :key="item.value" :label="item.label" :value="item.value"> </el-option>
          </el-select>
          <span v-else>
            <span v-if="scope.row.status" class="table-status-active">{{ app.language === 'zh-cn' ? "启用" : 'enable'
              }}</span>
            <span v-else class="table-status-inActive">{{ app.language === 'zh-cn' ? "禁用" : 'forbidden' }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="remark" :label="$t('label.remark')" show-overflow-tooltip>
        <template #default="scope">
          <el-input v-if="isEditable(scope.$index)" v-model="scope.row.remark"></el-input>
          <span v-else>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column width="180" :label="$t('label.operation')" align="center" class-name="table-operation"
        fixed="right">
        <template #default="scope">
          <el-button type="primary" v-if="isEditable(scope.$index)" link @click="saveLinkButton(scope.row)">{{
           $t('label.save')}}</el-button>
          <div class="splitLine" v-if="isEditable(scope.$index)"></div>
          <el-button type="primary" v-if="isEditable(scope.$index)" link @click="cancelSaveButton">{{ $t('label.Cancel')
            }}</el-button>
          <el-button type="primary" v-else link @click="updateLinkButton(scope.row, scope.$index)">{{ $t('label.edit')
            }}</el-button>
          <div class="splitLine"></div>
          <el-button type="primary" link @click="deleteLinkButton(scope.row, scope.$index)">{{ $t('label.delete')
            }}</el-button>
        </template>
      </el-table-column>
    </el-table>
    <template #footer>
    <el-button @click="buttonListDrawer.visible = false" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel') }}</el-button>
    <el-button type="primary"  style="margin: 10px;" @click="addButtonLine()" v-has-perm="['sys:resource:buttonlist:add']" :class=" app.colorStyle === 'light'? 'btn-queryCls':''">{{app.language === 'zh-cn' ?'添加按钮':"Add button"}}</el-button>
  </template>
  </el-dialog>

</template>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, getCurrentInstance } from "vue";
import { ElForm, ElMessageBox } from "element-plus";
import { addLinkButtonData, deleteLinkButtonData, getLinkButton, updateLinkButtonData } from "@/api/menu";
import { useI18n } from 'vue-i18n'
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { t } = useI18n()
const props = defineProps({
  buttonListDrawer: {
    type: Object,
  },
  selectItem: {
    type: Object,
  },
  app: {
    type: Object,
  },
});

const { proxy }: any = getCurrentInstance();
const state = reactive({
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  linkButtonList: [] as any,
  buttonItem: undefined as any,
  activeIndex: -1,
  allStatus: [
    { label: props.app.language === 'zh-cn' ? "禁用" : 'forbidden', value: 0 },
    { label: props.app.language === 'zh-cn' ? "启用" : 'enable', value: 1 },
  ],
});
const { linkButtonList, buttonItem, allStatus, dialogTop, dialogLeft } = toRefs(state);

/******************************* 按钮清单 start *****************************/
function buttonListDrawerOpened() {
  // 获取按钮清单
  getLinkButton({ dataId: props.selectItem!.dataId })
    .then((res) => {
      state.linkButtonList = res.data;
    })
    .catch(() => { });
}
// table item 是否可编辑
function isEditable(index: number) {
  return index === state.activeIndex;
}
// 删除关联的按钮
function deleteLinkButton(row: any, index: number) {
  if (!row.dataId) {
    // 如果当前是新增的数据，还未保存，直接前端删除，无需掉接口
    state.linkButtonList.splice(index, 1);
    return;
  }
  ElMessageBox.confirm(t('label.confirm') + t('label.delete') +  t('label.button') +'?', t('label.Tips'), {
    confirmButtonText: t('label.save'),
    cancelButtonText: t('label.cancel'),
    type: "warning",
    cancelButtonClass:  props.app.colorStyle === 'light' ?'btnCancel_delete' : '',
    confirmButtonClass: props.app.colorStyle === 'light' ?'btnConfirm_delete' : 'ExitConfirmButton',
  })
    .then(() => {
      let params = {
        dataId: row.dataId,
      };
      deleteLinkButtonData({ data: params }).then(() => {
        proxy.$ElMessage.success(props.app.language === 'zh-cn' ? "删除成功" : 'Successfully deleted');
        buttonListDrawerOpened();
      });
    })
    .catch(() => { });
}
// 点击添加按钮
function addButtonLine() {
  // 判断是否存在未保存的元素
  let flag = false;
  let idx = 0;
  for (let i = 0; i < state.linkButtonList.length; i++) {
    if (!state.linkButtonList[i].name || !state.linkButtonList[i].perm) {
      flag = true;
      idx = i;
      break;
    }
  }
  if (flag) {
    proxy.$ElMessage.warning(props.app.language === 'zh-cn' ? "请完善第" + (idx + 1) + "按钮清单项" : "Please perfect control" + (idx + 1) + "Button list entry");
    return;
  }
  state.buttonItem = undefined;
  state.linkButtonList.push({
    name: "",
    perm: "",
    status: 1,
    remark: "",
  });
  state.activeIndex = state.linkButtonList.length - 1;
}
// 点击编辑按钮
function updateLinkButton(row: any, index: number) {
  state.buttonItem = row;
  state.activeIndex = index;
}
// 保存新增或者编辑的数据
function saveLinkButton(row: any) {
  let params = {
    name: row.name,
    perm: row.perm,
    status: row.status,
    remark: row.remark,
  };
  if (state.buttonItem) {
    // 编辑
    updateLinkButtonData({
      data: {
        dataId: state.buttonItem.dataId,
        menuId: props.selectItem!.dataId,
        ...params,
      },
    })
      .then((res) => {
        proxy.$ElMessage.success(props.app.language === 'zh-cn' ? "编辑成功" : 'Edit successfully');
        buttonListDrawerOpened();
        state.activeIndex = -1;
      })
      .catch(() => { });
  } else {
    // 新增
    addLinkButtonData({
      data: {
        menuId: props.selectItem!.dataId,
        ...params,
      },
    })
      .then((res) => {
        proxy.$ElMessage.success(props.app.language === 'zh-cn' ? "新增成功" : 'New successfully');
        buttonListDrawerOpened();
        state.activeIndex = -1;
      })
      .catch(() => { });
  }
}
// 取消保存
function cancelSaveButton() {
  state.activeIndex = -1;
}
</script>
<style lang="scss">
.ExitConfirmButton {
  background: red;
  color: #fff !important;
}

.dialog_title_cls {
  color: var(--txt-color);
  font-size: 13px
}
.btn-queryCls{
  background-image: var(--button-bg-gradient);
  box-shadow: var(--button-bg-shadow);
  border-radius: var(--button-border-radius);
}
.btnCancel_delete{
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
</style>
