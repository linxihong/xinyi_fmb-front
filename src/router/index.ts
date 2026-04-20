import { createRouter, createWebHistory } from "vue-router";
import useStore from "@/store";

export const Layout = () => import("@/layout/index.vue");

// 静态路由
export const constantRoutes: Array<any> = [
  {
    path: "/",
    redirect: "/login",
    meta: { hidden: true },
  },
  {
    path: "/login",
    component: () => import("@/views/login/index.vue"),
    meta: { hidden: true },
  },
  {
    path: "/404",
    component: () => import("@/views/error-page/404.vue"),
    meta: { hidden: true },
  },
  {
    path: "/TransitionPage",
    component: () => import("@/views/TransitionPage/index.vue"),
    meta: { hidden: true },
    keepAlive: false,
  },
  {
    path: "/home",
    component: () => import("@/views/home/home.vue"),
    meta: { hidden: true, keepAlive: true },
  },
  {
    path: "/redirect",
    component: Layout,
    meta: { hidden: true },
    children: [
      {
        path: "/redirect/:path(.*)",
        component: () => import("@/views/redirect/index.vue"),
      },
    ],
  },
  /******************************  系统管理  *******************************/
  {
    path: "/system",
    component: Layout,
    name: "system",
    redirect: "/system/user",
    meta: {
      title: "system",
      hidden: false,
      keepAlive: true,
    },
    children: [
      {
        path: "user",
        component: () => import("@/views/system/user/index.vue"),
        name: "user",
        meta: {
          title: "用户列表",
          hidden: false,
          keepAlive: true,
        },
      },
      {
        path: "user-group",
        component: () => import("@/views/system/userGroup/index.vue"),
        name: "user-group",
        meta: {
          title: "用户组管理",
          hidden: false,
          keepAlive: true,
        },
      },
      {
        path: "role",
        component: () => import("@/views/system/role/index.vue"),
        name: "role",
        meta: {
          title: "角色管理",
          hidden: false,
          keepAlive: true,
        },
      },
      {
        path: "resource",
        component: () => import("@/views/system/menu/index.vue"),
        name: "resource",
        meta: {
          title: "菜单管理",
          hidden: false,
          keepAlive: true,
        }
      }
    ]
  },
  /******************************  建模界面  *******************************/
  {
    path: "/fabLayout",
    component: Layout,
    name: "fabLayout",
    redirect: "/fabLayout/createFabLayout",
    meta: {
      title: "fabLayout",
      hidden: false,
      keepAlive: true,
    },
    children: [
      {
        path: "fabLayoutList",
        component: () => import('@/views/fabLayout/fabLayoutList.vue'),
        name: "fabLayoutList",
        meta: {
          title: "布局建模列表",
          hidden: false,
          keepAlive: true,
        },
      },
      {
        path: "createFabLayout",
        component: () => import('@/views/fabLayout/createFabLayout.vue'),
        name: "createFabLayout",
        meta: {
          title: "工厂布局建模",
          hidden: false,
          keepAlive: false,  // 每次打开都是新的页面
        },
      },
      {
        path: "editFabLayout/:id",
        component: () => import('@/views/fabLayout/createFabLayout.vue'),
        name: "editFabLayout",
        meta: {
          title: "工厂布局建模",
          hidden: false,
          keepAlive: false,  // 每次打开都是新的页面
        },
      },
      {
        path: "fabLayoutDashboards",
        component: () => import('@/views/fabLayout/fabLayoutDashboards.vue'),
        name: "fabLayoutDashboards",
        meta: {
          title: "监控看板",
          hidden: false,
          keepAlive: false,  // 每次打开都是新的页面
        },
      },
      {
        path: "fabLayoutDashboard",
        component: () => import('@/views/fabLayout/fabLayoutDashboard.vue'),
        name: "fabLayoutDashboard",
        meta: {
          title: "工厂布局监控",
          hidden: false,
          keepAlive: false,  // 每次打开都是新的页面
        },
      }
    ]
  },
  // /machine/storageManagement
  /******************************  监控界面  *******************************/
  // {
  //   path: "/monitor",
  //   component: Layout,
  //   name: "monitor",
  //   redirect: "/monitor/fabBoard",
  //   meta: {
  //     title: "monitor",
  //     hidden: false,
  //     keepAlive: true
  //   },
  //   children: [{
  //     path: "fabBoard",
  //     component: () => import('@/views/monitor/fabBoard.vue'),
  //     name: "fabBoard",
  //     meta: {
  //       title: "监控看板",
  //       hidden: false,
  //       keepAlive: true
  //     }
  //   }]
  // },

  /******************************  载具管理  *******************************/
  {
    path: "/carrier",
    component: Layout,
    name: "carrier",
    redirect: "/carrier/carrierManagement",
    meta: {
      title: "carrier",
      hidden: false,
      keepAlive: true
    },
    children: [{
      path: "carrierManagement",
      component: () => import('@/views/carrier/index.vue'),
      name: "carrierManagement",
      meta: {
        title: "料架管理",
        hidden: false,
        keepAlive: true
      }
    }]
  },
  /******************************  搬送任务  *******************************/
  {
    path: "/transportJob",
    component: Layout,
    name: "transportJob",
    redirect: "/transportJob/transportJobManagement",
    meta: {
      title: "transportJob",
      hidden: false,
      keepAlive: true
    },
    children: [{
      path: "transportJobManagement",
      component: () => import('@/views/transportJob/index.vue'),
      name: "transportJobManagement",
      meta: {
        title: "搬送任务管理",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "inquiryOfAutomaticTransportationRequest",
      component: () => import('@/views/transportJob/inquiryOfAutomaticTransportationRequest.vue'),
      name: "inquiryOfAutomaticTransportationRequest",
      meta: {
        title: "自动搬送请求查询",
        hidden: false,
        keepAlive: true
      }
    }
  ]
  },
  /****************************** 小车管理  *******************************/
  {
    path: "/vehicle",
    component: Layout,
    name: "vehicle",
    redirect: "/vehicle/vehicleManagement",
    meta: {
      title: "vehicle",
      hidden: false,
      keepAlive: true
    },
    children: [{
      path: "vehicleManagement",
      component: () => import('@/views/vehicle/index.vue'),
      name: "vehicleManagement",
      meta: {
        title: "AGV管理",
        hidden: false,
        keepAlive: true
      }
    }]
  },
  /****************************** 设备管理  *******************************/
  {
    path: "/machine",
    component: Layout,
    name: "machine",
    redirect: "/machine/machineManagement",
    meta: {
      title: "machine",
      hidden: false,
      keepAlive: true
    },
    children: [
      {
        path: "machineManagement",
        component: () => import('@/views/machine/index.vue'),
        name: "machineManagement",
        meta: {
          title: "设备管理",
          hidden: false,
          keepAlive: true
        }
      },
      {
        path: "parameterManagement",
        component: () => import('@/views/parameter/index.vue'),
        name: "parameterManagement",
        meta: {
          title: "参数管理",
          hidden: false,
          keepAlive: true
        }
      },
      {
        path: "storageManagement",
        component: () => import('@/views/storageManagement/index.vue'),
        name: "storageManagement",
        meta: {
          title: "暂存仓管理",
          hidden: false,
          keepAlive: true
        }
      },
      {
        path: "cameraManagement",
        component: () => import('@/views/camera/index.vue'),
        name: "cameraManagement",
        meta: {
          title: "摄像头管理",
          hidden: false,
          keepAlive: true
        }
      },
      {
        path: "portManagement",
        component: () => import('@/views/port/index.vue'),
        name: "portManagement",
        meta: {
          title: "上下料口管理",
          hidden: false,
          keepAlive: true
        }
      },
      {
        path: "shelfManagement",
        component: () => import('@/views/shelf/index.vue'),
        name: "shelfManagement",
        meta: {
          title: "库位管理",
          hidden: false,
          keepAlive: true
        }
      },
      {
        path: "colorManagement",
        component: () => import('@/views/color/index.vue'),
        name: "colorManagement",
        meta: {
          title: "颜色管理",
          hidden: false,
          keepAlive: true
        }
      }
    ]
  },
  /****************************** 查询界面  *******************************/
  /****************************** 设备报警  *******************************/
  {
    path: "/query",
    component: Layout,
    name: "查询",
    redirect: "/query/machineAlarm",
    meta: {
      title: "query",
      hidden: false,
      keepAlive: true
    },
    children: [{
      path: "machineAlarm",
      component: () => import('@/views/query/machineAlarm/index.vue'),
      name: "machineAlarm",
      meta: {
        title: "设备报警查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "vehicleAlarm",
      component: () => import('@/views/query/vehicleAlarm/index.vue'),
      name: "vehicleAlarm",
      meta: {
        title: "小车报警查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "vehicleHistory",
      component: () => import('@/views/query/vehicleHistory/index.vue'),
      name: "vehicleHistory",
      meta: {
        title: "小车历史查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "transportJobHistory",
      component: () => import('@/views/query/transportJobHistory/index.vue'),
      name: "transportJobHistory",
      meta: {
        title: "搬送历史查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "carrierLocationHistory",
      component: () => import('@/views/query/carrierLocationHistory/index.vue'),
      name: "carrierLocationHistory",
      meta: {
        title: "料架位置历史查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "logHistory",
      component: () => import('@/views/query/logHistory/index.vue'),
      name: "logHistory",
      meta: {
        title: "日志查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "portHistory",
      component: () => import('@/views/query/portHistory/index.vue'),
      name: "portHistory",
      meta: {
        title: "端口履历查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "storageFullHistory",
      component: () => import('@/views/query/storageFullHistory/index.vue'),
      name: "storageFullHistory",
      meta: {
        title: "存储满载履历查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "transportJobFailHistory",
      component: () => import('@/views/query/transportJobFailHistory/index.vue'),
      name: "transportJobFailHistory",
      meta: {
        title: "搬送任务失败履历查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "userOperationHistory",
      component: () => import('@/views/query/userOperationHistory/index.vue'),
      name: "userOperationHistory",
      meta: {
        title: "用户操作履历查询",
        hidden: false,
        keepAlive: true
      }
    },
    {
      path: "demo",
      component: () => import('@/views/query/demo/index.vue'),
      name: "demo",
      meta: {
        title: "demo",
        hidden: false,
        keepAlive: true
      }
    }
  ]
  }
];

// 创建路由
const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_APP_BASE),
  routes: constantRoutes as [],
  // 刷新时，滚动条位置还原
  scrollBehavior: () => ({ left: 0, top: 0 }),
});

// 重置路由
export function resetRouter() {
  const { app } = useStore();
  app.routes.forEach((route: any) => {
    const name = route.name;
    if (name && router.hasRoute(name)) {
      router.removeRoute(name);
    }
  });
}

export default router;
