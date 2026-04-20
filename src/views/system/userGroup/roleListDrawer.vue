<template>
    <!-- 角色清单的抽屉 -->

    <el-dialog v-model="roleListDrawer.visible" width="47%" @opened="userListDrawerOpened"  @close="roleListDrawer.visible = false" :top="dialogTop" :left="dialogLeft">
      <template #header>
        <div class="drawer-show-table-title">
          <!-- <svg-icon icon-class="close" width="20px" height="20px" @click="roleListDrawer.visible = false"/> -->
          <span class="dialog_title_cls">{{roleListDrawer.title}}</span>
        </div>
        <!-- <el-button type="primary" style="margin: 10px;" @click="openAddRoleDialog()" v-ha s-perm="['sys:user-group:designRole']" :class=" app.colorStyle === 'light'? 'btn-queryCls':''">{{app.language === 'zh-cn' ?'添加角色':"Add role"}}</el-button> -->
      </template>
      <el-table
        border
        :data="linkRoleList"
        highlight-current-row
        row-key="id"
        style="width: 100%"
      >
        <el-table-column prop="code" :label="$t('label.RoleCoding')" show-overflow-tooltip></el-table-column>
        <el-table-column prop="name" :label="$t('label.RoleName')" show-overflow-tooltip></el-table-column>
        <el-table-column prop="remark" :label="$t('label.remark')" show-overflow-tooltip></el-table-column>
        <el-table-column
          width="70"
          :label="$t('label.operation')"
          align="center"
          class-name="table-operation"
          fixed="right"
        >
          <template #default="scope">
            <el-button type="primary" link @click="deleteLinkRole(scope.row)" v-has-perm="['sys:user-group:rolelist:delete']">{{ $t('label.delete') }}</el-button>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="roleListDrawer.visible = false" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel') }}</el-button>
        <el-button type="primary"  style="margin: 10px;" @click="openAddRoleDialog()" v-has-perm="['sys:user-group:designRole']" :class=" app.colorStyle === 'light'? 'btn-queryCls':''">{{app.language === 'zh-cn' ?'添加角色':"Add role"}}</el-button>
      </template>
    </el-dialog>



    <!-- 添加角色的弹窗  -->
    <AddRoleDialog
      v-if="addRoleDialog.visible"
      :selectGroup="[selectItem]"
      :selectedRoles="linkRoleList"
      :addRoleDialog="addRoleDialog"
      @updateVisible="updateVisible"
      :app="app"
    ></AddRoleDialog>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, getCurrentInstance } from 'vue';
import { ElForm, ElMessageBox,ElMessage  } from 'element-plus';
import {
  getLinkRole, deleteLinkRoleData
} from '@/api/userGroup';
import { useI18n } from 'vue-i18n'
import AddRoleDialog from './addRoleDialog.vue'
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { t } = useI18n()

const props = defineProps({
  roleListDrawer: {
    type: Object
  },
  selectItem: {
    type: Object
  },
  app:{
    type: Object
  }
});
onMounted(() =>{
  console.log("角色接口")
  roleListDrawerOpened()

})
const { proxy }: any = getCurrentInstance();
const state = reactive({
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  linkRoleList: [] as any,
  addRoleDialog:{// 分配角色
    title: '分配角色',
    visible: false
  }
})
const {
  linkRoleList,
  addRoleDialog,
  dialogTop,
  dialogLeft
} = toRefs(state);

/******************************* 角色清单 start *****************************/
function roleListDrawerOpened() {
  // 获取角色清单
  getLinkRole({dataId:props.selectItem!.dataId}).then((res)=>{
    state.linkRoleList = res.data;
  }).catch(()=>{})
}
// 删除关联的角色
function deleteLinkRole(row: any) {
  ElMessageBox.confirm(
    t('label.confirm') + t('label.delete') +t('label.RoleName')+ '?',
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
      deleteLinkRoleData({
        data:{
          roleId: row.dataId,
          groupId: props.selectItem!.dataId
        }
      }).then(() => {
        proxy.$ElMessage.success(props.app.language === 'zh-cn' ? "删除角色成功" :'Succeeded in deleting the role');
        roleListDrawerOpened();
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
// 添加角色弹框
function openAddRoleDialog() {
  state.addRoleDialog.visible = true;
  state.addRoleDialog.title = props.app.language === 'zh-cn' ? "分配角色" :'Assign roles';
}
function updateVisible() {
  state.addRoleDialog.visible = false;
  roleListDrawerOpened();
}

</script>
<style scoped lang="scss">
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
.btn-queryCls {
  background-image: var(--button-bg-gradient);
  box-shadow: var(--button-bg-shadow);
  border-radius: var(--button-border-radius);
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
