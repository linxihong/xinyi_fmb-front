<template>
  <div>
    <template v-if="!item.children || (item.children && item.children.length === 0)">
      <el-menu-item
        @click="goRoute(item.relObj.url)"
        :index="item.relObj.url"
      >
        <template #title>
          <svg-icon :icon-class="item.label"></svg-icon>
          {{ item.label }}
        </template>
      </el-menu-item>
    </template>
    <el-sub-menu v-else :index="item.id">
      <template #title>
        <svg-icon :icon-class="item.label"></svg-icon>
        <span>{{ item.label }}</span>
      </template>
      <sidebar-item
        v-for="child in item.children"
        :key="child.id"
        :item="child"
        class="nest-menu"
      />
    </el-sub-menu>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
});

const router = useRouter();

function goRoute(path: any){
  router.push(path).catch(err => {
    console.log(err);
  });
}

</script>

<style lang="scss" scoped></style>
