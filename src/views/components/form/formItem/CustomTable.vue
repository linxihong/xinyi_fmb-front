<template>
  <div class="table_cls">
    <!-- 表格 -->
    <el-table ref="tableContainer" border v-loading="loading" stripe :data="tableData" highlight-current-row row-key="id"
      @row-click="handleRowClicsk" @selection-change="handleSelectionChanges" :cell-style="cellStyle"
      :style="{ width: resourceType ? '99.9%' : '100%', height: tableMaxHeight - 20 + 'px', }">
      <el-table-column :label="$t('label.serialNo')" type="index" :width="$t('label.serialNo') === '序号' ? 50 : 80" />
      <el-table-column type="selection" width="40" align="center" v-if="selection" />
      <template v-for="(col, index) in column" :key="index">
        <el-table-column v-if="!col.hide" :label="getheadTextFun(col.header)" show-overflow-tooltip
          :width="col.width ? col.width : 'anto'">
          <template #default="scope">
            <span v-if="isFieldHandler(col)">
              <span v-if="colorType"><i :class="getClorFun(scope.row[col.field])"></i>&nbsp;&nbsp;&nbsp;</span>
              <span>{{ getStatusText(scope.row[col.field]) }}</span>
            </span>
            <!-- <span v-else :class="getClassSpan(scope.row[col.field], col.field)">{{
              getStatusTextFun(scope.row[col.field],
                scope.row, col.field) }}</span> -->
            <div v-else :class="getClassSpan(scope.row[col.field], col.field)" style="display: flex;">
              <img src="../../../../assets/icons/HOLDED@3x.png" alt=""
                v-if="imgIcons && col.field === 'ID' && scope.row.HOLDED === 'Y'" class="Listimg_cls">
              <img src="../../../../assets/icons/NA@3x.png" alt=""
                v-else-if="imgIcons && col.field === 'ID' && scope.row.STATE === 'NA'" class="Listimg_cls">
              <img src="../../../../assets/icons/WAITIN@3x.png" alt=""
                v-else-if="imgIcons && col.field === 'ID' && scope.row.STATE === 'WAITOUT'" class="Listimg_cls">
              <img src="../../../../assets/icons/STORED@3x.png" alt=""
                v-else-if="imgIcons && col.field === 'ID' && scope.row.STATE === 'COMPLETED'" class="Listimg_cls">
              <img src="../../../../assets/icons/ALTERNATING@3x.png" alt=""
                v-else-if="imgIcons && col.field === 'ID' && scope.row.STATE === 'ALTERNATING'" class="Listimg_cls">
              &nbsp;&nbsp;
              <img src="../../../../assets/icons/MOVING@3x.png" alt=""
                v-else-if="imgIcons && col.field === 'ID' && scope.row.STATE === 'TRANSFERING'" class="Listimg_cls">
              &nbsp;&nbsp;

              <template v-if="imgIcons && col.field === 'ID'">
                {{ getStatusText(scope.row.ID) }}
              </template>
              <template v-else>
                {{ getStatusTextFun(scope.row[col.field], scope.row, col.field) }}
              </template>
            </div>
          </template>
        </el-table-column>
      </template>
      <el-table-column :min-width="btnWidth" :label="$t('label.operation')" align="center" class-name="table-operation"
        fixed="right" v-if="operationButtons.length > 0">

        <template #default="scope">

          <el-button v-for="(action, idx) in getFilteredButtons(scope.row.status)" :key="idx" type="primary" link
            :disabled="(action.text === 'publish' && scope.row.STATE === 'Y')" class="btn-text-cls"
            v-has-perm="action.perms" @click.stop="action.handler(scope.row)">
            {{ getheadTextFun(action.text) }}
          </el-button>

        </template>
      </el-table-column>
      <template v-slot:empty>
        <svg-icon icon-class="noData" width="160px" height="160px" />
      </template>
    </el-table>

    <!-- 分页 -->
    <div style="background-color: #040404;height: 38px;">
      <pagination v-if="total > 0" :total="total" v-model:pageNumTo="queryParams.pageNum"
        v-model:pageSizeTo="queryParams.pageSize"   @size-change="handleSizeChange"
        @current-change="handleCurrentChange"/>
    </div>
  </div>
</template>

<script>
import { ElTable, ElTableColumn, ElButton } from "element-plus";
import { ref } from 'vue';
import useStore from "@/store";
const { app } = useStore();
// import { get } from "sortablejs";
export default {
  components: {
    ElTable,
    ElTableColumn,
    ElButton,
    //   Pagination,
    //   SvgIcon
  },
  props: {
    getStatusText: {
      type: Function,
      // required: true,
      default: () => { }, // 默认是一个空函数，防止直接调用时报错
    },
    getClorFun: {
      type: Function,
      // required: true,
      default: () => { } // 默认是一个空函数，防止直接调用时报错
    },
    handleRowClick: {
      type: Function,
      // required: true,
    },
    handleSelectionChange: {
      type: Function,
    },
    tableData: {
      type: Array,
      default: () => [],
    },
    column: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    colorType: {
      type: Boolean,
      default: false,
    },
    roleType: {
      type: Boolean,
      default: false,
    },
    resourceType: {
      type: Boolean,
      default: false,
    },
    operationWidth: {
      type: Boolean,
      default: false,
    },
    imgIcons: {
      type: Boolean,
      default: false,
    },
    nextBtnDisabled: {
      type: Boolean,
      default: false,
    },
    total: {
      type: Number,
      default: 0,
    },
    tableMaxHeight: {
      // type: String,
      type: Number,
      // eslint-disable-next-line vue/require-valid-default-prop
      default: "400px",
    },
    btnWidth: {
      type: String,
      default: "100",
    },
    queryParams: {
      type: Object,
      default: () => ({
        pageNum: 1,
        pageSize: 10,
      }),
    },
    fieldHandlers: {
      type: Array,
      default: () => [],
    },
    selection: {
      type: Boolean,
      default: false,
    },
    operationButtons: {
      type: Array,
      default: () => [],
    },
  },
  computed: {
    isFieldHandler() {
      return (col) => {
        return this.fieldHandlers.includes(col.field);
      };
    },
  },
  methods: {
     resetScrollPosition () {
      if (this.$refs.tableContainer) {
        const tableContainer = this.$refs.tableContainer;
        tableContainer.setScrollTop(0);
      }
    },
    // 判断按钮是否应该显示的方法
    getFilteredButtons(status) {
      return this.operationButtons.filter(button => {

        if (this.roleType) {

          if (['edit', '编辑', 'enable', '启用', 'delete', '删除'].includes(button.text)) {
            return !status;
          }
          // 只有当 status 为 true 时才显示禁用按钮  
          if (button.text === '禁用' || button.text === 'forbidden') {
            return status;
          }
        }
        return true;
      });
    },
    handleRowClicsk(row, column, event) {
      this.$emit("handleRowClick", row, column, event);
    },
    handleSelectionChanges(val) {
      this.$emit("handleSelectionChange", val);
    },
    getClassSpan(data, res) {
      if (res === 'PRODUCTEMPTY') {
        if (data === 'Y') {
          return 'span_bg_y'
        } else if (data === 'N') {
          return 'span_bg_n'
        }
      } else if (res === 'COMMENTS') {
        return this.getBackgroundColorClass(data);
      }
      return ''
    },
    cellStyle({ row, rowIndex }) {
      if (row.ELAPSEDTIME && this.compareWithFiveMinutes(row.ELAPSEDTIME)) {
        return {
          color: "#fff",
          // textAlign: "center",
          background: "#ff9d01 !important",
          fontWeight: 700,
          borderBottom: '1px solid #fff'
        };
      }
    },
    getBackgroundColorClass(data) {
      // 确保data是一个数字，并且去掉任何百分号
      if (data) {
        let datas = parseFloat(data.replace('%', ''));
        if (isNaN(datas)) {
          return '';
        }
        if (datas >= 0 && datas <= 30) {
          return 'span_bg_red'; // 红色背景
        } else if (datas > 30 && datas <= 80) {
          return 'span_bg_yellow'; // 黄色背景
        } else if (datas > 80 && datas <= 100) {
          return 'span_bg_green'; // 绿色背景
        } else {
          // 如果data超出0到100的范围，返回默认类名或抛出错误
          return '';
        }
      }

    },
    getStatusTextFun(data, res, field) {
      const statusTexts = {
        'zh-cn': {
          NA: '未知',
          Y: '是',
          N: '否',
          OP: "下料",
          LP: "上料",
          Manual: "手动",
          Auto: "自动",
          'T型料架': 'T型料架',
          ProcessEquipment: '工艺设备',
          '管理员': "管理员",
          // 可以继续添加其他状态...  
        },
        default: {
          NA: 'NA',
          Y: 'Y',
          N: 'N',
          OP: "OP",
          LP: "LP",
          Manual: "Manual",
          Auto: "Auto",
          'T型料架': 'T-Rack',
          '工艺设备': 'ProcessEquipment',
          '管理员': 'Administrator',
          // 保持与 'zh-cn' 相同的键，但值为英文  
        },
      };
      // 确保 data 是一个有效的字符串，并且不是空字符串  
      if (!data) {
        return ''; // 或者其他适当的默认值  
      }
      // 获取当前语言对应的文本对象  
      const texts = { ...statusTexts[app.language] || statusTexts.default };

      // 如果 data 是 'PRODUCTEMPTY'，则根据 res.PRODUCTEMPTY 的值来修改翻译  
      if (field === 'PRODUCTEMPTY') {
        texts.Y = res?.PRODUCTEMPTY === 'Y' ? '空' : '是'; // 如果 res.PRODUCTEMPTY 是 'Y'，则 Y 变为 '空'，否则保持为 '是'  
        texts.N = res?.PRODUCTEMPTY === 'N' ? '满' : '否'; // 如果 res.PRODUCTEMPTY 是 'N'，则 N 变为 '满'，否则保持为 '否'  
      }
      if (field === 'ELAPSEDTIME') {
        return this.formatTime(res.ELAPSEDTIME)
      }
      return texts[data] || `${data}`; // 提供更清晰的错误信息  
    },
    getheadTextFun(data) {
      return this.$t(`label.${data}`) || data
    },
    compareWithFiveMinutes(secondsStr) {
      // 将字符串秒数转换为数字
      const seconds = parseInt(secondsStr, 10);

      // 检查转换是否成功以及秒数是否为非负整数
      // if (isNaN(seconds) || seconds < 0) {
      //   throw new Error("输入的不是有效的秒数");
      // }

      // 计算分钟数
      const minutes = Math.floor(seconds / 60);

      // 与5分钟进行比较并返回结果
      return minutes >= 5 ? true : false;
    },
    formatTime(seconds) {
      // 计算总小时数，并取整
      const hours = Math.floor(seconds / 3600);
      // 为了符合常规时间显示（秒数进位到下一分钟），我们应该这样处理：
      let remainingSecondsAfterHours = seconds - (hours * 3600);

      // 计算总分钟数，并取整（注意这里要用处理后的剩余秒数）
      const minutes = Math.floor(remainingSecondsAfterHours / 60);
      // 计算最终的秒数（0-59之间）
      const secondsPart = remainingSecondsAfterHours % 60;

      // 使用 padStart 方法确保小时、分钟和秒都是两位数
      const formattedHours = String(hours).padStart(2, '0');
      const formattedMinutes = String(minutes).padStart(2, '0');
      const formattedSeconds = String(secondsPart).padStart(2, '0');

      // 格式化输出为 HH:MM:SS
      return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
    },
 
  },
};
</script>

<style scoped>
:deep(.el-button.is-link.is-disabled) {
  color: #909399;
}

.table-buttons {
  margin-bottom: 10px;
}

.btn-text-cls {
  box-shadow: none;
  color: var(--radio-color);
}

.table-operation {
  /* Add your styles here */
}

.span_bg_y {
  color: #01ffff;
}

.span_bg_n {
  color: #e6ff80;
}

.span_bg_red {
  color: #ef4b59;
}

.span_bg_yellow {
  color: #ff9d01;
}

.span_bg_green {
  color: #00e600
}

.Listimg_cls {
  width: 20px;
  height: 20px;
}
</style>