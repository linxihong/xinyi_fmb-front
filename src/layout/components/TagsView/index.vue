<template>
  <div class="tags-view__container" v-if="!isHiddenPath">
    <scroll-pane ref="scrollPaneRef" class="tags-view__wrapper" @scroll="handleScroll">
      <router-link v-for="tag in visitedViews" :key="tag.path" :data-path="tag.path"
        :class="isActive(tag) ? 'active' : ''" :to="{ path: tag.path }" class="tags-view__item"
        @click.middle="closeSelectedTag(tag)" @contextmenu.prevent="openMenu(tag, $event)">
        <div class="tags-view__content">
          {{ tag.meta.title }}
          <span v-if="visitedViews.length > 1" class="icon-close" @click.prevent.stop="closeSelectedTag(tag)">
            <svg-icon icon-class="close" />
          </span>
        </div>
      </router-link>
    </scroll-pane>
    <ul v-show="visible" :style="{ left: left + 'px', top: top + 'px' }" class="tags-view__menu">
      <li @click="refreshSelectedTag(selectedTag)">
        刷新
      </li>
      <li v-if="visitedViews.length > 1" @click="closeSelectedTag(selectedTag)">
        关闭
      </li>
      <li v-if="visitedViews.length > 1" @click="closeOtherTags">
        关闭其它
      </li>
      <li v-if="!isFirstView()" @click="closeLeftTags">
        关闭左侧
      </li>
      <li v-if="!isLastView()" @click="closeRightTags">
        关闭右侧
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  getCurrentInstance,
  nextTick,
  ref,
  watch,
  onMounted,
  ComponentInternalInstance
} from 'vue';

import path from 'path-browserify';

import { useRoute, useRouter } from 'vue-router';

import ScrollPane from './ScrollPane.vue';
import SvgIcon from '@/components/SvgIcon/index.vue';
// import { generateTitle } from '@/utils/i18n';
import useStore from '@/store';
import { useI18n } from 'vue-i18n'
import { TagView } from '@/store/modules/types';

const { tagsView, app } = useStore();
const { t } = useI18n()
const { proxy } = getCurrentInstance() as ComponentInternalInstance;
const router = useRouter();
const route = useRoute();

const visitedViews = computed<any>(() => tagsView.visitedViews);

const routes = computed<any>(() => app.routes);
// const  showTags = computed<any>(() => ['/fabLayout/createFabLayout','/fabLayout/fabLayoutDashboard','/fabLayout/editFabLayout'].includes(router.currentRoute.value.path) ? false : true);
// 使用computed属性
const isHiddenPath = computed(() => {
  // 定义需要隐藏标签页的路由路径前缀数组
  const hiddenPathPrefixes = [
    '/fabLayout/editFabLayout',
    '/fabLayout/createFabLayout',
    '/fabLayout/fabLayoutDashboards'
  ];

  // 检查当前路由路径是否以某个前缀开头
  return app.colorStyle === 'dark' ?  hiddenPathPrefixes.some(prefix => route.path.startsWith(prefix)) : '';
});
const affixTags = ref([]);
const visible = ref(false);
const selectedTag = ref({});
const scrollPaneRef = ref();
const left = ref(0);
const top = ref(0);
// const visibleTag = ref(false)

watch(
  route,
  () => {
    addTags();
    moveToCurrentTag();
  },
  {
    //初始化立即执行
    immediate: true
  }
);

watch(visible, value => {
  if (value) {
    document.body.addEventListener('click', closeMenu);
  } else {
    document.body.removeEventListener('click', closeMenu);
  }
});

function filterAffixTags(routes: any[], basePath = '/') {
  let tags: TagView[] = [];

  routes.forEach(route => {
    if (route.meta && route.meta.affix) {
      const tagPath = path.resolve(basePath, route.path);
      tags.push({
        fullPath: tagPath,
        path: tagPath,
        name: route.name,
        meta: { ...route.meta }
      });
    }

    if (route.children) {
      const childTags = filterAffixTags(route.children, route.path);
      if (childTags.length >= 1) {
        tags = tags.concat(childTags);
      }
    }
  });
  return tags;
}
function getTagType(data) {
  let textObj = {
    '工厂布局监控': 'PlantLayoutMonitoring',
    'user-group': 'UserGroupManagement',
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
    'user': 'UserList',
    'role': 'RoleManagement',
    'resource': 'MenuManagement',
    '料架管理': 'VehicleManagement',
    'AGV管理': 'AGVManagement',
    '监控看板': 'MonitoringBoard',
    '颜色管理': 'ColorManagement',
  }
  return t(`route.${textObj[data]}`) || data;
}

function initTags() {
  const res = filterAffixTags(routes.value) as [];
  affixTags.value = res;
  for (const tag of res) {
    // Must have tag name
    if ((tag as TagView).name) {
      tagsView.addVisitedView(tag);
    }
  }
}

function addTags() {
  if (route.name) {
    tagsView.addView(route);
  }
}

function moveToCurrentTag() {
  nextTick(() => {
    for (const r of visitedViews.value) {
      if (r.path === route.path) {
        scrollPaneRef.value?.moveToTarget(r);
        // when query is different then update
        if (r.fullPath !== route.fullPath) {
          tagsView.updateVisitedView(route);
        }
      }
    }
  });
}

function isActive(tag: TagView) {
  return tag.path === route.path;
}
function isFirstView() {
  try {
    return (
      (selectedTag.value as TagView).fullPath ===
      visitedViews.value[0].fullPath ||
      (selectedTag.value as TagView).fullPath === '/index'
    );
  } catch (err) {
    return false;
  }
}

function isLastView() {
  try {
    return (
      (selectedTag.value as TagView).fullPath ===
      visitedViews.value[visitedViews.value.length - 1].fullPath
    );
  } catch (err) {
    return false;
  }
}
function refreshSelectedTag(view: TagView) {
  tagsView.delCachedView(view);
  const { fullPath } = view;
  nextTick(() => {
    router.replace({ path: '/redirect' + fullPath }).catch(err => {
      console.warn(err);
    });
  });
}

function toLastView(visitedViews: TagView[], view?: any) {
  const latestView = visitedViews.slice(-1)[0];
  if (latestView && latestView.fullPath) {
    router.push(latestView.fullPath);
  }
}

function closeSelectedTag(view: TagView) {
  tagsView.delView(view).then((res: any) => {
    if (isActive(view)) {
      toLastView(res.visitedViews, view);
    }
  });
}

function closeOtherTags() {
  // for (const r of visitedViews.value) {
  //   if (r.path === route.path) {
  //     selectedTag.value = r;
  //     break;
  //   }
  // }
  router.push(selectedTag.value);
  tagsView.delOtherViews(selectedTag.value).then(() => {
    moveToCurrentTag();
  });
}

function closeLeftTags() {
  tagsView.delLeftViews(selectedTag.value).then((res: any) => {
    if (
      !res.visitedViews.find((item: any) => item.fullPath === route.fullPath)
    ) {
      toLastView(res.visitedViews);
    }
  });
}
function closeRightTags() {
  tagsView.delRightViews(selectedTag.value).then((res: any) => {
    if (
      !res.visitedViews.find((item: any) => item.fullPath === route.fullPath)
    ) {
      toLastView(res.visitedViews);
    }
  });
}

function openMenu(tag: TagView, e: MouseEvent) {
  const menuMinWidth = 105;
  const offsetLeft = proxy?.$el.getBoundingClientRect().left; // container margin left
  const offsetWidth = proxy?.$el.offsetWidth; // container width
  const maxLeft = offsetWidth - menuMinWidth; // left boundary
  const l = e.clientX - offsetLeft + 15; // 15: margin right

  if (l > maxLeft) {
    left.value = maxLeft;
  } else {
    left.value = l;
  }

  top.value = e.clientY - 35;
  visible.value = true;
  selectedTag.value = tag;
}

function closeMenu() {
  visible.value = false;
}

function handleScroll() {
  closeMenu();
}

onMounted(() => {
  // initTags();
});
</script>

<style lang="scss" scoped>
@import 'src/styles/variables.module';

.tags-view__container {
  // display: none;
  //height: 20px;
  width: 100%;
  margin: var(--tags-view-container-magin);
  // box-shadow: inset 0 0 3px 0 rgba(0,0,0,0.20);
  // border-bottom: 1px solid $primaryColor;
  position: relative;

  .closeOther {
    position: absolute;
    cursor: pointer;
    right: 20px;
    top: 2px;
    font-size: 12px;
    color: $primaryColor;
    z-index: 1;
  }

  .tags-view__wrapper {
    // height: 24px;
    // background-color: var(--tags-view-bg);
    border-bottom: var(--tags-view-border-bottom-color);
    background: var(--bg1); //#DAE6F4;

    .tags-view__item {
      display: inline-block;
      position: relative;
      cursor: pointer;
      height: 20px;
      line-height: 18px;
      background: transparent;
      color: var(--tags-text-color);
      padding: 0 9px;
      font-size: 12px;
      margin-top: 1px;
      margin-left: 5px;
      // margin-right: 5px;
      border-top-right-radius: 4px;
      border-top-left-radius: 4px;
      border-radius: 0 0 -50px -50px;
      /* 左上和右上角为圆形，左下和右下角保持直角 */
      // border-bottom-left-radius: 25%;
      // border-bottom-right-radius: 25%;
      // border: 2px solid red;
      // background-color: #dcefff;

      .tags-view__content {
        position: relative;
        //  padding: 0 8px;
      }

      &:first-of-type {
        // margin-left: 15px;
      }

      &:last-of-type {
        margin-right: 15px;
      }

      &:hover {
        color: $primaryColor;
      }

      &.active {
        //background-color: $primaryColor;
        color: var(--tag-active-color);
        background-color: var(--tag-bg);

        //border-color: $primaryColor;
        // &:before {
        //   position: absolute;
        //   left: -5px;
        //   bottom: 0px;
        //   width: 5px;
        //   height: 5px;
        //   background-color: $primaryColor;
        //   content: "";
        // }

        &:before {
          position: absolute;
          left: -9px;
          bottom: 0px;
          width: 15px;
          height: 12px;
          content: "";
          /* 通过径向渐变实现弧边 */
          background: radial-gradient(circle at 0 0, transparent 10px, var(--tag-bg) 10px);
        }

        &:after {
          background: radial-gradient(circle at 10px  0, transparent 10px, var(--tag-bg) 10px);
          position: absolute;
          right: -14px;
          bottom: 0px;
          width: 15px;
          height: 12px;
          content: "";
        }

        // .tags-view__content{
        //   &:before{
        //     position: absolute;
        //     z-index: 2;
        //     left: -9px;
        //     bottom: 0px;
        //     width: 9px;
        //     height: 9px;
        //     background-color: #DAE6F4;
        //     content: "";
        //     border-radius: 100%;
        //   }
        //   &:after{
        //     position: absolute;
        //     z-index: 2;
        //     right: -9px;
        //     bottom: 0px;
        //     width: 9px;
        //     height: 9px;
        //     background-color: #DAE6F4;
        //     content: "";
        //     border-radius: 100%;
        //   }
        // }
      }

      .icon-close {
        border-radius: 50%;
        text-align: center;

        &:hover {
          background-color: #ccc;
          color: #fff;
        }
      }
    }

    .tags-view__item.active {}
  }

  .tags-view__menu {
    margin: 0;
    background: #fff;
    z-index: 3000;
    position: absolute;
    list-style-type: none;
    padding: 5px 0;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 400;
    color: #333;
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);

    li {
      margin: 0;
      padding: 7px 16px;
      cursor: pointer;

      &:hover {
        background: #eee;
      }
    }
  }
}

@media screen and (min-width: 1000px) and (max-width: 1366px),
screen and (min-width: 1370px) and (max-width: 1600px) {
  .tags-view__container {
    height: 20px;
    width: 100%;
    margin: 20px 0 0 0;
    background: #040404; //#DAE6F4;
    // box-shadow: inset 0 0 3px 0 rgba(0,0,0,0.20);
    // border-bottom: 1px solid $primaryColor;
    position: relative;


  }
}
</style>
