<template>
    <!-- 用户清单的抽屉 -->
    <el-dialog v-model="userListDrawer.visible" width="47%"  @opened="userListDrawerOpened" @close="userListDrawer.visible = false" :top="dialogTop" :left="dialogLeft">
      <template #header>
        <div class="drawer-show-table-title">
          <!-- <svg-icon icon-class="close" width="20px" height="20px" @click="userListDrawer.visible = false"/> -->
          <span class="dialog_title_cls">{{userListDrawer.title}}</span>
        </div>
        <!-- <el-button type="primary"  style="margin: 10px;" @click="openAddUserDialog()" v-has-perm="['sys:user-group:designUser']" :class=" app.colorStyle === 'light'? 'btn-queryCls':''">{{app.language === 'zh-cn' ?'添加用户':"Add user"}}</el-button> -->
      </template>
      <el-table
        border
        :data="linkUserList"
        highlight-current-row
        row-key="id"
        style="width: 100%"
      >
        <el-table-column prop="account" :label="$t('label.AccountNumber')" show-overflow-tooltip></el-table-column>
        <el-table-column prop="name" :label="$t('label.name')" show-overflow-tooltip></el-table-column>
        <el-table-column prop="jobNo" :label="$t('label.JobNumber')" show-overflow-tooltip></el-table-column>
        <el-table-column prop="phone" :label="$t('label.MobilePhoneNumber')" show-overflow-tooltip></el-table-column>
        <el-table-column prop="email" :label="$t('label.mailbox')" show-overflow-tooltip></el-table-column>
        <el-table-column
          width="70"
          :label="$t('label.operation')"
          align="center"
          class-name="table-operation"
          fixed="right"
        >
          <template #default="scope">
            <el-button type="primary" link @click="deleteLinkUser(scope.row)" v-has-perm="['sys:user-group:userlist:delete']">{{ $t('label.delete') }}</el-button>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="userListDrawer.visible = false" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel') }}</el-button>
        <el-button type="primary"  style="margin: 10px;" @click="openAddUserDialog()" v-has-perm="['sys:user-group:designUser']" :class=" app.colorStyle === 'light'? 'btn-queryCls':''">{{app.language === 'zh-cn' ?'添加用户':"Add user"}}</el-button>
      </template>
    </el-dialog>
    <!-- 添加用户的弹窗  -->
    <AddUserDialog
      v-if="addUserDialog.visible"
      :selectGroup="[selectItem]"
      :selectedUsers="linkUserList"
      :addUserDialog="addUserDialog"
      @updateVisible="updateVisible"
      :app="app"
    ></AddUserDialog>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, getCurrentInstance } from 'vue';
import { ElForm, ElMessageBox,ElMessage } from 'element-plus';
import {
  getLinkUser, deleteLinkUserData
} from '@/api/userGroup';
import { useI18n } from 'vue-i18n'
import AddUserDialog from './addUserDialog.vue'
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { t } = useI18n()
const props = defineProps({
  userListDrawer: {
    type: Object
  },
  selectItem: {
    type: Object
  },
  app:{
    type: Object
  }
});

const { proxy }: any = getCurrentInstance();
const state = reactive({
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  linkUserList: [] as any,
  addUserDialog:{// 分配用户
    title: '分配用户',
    visible: false
  }
})
const {
  linkUserList,
  addUserDialog,
  dialogTop,
  dialogLeft
} = toRefs(state);

/******************************* 用户清单 start *****************************/
function userListDrawerOpened() {
  // 获取用户清单
  getLinkUser({dataId:props.selectItem!.dataId}).then((res)=>{
    state.linkUserList = res.data;
  }).catch(()=>{})
}
// 删除关联的用户
function deleteLinkUser(row: any) {
  ElMessageBox.confirm(
    t('label.confirm') + t('label.delete') +t('label.UserName')+ '?',
    t('label.Tips'),
    {
      confirmButtonText: props.app.colorStyle === 'light' ? t('label.delete') : t('label.save'),
      cancelButtonText: t('label.cancel'),
      type: 'warning',
      cancelButtonClass:  props.app.colorStyle === 'light' ?'btnConfirm_delete' : '',
      confirmButtonClass: props.app.colorStyle === 'light' ?'ExitConfirmButton_light' : 'ExitConfirmButton',
    }
  )
    .then(() => {
      deleteLinkUserData({
        data:{
          userId: row.dataId,
          groupId: props.selectItem!.dataId
        }
      }).then(() => {
        proxy.$ElMessage.success(props.app.language === 'zh-cn' ? "删除用户成功" :'Succeeded in deleting the user');
        userListDrawerOpened();
      });
    })
    .catch(() => {
      ElMessage({
        message: t('label.undeleted'),
        type: "info",
        // duration:3000
      });

    })
}
// 添加用户弹框
function openAddUserDialog() {
  state.addUserDialog.visible = true;
  state.addUserDialog.title = props.app.language === 'zh-cn' ? "分配用户" :'Assigned user';
}
function updateVisible() {
  state.addUserDialog.visible = false;
  userListDrawerOpened();
}

</script>
<style lang="scss">
.btn-queryCls{
  background-image: var(--button-bg-gradient);
  box-shadow: var(--button-bg-shadow);
  border-radius: var(--button-border-radius);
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
.dialog_title_cls{
  color: var(--txt-color);
  font-size: 13px
}
</style>
