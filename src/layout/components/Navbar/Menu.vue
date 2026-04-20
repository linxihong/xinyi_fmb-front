<template>
  <el-scrollbar>
    <div class="dropdown_cls">
      <el-dropdown class="menu-horizontal" v-for="(item, index) in routes" :key="index"
        @mouseover="showDropdown(item.id)">
        <span class="el-dropdown-link">
          <svg-icon :icon-class="item.label" class="icon_cls" width="18px" height="18px"></svg-icon>
          <span>{{ getLanguageType(item.label) }}</span>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item v-for="(w, x) in secondMenu" :key="x" class="dropdownItem_cls" @click="goPathUrl(w)">{{
              getLanguageDownType(w.text) }}</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </el-scrollbar>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, toRefs } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from 'vue-i18n'
import variables from "@/styles/variables.module.scss";
import useStore from "@/store";
// import { generateTitle } from "@/utils/i18n";
const { app } = useStore();
const { t } = useI18n()
const route = useRoute();
const router = useRouter();
const routes = computed<any>(() => app.routes);
const secondMenu = computed<any>(() => app.secondMenu);
// const middleTitlecls = computed<any>(() => route.path === '/fabLayout/fabLayoutDashboard');
const state = reactive({
  result: [] as any,
});
const { result } = toRefs(state);

onMounted(() => {
  state.result = [];
  setTimeout(() => {
    if (findParent(app.routes, route.path)) {
      app.setFirstMenu(state.result[0]);
      getSecondMenu(state.result[0]);
    }
  }, 500);
});

function showDropdown(command: string) {
  getSecondMenu(command);
}
function getLanguageType(data) {
  let obj = {
    '系统管理': 'SystemManagement',
    '工厂布局建模': 'FactoryLayoutModeling',
    '搬送任务管理': 'TransportTaskManagement',
    '料架管理': 'VehicleManagement',
    'AGV管理': 'AGVManagement',
    '设备管理': 'EquipmentManagement',
    '信息查询': 'InformationQuery',
    '监控看板': 'MonitoringBoard',
  }
  return t(`label.${obj[data]}`) || data;
}
function getLanguageDownType(data) {
  let textObj = {
    '用户组管理': 'UserGroupManagement',
    '布局建模列表': 'LayoutModelingList',
    '搬送任务管理': 'TransportTaskManagement',
    '搬送历史查询': 'TransferHistoryQuery',
    '自动搬送请求查询': 'AutomaticTransferRequestQuery',
    '搬送任务失败履历查询': 'TransferTaskFailureHistoryQuery',
    '料架位置历史查询': 'VehicleLocationHistoryQuery',
    '小车历史查询': 'CarHistoryQuery',
    '设备管理': 'EquipmentManagement',
    '上下料口管理': 'LoadingAndUnloadingPortManagement',
    '库位管理': 'StorageLocationManagement',
    '参数管理': 'ParameterManagement',
    '暂存仓管理': 'TemporaryStorageWarehouseManagement',
    '摄像头管理': 'CameraManagement',
    '设备报警查询': 'EquipmentAlarmQuery',
    '小车报警查询': 'CarAlarmQuery',
    '日志查询': 'LogQuery',
    '用户操作履历查询': 'UserOperationHistoryQuery',
    '工厂布局建模': 'FactoryLayoutModeling',
    '用户列表': 'UserList',
    '角色管理': 'RoleManagement',
    '菜单管理': 'MenuManagement',
    '料架管理': 'VehicleManagement',
    'AGV管理': 'AGVManagement',
    '监控看板': 'MonitoringBoard',
    '工厂布局监控':'PlantLayoutMonitoring',
    '颜色管理':'ColorManagement'
  }
  return t(`label.${textObj[data]}`) || data;
}
function goPathUrl(view: any) {
  let { url } = view.relObj || "";
  if (url) {
    if (url === "/monitor/fabBoard") {
      router.push({ name: "fabLayoutDashboards" });
    } else {
      return router.push(url);
    }
  }
}

function findParent(data: any, target: any) {
  for (let i in data) {
    let item = data[i];
    if (item.relObj.url === target) {
      //将查找到的目标数据加入结果数组中
      state.result.unshift(item.id);
      return true;
    }
    if (item.children && item.children.length > 0) {
      let ok = findParent(item.children, target);
      if (ok) {
        state.result.unshift(item.id);
        return true;
      }
    }
  }
  return false;
}

function getSecondMenu(id: any) {
  let allRoutes = app.routes;
  let secondRoutes: any;
  allRoutes.forEach((item) => {
    if (id === item.id) {
      secondRoutes = item.children;
    }
  });
  app.setFirstMenu(id);
  app.setSecondMenu(secondRoutes);
}
</script>
<style>
.el-tooltip__trigger:focus {
  outline: none;
}

/* 鼠标移入后展现的样式修改*/
.el-dropdown-menu__item:not(.is-disabled):hover {
  /* opacity: 0.3;   */
  font-family: PingFangSC-Medium;
  font-size: 15px;
  color: var(--dropdown-menu__item-text) !important;
  font-weight: 500;
  background: var(--dropdown-menu__item-bg);
  border-left: 2px solid var(--border-left-color);
}

/*下拉框字体颜色*/
.el-dropdown-menu--small .el-dropdown-menu__item {
  width: 100%;
  height: 40px;
  color: #ccc;
  font-size: 15px;
  text-align: center;
}
</style>
<style lang="scss" scoped>
.dropdown_cls {
  display: flex;
}

.el-dropdown-link {
  width: 100%;
  justify-content: center;
  display: flex;
  align-items: center;
  font-size: 12px;
  color: var(--txt-color) !important;
  height: 25px;
  text-align: center;
  margin: 0 0 0 6px;
  vertical-align: middle;
  border: none;

  span {
    margin-left: 5px;
    font-weight: var(--table-cell-head-font-weight);
  }
}

@media screen and (min-width: 1250px) and (max-width: 1380px) {
  .el-dropdown-link {
    width: 100%;
    justify-content: center;
    display: flex;
    align-items: center;
    font-size: 13px !important;
    color: var(--txt-color) !important;
    height: 25px;
    text-align: center;
    margin: 0 0 0 6px;
    vertical-align: middle;
    border: none;

    span {
      margin-left: 5px;
      font-weight: var(--table-cell-head-font-weight);
    }
  }
}

@media screen and (min-width: 1920px) {
  .el-dropdown-link {
    width: 100%;
    justify-content: center;
    display: flex;
    align-items: center;
    font-size: 12px !important;
    color: var(--txt-color) !important;
    height: 25px;
    text-align: center;
    margin: 0 0 0 6px;
    vertical-align: middle;
    border: none;

    span {
      margin-left: 5px;
      font-weight: var(--table-cell-head-font-weight);
    }
  }
}

@media screen and (min-width: 1000px) and (max-width: 1242px) {
  .el-dropdown-link {
    width: 100%;
    justify-content: center;
    display: flex;
    align-items: center;
    font-size: 8px !important;
    color: var(--txt-color) !important;
    height: 25px;
    text-align: center;
    margin: 0 0 0 6px;
    vertical-align: middle;
    border: none;

    span {
      margin-left: 5px;
      font-weight: var(--table-cell-head-font-weight);
    }
  }
}

@media screen and (min-width: 1400px) and (max-width: 1518px) {
  .el-dropdown-link {
    width: 100%;
    justify-content: center;
    display: flex;
    align-items: center;
    font-size: 11px !important;
    color: var(--txt-color) !important;
    height: 25px;
    text-align: center;
    margin: 0 0 0 6px;
    vertical-align: middle;
    border: none;

    span {
      margin-left: 5px;
      font-weight: var(--table-cell-head-font-weight);
    }
  }
}

@import "@/styles/variables.module.scss";
</style>
