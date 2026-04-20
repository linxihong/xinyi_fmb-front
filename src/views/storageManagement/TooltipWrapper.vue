<template>
  <div ref="tooltipWrapper" class="tooltip-wrapper" @mouseover="showTooltip" @mouseleave="hideTooltip">
    <slot></slot>
    <!-- 触发 Tooltip 的内容 -->
    <div ref="tooltipContent" class="tooltip-content"  :style="languageRegion === 'zh-cn' ? 'width:156px' : 'width:176px'" v-if="isVisible && item.CARRIERNAME">
      <slot name="tooltip">
        <div class="containers">
          <div class="left-panel">{{ $t('label.rackID') }}:</div><div class="right-panel">{{ item.CARRIERNAME }}</div>
        </div>
        <!-- <div v-for="(item, index) in list" :key="index" class="containers" v-if="item.CARRIERNAME"> -->
          
        <!-- </div> -->
      </slot>
      <!-- Tooltip 的内容 -->
    </div>
  </div>
</template>

<script>
import useStore from "@/store";
export default {
  
  name: "CustomTooltip",
  props: ["item"],
  data() {
    return {
      isVisible: false,
      list: [
        {
          name: "架子ID",
          value: this.item?.CARRIERNAME,
        },
      ],
      dimensions: "",
    };
  },
  computed:{
    languageRegion: {
      get() {
        return useStore().app.language;
      },
    },
  },
  methods: {
    showTooltip() {
      this.isVisible = true;
    },
    hideTooltip() {
      this.isVisible = false;
    },
    // getRandomInt(min, max) {
    //   min = Math.ceil(min); // 确保最小值是整数
    //   max = Math.floor(max); // 确保最大值是整数
    //   return Math.floor(Math.random() * (max - min + 1)) + min;
    // },
    // generateRandomDimensions(min, max) {
    //   min = Math.ceil(min); // 确保最小值是整数
    //   max = Math.floor(max); // 确保最大值是整数
    //   // 假设长、宽、高的范围都是1到100（包含1和100）
    //   const length = Math.floor(Math.random() * (max - min + 1)) + min; // 生成1到100之间的随机数
    //   const width = Math.floor(Math.random() * (max - min + 1)) + min; // 同上
    //   const height = Math.floor(Math.random() * (max - min + 1)) + min; // 同上

    //   // 返回一个表示长、宽、高的字符串
    //   return `${length} x ${width} x ${height}`;
    // },
  },
  mounted() {
    // 可以在这里添加更多的事件监听或初始化代码
  },
  beforeUnmount() {
    // 清理事件监听器等
  },
};
</script>

<style lang="scss">
.tooltip-wrapper {
  position: relative;
  display: inline-block;
  // width: 400px;
}

.tooltip-content {
  position: absolute;
  top: 100%;
  /* 根据需要调整 */
  left: 0;
  /* 根据需要调整 */
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  padding: 5px 10px;
  border-radius: 4px;
  width: 126px;
  // height: 70px;
  z-index: 1000;
  // display: flex;
  // align-items: center;

  /* 确保 Tooltip 显示在顶层 */
  .containers {
    display: flex;
    /* 启用Flex布局 */
    justify-content: space-around;
    align-items: center;
    flex-wrap: wrap;
    width: 100%;
    /* 可选，根据需要设置容器宽度 */
    // height: 100%;
    /* 示例中设置为视窗高度，根据需要调整 */
    background-color: #f0f0f0;

    /* 容器背景色，仅作演示 */
    .left-panel {
      flex: 1;
      text-align: left;
      height: 100%;
    }

    .right-panel {
      flex: 1;
      text-align: right;
      height: 100%;
    }
  }
}
</style>