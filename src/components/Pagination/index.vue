<template>
  <div class="pagination-container" :style="containerStyle">
    <el-pagination
      small
      :background="true"
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :layout="layout"
      :page-sizes="pageSizes"
      :total="total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, PropType,ref,watch } from 'vue';
import { scrollTo } from '@/utils/scroll-to';
import { getVehicleStyle } from '../../utils/stylesUtils';
import router from "@/router";
const props = defineProps({
  total: {
    required: true,
    type: Number as PropType<number>,
    default: 0
  },
  pageNumTo: {
    type: Number,
    default: 1
  },
  pageSizeTo: {
    type: Number,
    default: 20
  },
  pageSizes: {
    type: Array as PropType<number[]>,
    default() {
      return [10, 20, 30, 50];
    }
  },
  layout: {
    type: String,
    default: 'total, sizes, prev, pager, next, jumper'
  },
  autoScroll: {
    type: Boolean,
    default: true
  },
});

const emit = defineEmits(['update:pageNumTo', 'update:pageSizeTo', 'pagination']);
const fet = ref()
const currentPage = computed<number | undefined>({
  get: () => props.pageNumTo,
  set: value => {
    emit('update:pageNumTo', value);
  }
});
const containerStyle = computed(() => {
  // 这里只是一个示例，你可能需要根据maxLength来计算一个实际的高度
  return getVehicleStyle(fet.value); 
});
const pageSize = computed<number | undefined>({
  get() {
    return props.pageSizeTo;
  },
  set(val) {
    emit('update:pageSizeTo', val);
  }
});

function handleSizeChange(val: number) {
  emit('pagination', { pageNumTo: currentPage, pageSizeTo: val });
  if (props.autoScroll) {
    scrollTo(0, 800);
  }
}

function handleCurrentChange(val: number) {
  currentPage.value = val;
  emit('pagination', { pageNumTo: val, pageSizeTo: props.pageSizeTo });
  if (props.autoScroll) {
    scrollTo(0, 800);
  }
}
watch(
  () => router,
  (newValue, oldValue) => {
    setTimeout(() => {
      fet.value = newValue.currentRoute.value.fullPath
    }, 500);
  },
  {
    immediate: true,
    deep: true
  }
);
</script>

<style scoped lang="scss">
.pagination-container {
  margin-top: var(--pagination-container-margin-top);
  background: #fff;
  // padding: 10px 4px;
  width: 100%;
  height: 30px;
  overflow: hidden;
  :deep(.el-pagination){
    float: right;
    .btn-prev,.btn-next{
      background: #FFFFFF;
      border: 1px solid #DCDEE0;
    }
    .el-pager{
      .number{
        background: #FFFFFF;
        border: 1px solid #DCDEE0;
        &.is-active{
          background-color: var(--el-color-primary);
          color: var(--el-color-white);
          border-color: var(--el-color-primary)
        }
      }
    }
  }
}

</style>
