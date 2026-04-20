<template>
  <div class="machineManagement">
    <div ref="topArea"><el-row justify="space-between" align="middle">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true" style="width: 80%">
        <el-row :gutter="20" style="margin: 0">
          <el-col :span="4">
            <el-form-item label="设备编码" prop="machineName" style="color: #fff;">
              <el-select clearable filterable v-model="queryParams.params.sourceMachine" size="small" style="width: 150px">
                <el-option v-for="item in machineIdList" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="4">
            <el-form-item label="状态" prop="state" style="color: #fff;">
              <el-select clearable filterable v-model="queryParams.params.state" size="small" style="width: 150px">
                <el-option v-for="item in stateList" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col> -->
          <el-col :span="4">
            <el-form-item label="开始时间" prop="startTime" style="color: #fff;">
              <el-date-picker v-model="queryParams.params.startTime" type="datetime"
                  format="YYYY-MM-DD HH:mm:ss"  date-format="YYYY-MM-DD" time-format="HH:mm:ss"  style="width: 150px"/>
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item label="结束时间" prop="endTime" style="color: #fff;">
              <el-date-picker v-model="queryParams.params.endTime" type="datetime"
                  format="YYYY-MM-DD HH:mm:ss"  date-format="YYYY-MM-DD" time-format="HH:mm:ss"  style="width: 150px"/>
            </el-form-item>
          </el-col>

        </el-row>
      </el-form>
      <div class="page-search-btns" style=" margin-right: 10px">
        <el-button @click="handleQuery" v-has-perm="['sys:storageFullHistory:search']">搜索</el-button>
        <el-button @click="resetQuery" v-has-perm="['sys:storageFullHistory:reset']">重置</el-button>
      </div>
    </el-row></div>

    <div class="vue-element-page-table">
      <div class="page-table-operate">
        <!-- <span>更新时间：{{ currentTime }}</span> -->
      </div>
      <el-table border v-loading="loading" stripe :data="tableData()" highlight-current-row row-key="id"
      :style="{ width: '100%', height: tableMaxHeight + 'px' }">
        <el-table-column label="序号" type="index" width="50" />
        <template v-for="(col, index) in column" :key="index">
          <el-table-column v-if="!col.hide" :label="col.header" show-overflow-tooltip>
            <template #default="scope">
              <span>{{ scope.row[col.field] }}</span>
            </template>
          </el-table-column>
        </template>

        <template v-slot:empty>
          <svg-icon icon-class="noData" width="160px" height="160px" />
        </template>
      </el-table>
      <pagination v-if="total > 0" :total="total" v-model:pageNumTo="queryParams.pageNum"
        v-model:pageSizeTo="queryParams.pageSize" />
    </div>

  </div>
</template>

<script lang="ts">
export default {
  name: 'storageFullHistory'
};
</script>

<script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw,computed } from 'vue';
import { ElForm, ElMessageBox, ElTable } from 'element-plus';
import { queryCommon, getCommonList } from '@/api/storageFullHistory.js'
import { formatDateV2, isEmpty, isNotEmpty } from '@/utils/common';
import { ElMessage } from "element-plus";
import { formatDate } from '@/utils';
import { getTableMaxHeight } from '@/utils/common';
const topArea = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value,11,24));

const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);

const state = reactive({
  rsa: '',
  queryParams: {
    params: {
      machineName: '' as any,
      state: '' as any,
      startTime: ref(''),
      endTime: ref(''),
    } as any,
    pageNum: 1,
    pageSize: 20
  },
  total: 0,
  loading: false,
  machineIdList: [] as any,
  stateList: [] as any,
  fullStateList: [] as any,
  storageFullHisList: [] as any,
  dialog: {
  },
  formData: {
  } as any,
  rules: {
  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: ''
})
const {
  queryParams,
  total,
  loading,
  machineIdList,
  stateList,
  fullStateList,
  storageFullHisList,
  dialog,
  formData,
  rules,
  column,
  selectItem,
  currentTime,
} = toRefs(state);

const tableData = () => {
  return storageFullHisList.value.filter((item: any, index: any) =>
    index < state.queryParams.pageNum * state.queryParams.pageSize &&
    index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1)
  );
};

onMounted(() => {

  getMachineIdList();
  getStateList();
  getFullStateList();


  state.column = [
    { header: 'ID', field: 'ID', hide: true },
    { header: '时间', field: 'TIMEKEY', hide: false },
    { header: '设备', field: 'MACHINENAME', hide: false },
    { header: '状态', field: 'STATE', hide: false },
    { header: '完整状态', field: 'FULLSTATE', hide: false },
    { header: '加工状态', field: 'PROCESSINGSTATE', hide: false },

  ]
  handleQuery();
});

// 更新列
function updateList(col: any) {
  state.column = col;
}


function getMachineIdList() {
  let p = {
    queryName: "GetMachineNameList",
    versionCode: "V0001",
    bindMap:{}
  }
  queryCommon(p).then(res => {
    state.machineIdList = res.data.map((item: any) => {
      return { label: item.MACHINENAME, value: item.MACHINENAME }
    })
  });
}

function getStateList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "StorageState"
    }
  }
  queryCommon(p).then(res => {
    state.stateList = res.data.map((item: any) => {
      return { label: item.ENUMVALUE, value: item.ENUMVALUE }
    })
  });
}
function getFullStateList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "StorageFullState"
    }
  }
  queryCommon(p).then(res => {
    state.fullStateList = res.data.map((item: any) => {
      return { label: item.ENUMVALUE, value: item.ENUMVALUE }
    })
  });
}

function handleQuery() {
  let p = {
    queryName: "GetStorageFullHistoryList",
    versionCode: "V0001",
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? '' : queryParams.value.params.machineName,
      STATE: isEmpty(queryParams.value.params.state) ? '' : queryParams.value.params.state,
      STARTTIME: isEmpty(queryParams.value.params.startTime) ? '' : formatDateV2(queryParams.value.params.startTime, 'yyyyMMddhhmmss'),
      ENDTIME: isEmpty(queryParams.value.params.endTime) ? '' : formatDateV2(queryParams.value.params.endTime, 'yyyyMMddhhmmss'),
    }
  }

  getCommonList(p).then(res => {
    let list = (res.data == null) ? [] : res.data;
    state.storageFullHisList = list;
    state.total = list.length;
    showCurrentTime();
  });
}

function resetQuery() {
  queryFormRef.value.resetFields();
  state.queryParams.params = {}
  handleQuery();
}

function showCurrentTime() {
  let date = new Date()
  state.currentTime = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate() + ' ' + date.getHours() + ":" +
    (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds())
}



</script>

<style lang="scss">
.machineManagement .machineManagement {
  color: #fff !important;
}
</style>
