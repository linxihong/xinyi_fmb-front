<template>
  <div class="mian_dia_cls">
    <el-row class="row_list_cls">{{ $t('label.SourceData') }}</el-row>
    <el-row :gutter="20" style="margin: 0; display: flex; justify-content: space-between">
      <el-col :span="6" v-if="this.selectSvgInfo.type === 'ParamValue'">
        <el-form-item :label="$t('label.DeviceCoding')">
          <el-input v-model="queryHistoryParams.params.machinename" />
        </el-form-item>
      </el-col>
      <el-col :span="6" v-if="this.selectSvgInfo.type === 'ParamValue'">
        <el-form-item :label="$t('label.DeviceName')" > 
          <el-input v-model="queryHistoryParams.params.machinealiasname" />
        </el-form-item>
      </el-col>
      <el-col :span="6" v-if="this.selectSvgInfo.type === 'ParamValue'">
        <el-form-item :label="$t('label.ParameterCoding')">
          <el-input v-model="queryHistoryParams.params.parametername" />
        </el-form-item>
      </el-col>

      <el-col :span="6" v-if="this.selectSvgInfo.type === 'ParamValue'">
        <el-form-item :label="$t('label.parameterName')" >
          <el-input v-model="queryHistoryParams.params.paramaliasname" />
        </el-form-item>
      </el-col>

      <el-col :span="6" v-if="this.selectSvgInfo.type === 'ParamValue'">
        <el-form-item :label="$t('label.PointCoding')" >
          <el-input v-model="queryHistoryParams.params.pointcode" />
        </el-form-item>
      </el-col>

      <el-col :span="6" v-if="this.selectSvgInfo.type === 'IndexParameter'">
        <el-form-item :label="$t('label.LineBodyName')">
          <el-input v-model="queryHistoryParams.params.LINENAME" />
        </el-form-item>
      </el-col>

      <el-col :span="6" v-if="this.selectSvgInfo.type === 'IndexParameter'">
        <el-form-item :label="$t('label.IndexParameter')">
          <el-input v-model="queryHistoryParams.params.QUOTANAME" />
        </el-form-item>
      </el-col>

      <el-col :span="6" v-if="this.selectSvgInfo.type === 'IndexParameter'">
        <el-form-item :label="$t('label.constantName')">
          <el-input v-model="queryHistoryParams.params.QUOTANO" />
        </el-form-item>
      </el-col>
    </el-row>
    <!-- </el-row> -->
    <div class="page-search-btns1" style="margin-right: 10px; margin-bottom: 20px">
      <el-button @click="handleQuery" v-has-perm="['sys:user:search']"> {{ $t('label.Query') }}</el-button>
      <el-button @click="resetQuery" v-has-perm="['sys:user:reset']"> {{ $t('label.Reset') }}</el-button>
    </div>
    <el-table :data="tableHistoryData" :height="dialogHeight" ref="table" @selection-change="handleSelectionChange"
      highlight-current-row>

      <el-table-column label="选择ID" align="center" width="120" v-if="this.selectSvgInfo.type === 'IndexParameter'"
        show-overflow-tooltip>
        <template #default="scope">
          <el-radio v-model="selectedRow" :label="scope.row.ID" @change="handleRowChange(scope.row)"></el-radio>
        </template>
      </el-table-column>

      <el-table-column type="selection" width="55" v-else />
      <el-table-column :label="$t('label.serialNo')" width="80">
        <template #default="scope">
          {{ scope.$index + 1 }}
        </template>
      </el-table-column>
      <el-table-column prop="MACHINENAME" :label="$t('label.DeviceCoding')" width="anto"   v-if="this.selectSvgInfo.type === 'ParamValue'"/>
      <el-table-column prop="MACHINEALIASNAME" :label="$t('label.DeviceName')" width="anto"
        v-if="this.selectSvgInfo.type === 'ParamValue'" />
      <el-table-column prop="PARAMALIASNAME" :label="$t('label.parameterName')" width="anto"  v-if="this.selectSvgInfo.type === 'ParamValue'"/>
      <el-table-column prop="POINTCODE" :label="$t('label.PointCoding')" width="anto"
        v-if="this.selectSvgInfo.type === 'ParamValue'" />
      <el-table-column prop="PARAMETERNAME" :label="$t('label.ParameterAlias')" width="anto"  v-if="this.selectSvgInfo.type === 'ParamValue'"/>
      <el-table-column prop="SUBPRODUCTLINE" :label="$t('label.ProductionLine')" width="anto"
        v-if="this.selectSvgInfo.type === 'ParamValue'" />
     <el-table-column prop="LINENAME" :label="$t('label.LineBodyName')" width="anto"  v-if="this.selectSvgInfo.type === 'IndexParameter'"/> 
     <el-table-column prop="QUOTANAME" :label="$t('label.IndexParameter')" width="anto" v-if="this.selectSvgInfo.type === 'IndexParameter'"/>
     <el-table-column prop="QUOTANO" :label="$t('label.constantName')" width="anto" v-if="this.selectSvgInfo.type === 'IndexParameter'"/>
    </el-table>
    <pagination v-if="Historytotal > 0" :total="Historytotal" v-model:pageNumTo="queryHistoryParams.pageNum"
      v-model:pageSizeTo="queryHistoryParams.pageSize" style="padding: 4px 4px" />
    <!-- <div class="fixed_midder_btn">
      <el-button @click="Abbreviations">
        <el-icon><ArrowRightBold /></el-icon>
      </el-button>
    </div> -->
  </div>
</template>

<script>
import { ElMessage } from "element-plus";
import bus from "@/utils/mitt";
import { getFabLayoutList, modifyList, modifyParamLayoutCode } from "@/api/fabLayout.js";
// import { useSelectionStore } from '../../store/modules/useSelectionStore' // 确保路径正确
// const selectionStore = useSelectionStore();  
// import { useI18n } from 'vue-i18n'
// const { t } = useI18n()
export default {
  emits: ["handleClose"],
  props: ['selectSvgInfo', 'dialogVisibleDataSource', 'getList'],
  name: "createFabLayout",
  data() {
    return {
      alarmMessagetHistoryList: [

      ],
      queryHistoryParams: {
        params: {
          machinename: "",
          paramaliasname: "",
          parametername: '',
          machinealiasname: '',
          pointcode: '',
          QUOTANO: '',
          LINENAME:"",
          QUOTANAME:""
        },
        pageNum: 1,
        pageSize: 20,
      },
      Historytotal: 0,
      templateSelection: {},
      multipleSelection: [],
      selectedRow: '',
      // dialogVisibles: false,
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
    handleQuery() {
      if(this.selectSvgInfo.type === 'ParamValue'){
        let p = {
        queryName: "GetIotParameterList",
        versionCode: "V0001",
        bindMap: {
          "MACHINENAME": this.queryHistoryParams.params.machinename || '',
          "MACHINEALIASNAME": this.queryHistoryParams.params.machinealiasname || '',
          "PARAMETERNAME": this.queryHistoryParams.params.parametername || '',
          "PARAMALIASNAME": this.queryHistoryParams.params.paramaliasname || '',
          "POINTCODE": this.queryHistoryParams.params.pointcode || '',
          "LAYOUTCODE": '',
          "PARAMETERTYPE": this.selectSvgInfo.type === 'ParamValue' ? 'EQP' : 'MES'
        }
      };
      getFabLayoutList(p).then((res) => {
        this.alarmMessagetHistoryList = res?.data || []
        this.Historytotal = this.alarmMessagetHistoryList.length
      });
      }else{
        this.ParameterHandleQuery()
      }
     

    },
    ParameterHandleQuery(){
      let x = {
        queryName: "GetQuotaList",
        versionCode: "V0001",
        bindMap: {
          QUOTANO:  this.queryHistoryParams.params.QUOTANO || '',
          LINENAME: this.queryHistoryParams.params.LINENAME || '',
          QUOTANAME: this.queryHistoryParams.params.QUOTANAME || '',
        },
      };
      getFabLayoutList(x).then((res) => {
        this.alarmMessagetHistoryList = res?.data || []
        this.Historytotal = this.alarmMessagetHistoryList.length
      });
    },
    resetQuery() {
      this.queryHistoryParams.params = {};
      this.selectSvgInfo.type === 'ParamValue' ? this.handleQuery() : this.ParameterHandleQuery()
    },
    // 指标参数
    handleRowChange(val) {
      this.selectedRow = val.ID;
      let obj = {
        "lineName": val.LINENAME,
        "parameterName": val.QUOTANO
      }
      let p = {
        "id": this.selectedRow,
        "layoutCode": "1"
      }
      modifyParamLayoutCode(p).then(res => {
        if (res.code === '0') {
          this.selectSvgInfo.IndexParameters = obj
          this.selectSvgInfo.paramaliasname = val.QUOTANAME
          this.selectSvgInfo.lineName = val.LINENAME
          this.$emit('handleClose')
        }
      })
    },
    handleSelectionChange(val) {

      this.multipleSelection = val;
      // localStorage.setItem('multipleSelection',val);
      // bus.emit('multipleSelectionLength_status',val)
      const keysToRemove = ['SUBPRODUCTLINECODE', 'SUBPRODUCTLINE', 'MACHINEALIASNAME', 'PRODUCTLINE'];
      const transformedArrayEfficient = this.multipleSelection.map(obj => {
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
          } else if (key === 'PARAMETERTYPE') {
            newObj.parameterType = obj[key];
          }
          else {
            newObj[key] = obj[key];
          }
          newObj.layoutCode = this.selectSvgInfo.id
        }
        // 返回转换后的新对象  
        return newObj;

      });
      // console.log(transformedArrays, 'transformedArrays');
      if (this.multipleSelection.length > 0) {
        modifyList(transformedArrays).then((res) => {
          if (res.code === '0') {
            bus.emit("arr_status", true)
          }
        });

      }
    },
    Abbreviations() {
      // console.log("我点了");
      // if (this.multipleSelection.length === 0) {
      //   ElMessage({
      //     message: "源数据不能为空",
      //     type: "error",
      //   });
      //   return
      // }
      // bus.emit("kanno",this.multipleSelection)
      // this.$emit("Confirm", false);
      // this.dialogVisibles = false;
    },

    removeObjectWithId(arr, id) {
      return arr.filter((obj) => obj.ID !== id);
    }

  },
  created() {
    bus.off('Cancel')
    bus.on('Cancel', (val) => {
      if (!val) {
        this.multipleSelection = [];
        this.selectedRow = ''
      }
    });
    
    this.selectSvgInfo.type === 'ParamValue' ? this.handleQuery() : this.ParameterHandleQuery()
  },
  mounted() { },
  beforeUnmount() { },
  watch: {
    dialogVisibleDataSource: {
      // 双向数据绑定的value
      handler: function (newVal, oldVal) {
        if (newVal) {
          this.selectSvgInfo.type === 'ParamValue' ? this.handleQuery() : this.ParameterHandleQuery()
        }
      },
      deep: true,
      // immediate: true,
    },
  },
};
</script>


<style lang="less" scoped>
:deep(.el-table .cell.el-tooltip) {
  display: flex;
  justify-content: flex-start;
  margin-left: 20px;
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
