import router from '@/router';
import useStore from '@/store';
import { localStorage } from '@/utils/storage';
router.beforeEach((to, from, next) => {
  const { app } = useStore();
  if(to.path === '/TransitionPage'){
    next()
   }else{
    let userName  = window.localStorage.getItem('name')
    if (app.userName || userName) {
      if (to.path === '/login') {
        next()
      }else{
        let routes = localStorage.get('menus');
        if (routes) {
          app.getAllButton(to.path);
        }
        next()
      }
    } else {
      if (to.path === '/login') {
        next()
      } else {
        next({ path: '/login' })
      }
    }
   }

  // next()
});

router.afterEach((to, from, failure) => {
  if (failure == undefined) {
    // 打开监控页面的时候 把右上角的建模监控相关的元素隐藏/展示
    const { app } = useStore();
    if (to.name == 'fabLayoutDashboards') {
      app.dashboard.visible = true;
    }
    else {
      app.dashboard.visible = false;
    }
  }
})
