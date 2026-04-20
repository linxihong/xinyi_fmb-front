<template>
  <div class="bottom-bar" v-if="!currentPath">
    <img class="footer-icon" src="@/assets/icons/bottom.svg" alt="">

    <div class="Outer_cls">
      <div class="bottom-bar-left">
        © 2024 北京中祥英科技有限公司 版权所有
      </div>
      <div class="bottom-bar-right">
        <div class="footer-item-wrap">
          <svg-icon icon-class="bottomfactory"></svg-icon>
          <span>{{ userfactory }}</span>
        </div>
        <div class="splite"></div>
        <div class="footer-item-wrap">
          <svg-icon icon-class="IP"></svg-icon>
          <span>IP: {{ IP }}</span>
        </div>
        <div class="splite"></div>
        <div class="footer-item-wrap">
          <svg-icon icon-class="version"></svg-icon>
          <span>Version: 1.0.0</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, reactive, ref, toRefs,computed } from "vue";
import router from "@/router";
const state = reactive({
  userfactory: '' as any,
  IP: '' as any,
});
const {
  userfactory,
  IP
} = toRefs(state);
const currentPath = computed(() => {
  return router.currentRoute.value.path === "/fabLayout/fabLayoutDashboards";
});
onMounted(() => {
  state.userfactory = sessionStorage.getItem('factoryName') ? sessionStorage.getItem('factoryName') : 'MCS'
  state.IP = sessionStorage.getItem('IP') ? sessionStorage.getItem('IP') : '192.168.0.1'
});

</script>

<style lang="scss" scoped>
.bottom-bar {
  // position: relative;
  position: fixed;
  bottom: 2px;
  width: 100%;
  height: 24px;
  // background: #FFFFFF;
  box-shadow: inset 0 1px 0 0 #DCDCDC;
  background: var(--bottom-bar-bg);
  // display: flex;
  font-size: 12px;
  // justify-content: end;
  color: #666666;

  .footer-icon {
    position: absolute;
    width: 10px;
    height: 10px;
    bottom: 0;
    right: 0;
  }

  .Outer_cls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 24px;
    .bottom-bar-left {
      margin-left: 20px;
      display: flex;
      justify-content: flex-start;
      // align-items: center;

    }

    .bottom-bar-right {
      display: flex;
      justify-content: end;
      // align-items: center;

      .footer-item-wrap {
        padding: 0 18px;
        display: flex;
        align-items: center;

        span {
          margin-left: 8px;
          font-size: 12px;
          display: inline-block;
          transform: scale(0.8);
        }
      }

      .splite {
        width: 1px;
        height: 12px;
        background: rgba(255, 255, 255, 0.2);
      }
    }
  }


}
@media screen and (min-width: 1300px) and (max-width: 1370px) {
.bottom-bar {
  // position: relative;
  position: fixed;
  bottom: -5px;
  width: 100%;
  height: 24px;
  // background: #FFFFFF;
  box-shadow: inset 0 1px 0 0 #DCDCDC;
  background: var(--bottom-bar-bg);
  // display: flex;
  font-size: 12px;
  // justify-content: end;
  color: #666666;

  .footer-icon {
    position: absolute;
    width: 10px;
    height: 10px;
    bottom: 0;
    right: 0;
  }

  .Outer_cls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 24px;
    .bottom-bar-left {
      margin-left: 20px;
      display: flex;
      justify-content: flex-start;
      // align-items: center;

    }

    .bottom-bar-right {
      display: flex;
      justify-content: end;
      // align-items: center;

      .footer-item-wrap {
        padding: 0 18px;
        display: flex;
        align-items: center;

        span {
          margin-left: 8px;
          font-size: 12px;
          display: inline-block;
          transform: scale(0.8);
        }
      }

      .splite {
        width: 1px;
        height: 12px;
        background: rgba(255, 255, 255, 0.2);
      }
    }
  }


}
}
</style>
