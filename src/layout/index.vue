<template>
  <div :class="menuMode === 'horizontal' ? 'noSide' : classObj" class="app-wrapper">
    <div class="fixed_btn_cls" v-if="!currentPath">
      <el-affix position="top">
        <el-button :icon="House" type="primary" :disabled="currentPath" @click="backToIndex">{{ $t('label.BackToHomePage') }}</el-button>
      </el-affix>
    </div>
    <navbar class="wp-container" />
    <!--菜单上下结构时，显示二级菜单及子集-->
    <div v-if="menuMode === 'horizontal'">
      <SecondMenu />
      <!-- <Sidebar /> -->
    </div>
    <div class="main-container">
      <!--菜单左右结构时显示-->
      <div class="sidebar-container" v-if="menuMode === 'vertical'">
        <img class="mainBack" src="@/assets/images/mainBack.png" alt="" />
        <Sidebar />
      </div>
      <div class="main-right" :style="containerStyle">
        <!-- 是否缩放菜单-->
        <hamburger v-if="menuMode === 'vertical'" id="hamburger-container" :is-active="sidebar.opened"
          class="hamburger-container" @toggleClick="toggleSideBar" />
        <TagsView  class="wp-container"/>
        <app-main  class="wp-container"/>
        <bottom-bar v-if="app.colorStyle === 'light'" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeMount, ref, watch } from "vue";
import { House } from "@element-plus/icons-vue";
import { Navbar, TagsView, AppMain, BottomBar } from "./components/index";
import Hamburger from "@/components/Hamburger/index.vue";
import Sidebar from "./components/Sidebar/index.vue";
import SecondMenu from "./components/Navbar/SecondMenu.vue";
import useStore from "@/store";
import router from "@/router";
// import { useListLengths } from "../store/useListLengths";
import { getContainerStyle } from '../utils/stylesUtils';
// const listLengths = useListLengths();
const { app } = useStore();
const sidebar = computed(() => app.sidebar);
const menuMode = computed(() => app.menuMode);
const fet = ref()
const modeObj = computed(() => ({
  showSide: menuMode.value === "vertical",
  hideSide: menuMode.value === "horizontal",
}));

const classObj = computed(() => ({
  hideSidebar: !sidebar.value.opened,
  openSidebar: sidebar.value.opened,
}));

const containerStyle = computed(() => {
  // 这里只是一个示例，你可能需要根据maxLength来计算一个实际的高度
  return getContainerStyle(fet.value);
});
onBeforeMount(() => {
  // await app.getAllMenu();
});
onMounted(async () => {
  // await app.getAllButton()
});
const currentPath = computed(() => {
  return router.currentRoute.value.path === "/fabLayout/fabLayoutDashboards";
});
// 返回主页的路由方法
const backToIndex = () => {
  router.push({ name: "fabLayoutDashboards" });
  // router.push({
  //   path: "/",
  // });
};
watch(
  () => router,
  (newValue, oldValue) => {
    // console.log(newValue.currentRoute.value.fullPath,'000000000000000000');
    fet.value = newValue.currentRoute.value.fullPath
  },
  {
    immediate: true,
    deep: true
  }
);

function toggleSideBar() {
  app.toggleSidebar();
}
</script>

<style lang="scss" scoped>
@import "@/styles/mixin.scss";
@import "@/styles/variables.module.scss";
.wp-container { 
	background-color: var(--foot-bottom-color);
}
.app-wrapper {
  overflow-y: auto;
  /* 允许内容区域垂直滚动 */
  scrollbar-width: none;
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;
  background: var(--bg1);

  .main-container {
    width: 100%;
    height: calc(100% - 60px);
    position: absolute;
    top: 60px;
    left: 0;

    .sidebar-container {
      .mainBack {
        width: 100%;
        position: absolute;
        bottom: 0;
        left: 0;
      }
    }
  }

  .hori-child-menu {
    width: 100%;
    height: 24px;
    background: #141414; // #0052A3;
    position: absolute;
    left: 0;
    top: 50px;
    transition: width 0.28s;
    z-index: 1000;
  }

  .fixed_btn_cls {
    position: fixed;
    z-index: 99999;
    right: 5px;
    bottom: 23%;
    .el-button--small{
      --el-button-hover-border-color: none
    }
  }

  .fade_cls_title {
    position: absolute;
    right: 5px;
    bottom: 20%;
    width: 3px;
    height: 26px;
    // padding: 10px;
    background-color: #5eead4;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}

.main-right {
  width: calc(100% - $sideBarWidth);
  height: 100%;
  position: absolute;
  left: $sideBarWidth;
  top: 0;
  transition: left 0.28s;
  background: var(--bg1) !important;
}

.hideSidebar .main-right {
  width: calc(100% - 40px);
  left: 40px;
}

.noSide.app-wrapper .main-right {
  width: 100%;
  height: 100%;
  position: fixed;
  left: 0;
  top: 7%;
  transition: top 0.28s;
}

.noSide.app-wrapper .main-container {
  height: calc(100% - 84px);
}

.noSide {
}
</style>
