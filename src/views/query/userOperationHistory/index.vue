<template>
  <div class="logQuery">
    <!-- <el-row justify="space-between" align="middle">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true" style="width: 80%">
        <el-row :gutter="20">
          
        </el-row>
      </el-form>
      <div class="page-search-btns">
        <el-button type="primary" @click="handleQuery" v-has-perm="['sys:userOperationHistory:search']">搜索</el-button>
        <el-button @click="resetQuery" v-has-perm="['sys:userOperationHistory:reset']">重置</el-button>
      </div>
    </el-row> -->


  </div>
</template>

<script lang="ts">
export default {
  name: 'userOperationHistory'
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw } from 'vue';
import { ElForm, ElMessageBox, ElTable } from 'element-plus';
import { queryCommon, getCommonList } from '@/api/machineAlarm.js'
import { formatDateV2, isEmpty, isNotEmpty } from '@/utils/common';
import { ElMessage } from "element-plus";
import { formatDate } from '@/utils';

const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);

</script>

<style lang="scss">
.logQuery .logQuery {
  color: #fff !important;
}
</style>
