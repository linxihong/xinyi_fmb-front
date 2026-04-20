<template>
  <div class="parameterManagement">
    <div ref="topArea">
      <el-row justify="space-between" align="middle">
        <el-form ref="queryFormRef" :model="queryParams" :inline="true" style="width: 80%">
          <el-row :gutter="20" style="margin: 0">
            <el-col :span="6">
              <el-form-item label="设备编码" prop="kind" style="color: #fff">
                <el-select clearable filterable v-model="queryParams.params.machineName" size="small" style="width: 150px">
                  <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="参数类型" prop="kind" style="color: #fff">
                <el-select clearable filterable v-model="queryParams.params.kind" size="small" style="width: 150px">
                  <el-option v-for="item in kindList" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div class="page-search-btns" style="margin-right: 10px">
          <el-button @click="handleQuery" v-has-perm="['sys:user:search']">搜索</el-button>
          <el-button @click="resetQuery" v-has-perm="['sys:user:reset']">重置</el-button>
        </div>
      </el-row>
    </div>

    <div class="vue-element-page-table">
      <div class="page-table-operate">
        <!-- <span>更新时间：{{ currentTime }}</span> -->
        <div class="page-table-operateBtns">
          <el-button @click="handleAdd" v-has-perm="['sys:user:add']">
            <el-icon>
              <Plus />
            </el-icon>
            创建
          </el-button>
          <el-popover :persistent="false" placement="right" popper-class="config-table-wrap" trigger="click">
            <template #reference>
              <el-button class="operateBtns-setting">
                <el-icon><Setting /></el-icon>
                <!-- <svg-icon icon-class="table_title" width="16px" height="16px" /> -->
              </el-button>
            </template>
            <ConfigTable :list="column" @updateList="updateList" />
          </el-popover>
        </div>
      </div>
      <el-table border v-loading="loading" stripe :data="tableData()" highlight-current-row row-key="id" :style="{ width: '100%', height: tableMaxHeight + 'px' }">
        <el-table-column label="序号1" type="index" width="50" />
        <template v-for="(col, index) in column" :key="index">
          <el-table-column v-if="!col.hide" :label="col.header" show-overflow-tooltip>
            <template #default="scope">
              <span v-if="col.field === 'PARAMETERTYPE'">
                <span>{{ getStatusText(scope.row[col.field]) }}</span>
              </span>
              <span v-else>{{ scope.row[col.field] }}</span>
            </template>
          </el-table-column>
        </template>

        <el-table-column width="160" label="操作" align="center" class-name="table-operation" fixed="right">
          <template #default="scope">
            <el-button type="primary" link @click.stop="handleUpdate(scope.row)" v-has-perm="['sys:user:update']"> 编辑 </el-button>
            <el-button type="primary" link @click.stop="handleDelete(scope.row)" v-has-perm="['sys:user:update']"> 删除 </el-button>
          </template>
        </el-table-column>
        <template v-slot:empty>
          <svg-icon icon-class="noData" width="160px" height="160px" />
        </template>
      </el-table>
      <pagination v-if="total > 0" :total="total" v-model:pageNumTo="queryParams.pageNum" v-model:pageSizeTo="queryParams.pageSize" />
    </div>
    <!--  新增或编辑  -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="500" @close="cancel" @opened="dialogOpend">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <el-form-item label="参数ID" prop="parameterName">
          <el-input v-model="formData.parameterName" placeholder="请输入参数ID" />
        </el-form-item>
        <el-form-item label="设备编码" prop="machineName">
          <el-select clearable filterable v-model="formData.machineName" size="small">
            <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="参数类型" prop="parameterType">
          <el-select clearable filterable v-model="formData.parameterType" size="small">
            <el-option v-for="item in kindList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>

        <el-form-item label="参数值上限" prop="maxValue">
          <el-input-number v-model="formData.maxValue" placeholder="请输入参数值上限" style="width: 100%" />
        </el-form-item>
        <el-form-item label="参数值下限" prop="minValue">
          <el-input-number v-model="formData.minValue" placeholder="请输入参数值下限" style="width: 100%" />
        </el-form-item>
        <el-form-item label="参数别名" prop="aliasName">
          <el-input v-model="formData.aliasName" placeholder="请输入参数别名" />
        </el-form-item>
        <el-form-item label="是否使用" prop="useFlag">
          <el-select clearable filterable v-model="formData.useFlag" size="small">
            <el-option v-for="item in useList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </template>
    </el-dialog>

    <!-- <el-drawer :title="dialog.title" v-model="dialog.visible" @close="cancel" @opened="dialogOpend">
        <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
          <el-form-item label="参数ID" prop="parameterName">
            <el-input v-model="formData.parameterName" placeholder="请输入参数ID" />
          </el-form-item>
          <el-form-item label="设备编码" prop="machineName">
            <el-select clearable filterable v-model="formData.machineName" size="small">
              <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="参数类型" prop="parameterType">
            <el-select clearable filterable v-model="formData.parameterType" size="small">
              <el-option v-for="item in kindList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
  
          <el-form-item label="参数值上限" prop="maxValue">
            <el-input-number v-model="formData.maxValue" placeholder="请输入参数值上限" style="width: 100%;" />
          </el-form-item>
          <el-form-item label="参数值下限" prop="minValue">
            <el-input-number v-model="formData.minValue" placeholder="请输入参数值下限" style="width: 100%;" />
          </el-form-item>
          <el-form-item label="参数别名" prop="aliasName">
            <el-input v-model="formData.aliasName" placeholder="请输入参数别名" />
          </el-form-item>
          <el-form-item label="是否使用" prop="useFlag">
            <el-select clearable filterable v-model="formData.useFlag" size="small">
              <el-option v-for="item in useList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-form>
  
        <template #footer>
          <el-button @click="cancel">取 消</el-button>
          <el-button type="primary" @click="submitForm">确 定</el-button>
        </template>
      </el-drawer> -->
  </div>
</template>
  
  <script lang="ts">
export default {
  name: "fabBoard",
};
</script>
  
  <script lang="ts" setup>
import { reactive, ref, onMounted, toRefs, toRaw, computed } from "vue";
import { ElForm, ElMessageBox, ElTable } from "element-plus";
import { queryParameter, getParameterList, createParameter, editParameter, deleteParameter } from "@/api/parameter.js";
import { isEmpty, isNotEmpty, getTableMaxHeight } from "@/utils/common";
import { ElMessage } from "element-plus";
const topArea = ref(null);
const tableMaxHeight = computed(() => getTableMaxHeight(topArea.value, 11, 24));
const queryFormRef = ref(ElForm);
const formDataRef = ref(ElForm);
const state = reactive({
  rsa: "",
  queryParams: {
    params: {
      kind: "" as any,
      machineName: "" as any,
    } as any,
    pageNum: 1,
    pageSize: 20,
  },
  total: 0,
  loading: false,
  kindList: [] as any,
  useList: [] as any,
  machineList: [] as any,
  parameterList: [] as any,
  dialog: {
    title: "新增设备",
    visible: false,
  },
  formData: {
    machineName: "",
    parameterName: "",
    aliasName: "",
    minValue: null,
    maxValue: null,
    parameterType: "",
    useFlag: "",
  } as any,
  rules: {
    parameterName: [{ required: true, message: "请输入参数ID", trigger: "blur" }],
    machineName: [{ required: true, message: "请输入设备编码", trigger: "blur" }],
    parameterType: [{ required: true, message: "请选择参数类型", trigger: "blur" }],
    maxValue: [{ required: true, message: "请输入参数值上限", trigger: "blur" }],
    minValue: [{ required: true, message: "请输入参数值下限", trigger: "blur" }],
  },
  column: [] as any,
  selectItem: undefined as any,
  currentTime: "",
});
const { queryParams, total, loading, kindList, useList, machineList, parameterList, dialog, formData, rules, column, selectItem, currentTime } = toRefs(state);

const tableData = () => {
  return parameterList.value.filter((item: any, index: any) => index < state.queryParams.pageNum * state.queryParams.pageSize && index >= state.queryParams.pageSize * (state.queryParams.pageNum - 1));
};

onMounted(() => {
  getKindList();
  getMachineList();

  state.useList = [
    { label: "Y", value: "Y" },
    { label: "N", value: "N" },
  ];

  state.column = [
    { header: "设备名称", field: "MACHINENAME", hide: false },
    { header: "参数名称", field: "PARAMETERNAME", hide: false },
    { header: "参数别名", field: "ALIASNAME", hide: false },
    { header: "最大值", field: "MAXVALUE", hide: false },
    { header: "最小值", field: "MINVALUE", hide: false },
    { header: "参数类型", field: "PARAMETERTYPE", hide: false },
  ];
  handleQuery();
});

// 更新列
function updateList(col: any) {
  state.column = col;
}

function getKindList() {
  let p = {
    queryName: "GetEnumDefValueList",
    versionCode: "V0001",
    bindMap: {
      ENUMNAME: "ParameterType",
    },
  };
  queryParameter(p).then((res) => {
    state.kindList = res.data.map((item: any) => {
      return { label: item.DESCRIPTION, value: item.ENUMVALUE };
    });
  });
}

function getMachineList() {
  let p = {
    queryName: "GetMachineList",
    versionCode: "V0001",
    bindMap: {
      MACHINEKIND: "",
      AREANAME: "",
    },
  };
  queryParameter(p).then((res) => {
    let nameList = Array.from(
      new Set(
        res.data.map((item: any) => {
          return item.MACHINENAME;
        })
      )
    );
    let list: any[] = [];
    nameList.forEach((element) => {
      list.push({ label: element, value: element });
    });

    state.machineList = list;
  });
}

function handleQuery() {
  let p = {
    queryName: "GetParameterList",
    versionCode: "V0001",
    bindMap: {
      MACHINENAME: isEmpty(queryParams.value.params.machineName) ? "" : queryParams.value.params.machineName,
      PARAMETERTYPE: isEmpty(queryParams.value.params.kind) ? "" : queryParams.value.params.kind,
    },
  };

  getParameterList(p).then((res) => {
    let list = res.data || [];
    state.parameterList = list;
    state.total = list.length || 0;
    showCurrentTime();
  });
}
const getStatusText = (data: any) => {
  let textStatus = {
    Indicator: "指标参数",
    EQP: "设备参数",
  };

  return textStatus[data] || data;
};
function resetQuery() {
  queryFormRef.value.resetFields();
  state.queryParams.params = {};
  handleQuery();
}

function showCurrentTime() {
  let date = new Date();
  state.currentTime = date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate() + " " + date.getHours() + ":" + (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":" + (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds());
}

/**
 * 新增用户 dialog
 */
function handleAdd() {
  selectItem.value = undefined;
  dialog.value = {
    title: "新增设备",
    visible: true,
  };
}
/**
 * 编辑用户 dialog
 */
function handleUpdate(row: any) {
  state.dialog = {
    title: "编辑设备",
    visible: true,
  };
  state.selectItem = row;
}

function handleDelete(row: any) {
  ElMessageBox.confirm("确认删除" + row.PARAMETERNAME + "吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
    confirmButtonClass: "ExitConfirmButton",
  })
    .then(() => {
      let data = toRaw(row);
      let p = {
        id: data.ID,
        machineName: data.MACHINENAME,
        parameterName: data.PARAMETERNAME,
        aliasName: data.ALIASNAME,
        minValue: data.MINVALUE,
        maxValue: data.MAXVALUE,
        parameterType: data.PARAMETERTYPE,
        useFlag: data.USEFLAG,
      };

      deleteParameter(p).then((res) => {
        ElMessage({
          message: "已删除",
          type: "success",
        });
        handleQuery();
      });
    })
    .catch((error) => {
      //console.log(error);
    });
}

function dialogOpend() {
  formDataRef.value.resetFields();
  if (state.selectItem) {
    state.formData = {
      id: state.selectItem.ID,
      machineName: state.selectItem.MACHINENAME,
      parameterName: state.selectItem.PARAMETERNAME,
      aliasName: state.selectItem.ALIASNAME,
      minValue: state.selectItem.MINVALUE,
      maxValue: state.selectItem.MAXVALUE,
      parameterType: state.selectItem.PARAMETERTYPE,
      useFlag: state.selectItem.USEFLAG,
    };
  }
}

/**
 * 取消关闭弹窗
 */
function cancel() {
  state.dialog.visible = false;
}

/**
 * 保存
 */
function submitForm() {
  formDataRef.value.validate((isValid: boolean) => {
    if (isValid) {
      if (state.selectItem) {
        // 编辑
        editParameter(state.formData).then((res) => {
          ElMessage({
            message: "已保存",
            type: "success",
          });

          cancel();
          handleQuery();
        });
      } else {
        createParameter(state.formData).then((res) => {
          ElMessage({
            message: "已创建",
            type: "success",
          });

          cancel();
          handleQuery();
        });
      }
    }
  });
}
</script>
  
  <style lang="scss">
.parameterManagement {
  margin-top: 10px;
}
// 改变弹框按钮 颜色
.ExitConfirmButton {
  background: red;
  color: #fff !important;
}
</style>
  