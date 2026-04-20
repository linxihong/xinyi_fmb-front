<template>
  <el-dialog v-model="dialogVisibles" title="选择数据源" width="40%" :before-close="handleClose" class="home-confirm-dialog" :close-on-click-modal="false" :key="Math.floor(Math.random() * 100) + 1">
    <el-button type="primary" link @click="addRows()">
      <el-icon> <Plus /> </el-icon>增加行</el-button
    >
    <el-button type="primary" link @click="addColumn()">
      <el-icon> <Plus /> </el-icon>增加列</el-button
    >&nbsp;&nbsp;&nbsp;
    <el-input v-model="columnLabel" style="width: 200px" placeholder="请输入要增加的列名label"></el-input>
    <el-table :data="tableData" border height="100%" w>
      <el-table-column v-for="item in columnData" :label="item.label" :prop="item.prop" width="anto">
        <template #default="scope">
          <span v-if="scope.row[item.prop] !== null">
            <el-input v-model="scope.row[item.prop]"></el-input>
          </span>
          <!-- <span style="color: red; cursor: pointer" v-else @click="deleteColumns(item.prop)">删除列</span> -->
          <el-button v-else @click="deleteColumns(item.prop)" type="primary" link>删除列 </el-button>
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作" width="anto">
        <template #default="scope">
          <el-button @click="deleteRows(scope)" v-if="scope.$index < tableData.length - 1" type="primary" link v-has-perm="['sys:user:update']">删除行 </el-button>
        </template>
      </el-table-column>
    </el-table>

    <template #footer>
      <el-button @click="cancel">取 消</el-button>
      <el-button type="primary" @click="submitForm">确 定</el-button>
    </template>
  </el-dialog>
</template>
<script>
import bus from "@/utils/mitt";
import { ElMessage } from "element-plus";
export default {
  //   props: ["svgLists"],
  name: "Index",
  data() {
    return {
      dialogVisibles: false,
      columnLabel: "", //要增加的列名
      columnPropIndex: 0, //列属性自增
      columnData: [], //列标题数组
      tableData: [{}], //表格数据
      commponetId: {},
    };
  },
  methods: {
    //添加行
    addRows() {
      const circle = this.tableData[0]; //取出数组中第一个对象
      if (circle) {
        const newObj = {};
        for (let key in circle) {
          //把第一个对象的属性都赋值给新对象newObj  然后每个属性的值都设置为空；
          newObj[key] = "";
        }
        this.tableData.splice(this.tableData.length - 1, 0, newObj);
      }
    },

    //删除行
    deleteRows(scope) {
      this.tableData.splice(scope.$index, 1);
    },

    //添加列
    addColumn() {
      if (this.columnLabel) {
        const _this = this;
        // 1、//列标题数组中 增加一个标题
        const columnObj = {};
        var propStr = "items"; //自定义一个列属性；

        columnObj.prop = propStr + this.columnPropIndex; //拼接自增数
        columnObj.label = this.columnLabel;
        this.columnData.push(columnObj);
        _this.columnPropIndex++; //自增数每次加一
        _this.columnLabel = "";

        //2、数据包中每个对象增加一个生成的新属性
        _this.tableData.forEach(function (item, index) {
          //遍历数据包
          //每个对象新加一个属性 每一行数据值默认给''
          if (index < _this.tableData.length - 1) {
            Reflect.set(item, columnObj.prop, "");
          } else {
            //最后一个给null  才会是删除列的按钮 不然是输入框
            Reflect.set(item, columnObj.prop, null);
          }
        });
      } else {
        ElMessage({
          message: "请输入要增加的列名label",
          type: "error",
        });
      }
    },

    //删除列
    deleteColumns(property) {
      const _this = this;
      // 你想删除属性:property
      _this.tableData.forEach(function (item, index) {
        delete item[property]; // 正确使用delete关键字
      });
      // 2、删除表头数组里的数据
      //   _this.columnData.forEach(function (item, index) {
      //     if (item.prop === property) {
      //       _this.columnData.splice(index, 1);
      //     }
      //   });
      for (let i = _this.columnData.length - 1; i >= 0; i--) {
        if (_this.columnData[i].prop === property) {
          _this.columnData.splice(i, 1);
        }
      }
    },
    submitForm() {
      // bus.off('data');
      if (!this.containsEmptyObject(this.tableData)) {
        // let filteredArray = this.tableData.filter((obj) => {
        //   // 检查对象是否有任何非null和非""的属性值
        //   return Object.values(obj).some((value) => value !== null && value !== "");
        // });
        // console.log(filteredArray,'filteredArray');
        // 首先，从 obj2 提取所有的 label，这将是我们结果数组的第一行
        let headers = this.columnData.map((item) => item.label);

        // 初始化结果数组
        let result = [headers];

        // 遍历 ovj 数组
        this.tableData.forEach((item) => {
          // 对于 ovj 中的每个对象，根据 obj2 中的 prop 提取相应的值
          let row = this.columnData.map((propItem) => item[propItem.prop] || ""); // 使用 '' 替换 null 值（如果需要）
          result.push(row);
        });
        // 使用 filter() 和 every() 来过滤掉所有元素都是空字符串的数组
        let filteredArrays = result.filter((array) => !array.every((item) => item === ""));
        bus.emit("data", {
          id: this.commponetId.id,
          data: filteredArrays,
        });
        bus.emit("val", {
          id: this.commponetId.id,
          data: filteredArrays,
        });
        this.cancel();
      } else {
        ElMessage({
          message: "请至少新增一行一列",
          type: "error",
        });
      }
    },
    cancel() {
      this.dialogVisibles = false;
      this.columnData = [];
      this.tableData = [{}];
      this.columnLabel = "默认值";
      this.addColumn();
      this.addRows();
      this.tableData[0].items0 = "参数";
      //   bus.off('data')
      //   this.dialogVisible = false;
      //   this.$emit("cancel", false);
    },
    handleClose() {
      this.cancel();
    },
    containsEmptyObject(arr) {
      // 遍历数组中的每个元素
      for (let i = 0; i < arr.length; i++) {
        // 检查当前元素是否为一个对象
        if (arr[i] && typeof arr[i] === "object" && arr[i].constructor === Object) {
          // 进一步检查该对象是否为空（即没有自有属性）
          let isEmpty = true;
          for (let key in arr[i]) {
            // 如果对象中有任何一个自有属性，则它不是空对象
            if (arr[i].hasOwnProperty(key)) {
              isEmpty = false;
              break;
            }
          }
          // 如果发现是空对象，则返回true
          if (isEmpty) {
            return true;
          }
        }
      }
      // 如果数组中没有空对象，则返回false
      return false;
    }
  },
  computed: {},
  created() {
    bus.on("status", (val) => {
      //   console.log("打开的", val);
      this.dialogVisibles = val.status;
      this.commponetId = val.data;
    });
    this.columnLabel = "默认值";
    this.addColumn();
    this.addRows();
    this.tableData[0].items0 = "参数";
  },
  mounted() {},
  watch: {
    // dialogVisible: {
    //   // 双向数据绑定的value
    //   handler: function (newVal, oldVal) {
    //     console.log(newVal, oldVal, "--------------------");
    //     if (newVal) {
    //       this.dialogVisibles = newVal;
    //     }
    //   },
    //   deep: true,
    //   immediate: true,
    // },
  },
};
</script>

<style lang="scss">
.el-table__header {
  width: 200px;
  //   height: 100% !important;
}
</style>