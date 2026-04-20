<template>
  <div class="mian_dia_cls">
    <el-row class="row_list_cls"> {{ $t('label.DestinationData') }}</el-row>
    <el-row :gutter="20" style="margin: 0; display: flex; justify-content: space-between">
      <el-col :span="6">
        <el-form-item :label="$t('label.DeviceCoding')">
          <el-input v-model="queryHistoryParams.params.machinename" />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item :label="$t('label.DeviceName')">
          <el-input v-model="queryHistoryParams.params.machinealiasname" />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item :label="$t('label.ParameterCoding')">
          <el-input v-model="queryHistoryParams.params.parametername" />
        </el-form-item>
      </el-col>

      <el-col :span="6">
        <el-form-item :label="$t('label.parameterName')">
          <el-input v-model="queryHistoryParams.params.paramaliasname" />
        </el-form-item>
      </el-col>

      <el-col :span="6">
        <el-form-item :label="$t('label.PointCoding')">
          <el-input v-model="queryHistoryParams.params.pointcode" />
        </el-form-item>
      </el-col>
    </el-row>
    <!-- </el-row> -->
    <div class="page-search-btns1" style="margin-right: 10px; margin-bottom: 20px">
      <el-button @click="handleQuery" v-has-perm="['sys:user:search']"> {{ $t('label.Query') }}</el-button>
      <el-button @click="resetQuery" v-has-perm="['sys:user:reset']"> {{ $t('label.Reset') }}</el-button>
    </div>
    <el-table class="drow_table" :data="tableHistoryData" style="width: 100%" row-key="id" :height="dialogHeight">
      <!-- <el-table-column type="selection" width="45px"></el-table-column> -->
      <el-table-column :label="$t('label.serialNo')" width="80">
        <template #default="scope">
          {{ scope.$index + 1 }}
        </template>
      </el-table-column>
      <el-table-column prop="PARAMETERNAME" :label="$t('label.ParameterCoding')" width="anto" />
      <el-table-column prop="PARAMALIASNAME" :label="$t('label.parameterName')" width="anto" />
      <!-- <el-table-column prop="ID" label="Name" width="100" /> -->
      <!-- <el-table-column prop="MACHINENAME" label="Address" width="100" /> -->
      <el-table-column prop="POINTCODE" :label="$t('label.PointCoding')" width="anto" />
      <el-table-column prop="PARAMALIASNAME" :label="$t('label.ParameterAlias')" width="anto">
        <template #default="scope">
          <el-input v-model="scope.row.PARAMALIASNAME" :maxlength="getLengthFun(scope.row)"></el-input>
        </template>
      </el-table-column>
      <el-table-column :label="$t('label.unit')" prop="PARAMUNITCODE" width="100">
        <template #default="scope">
          <el-input v-model="scope.row.PARAMUNITCODE" :maxlength="getLengthFun(scope.row)"></el-input>
        </template>
      </el-table-column>
      <el-table-column :label="$t('label.Length')" prop="PARAMUNITSIZE" width="50">
        <template #default="scope">
          <el-input v-model="scope.row.PARAMUNITSIZE"></el-input>
        </template>
      </el-table-column>
      <!-- <el-table-column label="最小值" property="MINVALUE" width="anto">
        <template #default="scope">
          <el-input-number v-model="scope.row.MINVALUE" @change="handleChange" :min="0" :max="99999"></el-input-number>
        </template>
      </el-table-column> -->
      <el-table-column width="100" :label="$t('label.operation')" align="center" class-name="table-operation"
        fixed="right">
        <template #default="scope">
          <el-button type="primary" link @click.stop="handleDelete(scope.row, scope.$index)">{{ $t('label.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="mian_dia_cls_btn">
      <el-button type="primary" @click="debouncedSubmitForm">{{ $t('label.save') }}
      </el-button>
    </div>
    <pagination v-if="Historytotal > 0" :total="Historytotal" v-model:pageNumTo="queryHistoryParams.pageNum"
      v-model:pageSizeTo="queryHistoryParams.pageSize" style="padding: 4px 80px 4px 0" />
  </div>
</template>

<script>

import bus from "@/utils/mitt";
import _ from 'lodash';
import { getFabLayoutList, modifyList, deleteCode } from "@/api/fabLayout.js";
import { ElMessage } from "element-plus";
export default {
  props: ['selectSvgInfo', 'dialogVisibleDataSource'],
  // props: {
  //     dialogVisible: {
  //       type: Boolean,
  //       required: false,
  //     },
  //   },
  name: "createFabLayout",
  data() {
    return {
      Btnstatus: [],
      alarmMessagetHistoryList: [],
      queryHistoryParams: {
        params: {
          machinename: "",
          paramaliasname: "",
          parametername: '',
          machinealiasname: '',
          pointcode: ''
        },
        pageNum: 1,
        pageSize: 20,
      },
      Historytotal: 0,
    };
  },
  computed: {
    tableHistoryData() {
      return this.alarmMessagetHistoryList.filter((item, index) => index < this.queryHistoryParams.pageNum * this.queryHistoryParams.pageSize && index >= this.queryHistoryParams.pageSize * (this.queryHistoryParams.pageNum - 1));
    },
    dialogHeight() {
      return document.body.clientHeight * 0.6;
    },
  },
  methods: {

    getLengthFun(data) {
      return data.PARAMUNITSIZE || 99
    },
    handleDelete(data, index) {
      let obj = {
        "layoutCode": this.selectSvgInfo.id,
        "parameterId": data.ID
      }
      deleteCode(obj).then((res) => {
        if (res.code === '0') {
          this.handleQuery()
          // bus.emit("arr_status", true)
        }
      });
    },
    formDataBtn() {
      if (this.alarmMessagetHistoryList.length === 0) {
        ElMessage({
          message: "源数据不能为空",
          type: "error",
        });
        return
      } else {
        // 请求接口
        const keysToRemove = ['SUBPRODUCTLINECODE', 'SUBPRODUCTLINE', 'MACHINEALIASNAME', 'PRODUCTLINE'];
        const transformedArrayEfficient = this.alarmMessagetHistoryList.map(obj => {
          const newObj = {};
          for (const key in obj) {
            if (!keysToRemove.includes(key)) {
              newObj[key] = obj[key];
            }
          }
          return newObj;
        });
        const transformedArrays = transformedArrayEfficient.map(obj => {
          const newObj = {};
          // 遍历原始对象的所有属性  
          for (const key in obj) {
            if (key === 'MACHINENAME') {
              newObj.machineName = obj[key];
            } else if (key === 'LAYOUTCODE') {
              newObj.layoutCode = this.selectSvgInfo.id
            } else if (key === 'MINVALUE') {
              newObj.minValue = obj[key];
            } else if (key === 'MAXVALUE') {
              newObj.maxValue = obj[key];
            } else if (key === 'PARAMUNITNAME') {
              newObj.paramUnitName = obj[key];
            } else if (key === 'PARAMETERNAME') {
              newObj.parameterName = obj[key];
            } else if (key === 'PARAMUNITCODE') {
              newObj.paramUnitCode = obj[key];
            } else if (key === 'POINTCODE') {
              newObj.pointCode = obj[key];
            } else if (key === 'TYPE') {
              newObj.type = obj[key];
            } else if (key === 'ID') {
              newObj.id = obj[key];
            } else if (key === 'PARAMALIASNAME') {
              newObj.aliasName = obj[key];
            } else if (key === 'ParamUnitSize') {
              newObj.paramUnitSize = obj[key];
            }
            else {
              newObj[key] = obj[key];
            }
          }
          // 返回转换后的新对象  
          return newObj;

        });

        modifyList(transformedArrays).then((res) => {
          if (res.code === '0') {
            ElMessage({
              message: "保存成功",
              type: "success",
            });
            let arr = []
            this.alarmMessagetHistoryList.forEach(element => {
              let obj = {
                ALIASNAME: element.PARAMALIASNAME || '',
                PARAMUNITCODE: element.PARAMUNITCODE || ''
              }
              arr.push(obj)
            });
            this.selectSvgInfo.parameterlist = arr
            bus.emit("status", false)
          }
        });
        // bus.emit("status", false);
      }
    },
    handleQuery() {
      let p = {
        queryName: "GetIotParameterInfo",
        versionCode: "V0001",
        bindMap: {
          "MACHINENAME": this.queryHistoryParams.params.machinename || '',
          "MACHINEALIASNAME": this.queryHistoryParams.params.machinealiasname || '',
          "PARAMETERNAME": this.queryHistoryParams.params.parametername || '',
          "PARAMALIASNAME": this.queryHistoryParams.params.paramaliasname || '',
          "POINTCODE": this.queryHistoryParams.params.pointcode || '',
          "LAYOUTCODE": this.selectSvgInfo.id || ''
        }
      };
      getFabLayoutList(p).then((res) => {
        this.alarmMessagetHistoryList = res?.data || []
        this.Historytotal = this.alarmMessagetHistoryList.length || 0
      });

    },
    resetQuery() {
      this.queryHistoryParams.params.parametername = '',
        this.queryHistoryParams.params.aliasname = ''
      this.queryHistoryParams.params.pointcode = ''
      this.handleQuery();
    },
    // Cancel() {
    //   this.$emit("Cancel", false);
    //   this.dialogVisibles = false;
    // },
  },
  created() {
    this.debouncedSubmitForm = _.debounce(this.formDataBtn, 300); // 300 毫秒是延迟时间 
    this.handleQuery()
    bus.off('arr_status')
    bus.on('arr_status', (val) => {
      if (val) {
        this.handleQuery()
      }
    });
    bus.off('Cancel')
    bus.on('Cancel', (val) => {
      if (!val) {
        this.alarmMessagetHistoryList = []
      }


      // console.log(`接受到子组件的值${val}`)
    });
  },
  mounted() {

  },
  beforeUnmount() {
    bus.off('kanno')
  },

  watch: {
    dialogVisibleDataSource: {
      // 双向数据绑定的value
      handler: function (newVal, oldVal) {
        if (newVal) {
          this.handleQuery()
        }
      },
      deep: true,
      // immediate: true,
    },
  },
};
</script>


<style lang="less" scoped>
.mian_dia_cls {
  position: relative;

  .mian_dia_cls_btn {
    position: fixed;
    right: 96px;
    bottom: 31px
  }
}

.page-search-btns1 {
  display: flex;
  justify-content: flex-end;
}

.row_list_cls {
  display: flex;
  justify-content: flex-start;
  font-size: 22px;
  color: white;
  margin-bottom: 10px;
}
</style>
