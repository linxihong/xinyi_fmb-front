<template>
  <g id="columnGroup" stroke="none" stroke-width="1" fill="none" font-size="12" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'" :key="Math.floor(Math.random() * 100) + 1">
    <g v-for="(row, rowIndex) in tableRows" :key="rowIndex" :transform="`translate(0, ${rowIndex * (cellHeight + rowMargin)})`">
      <!-- 绘制单元格背景 -->
      <rect v-for="(_, cellIndex) in tableCols" :key="`${rowIndex}-${cellIndex}`" class="cell" :x="cellIndex * cellWidth" :y="0" :width="cellWidth" :height="cellHeight" />
      <!-- 绘制单元格文本 -->
      <text v-for="(cellDataItem, cellIndex) in row" :key="`${cellIndex}-${rowIndex}`" class="text" :x="cellIndex * cellWidth + cellWidth / 2" :y="cellHeight / 2" text-anchor="middle" dominant-baseline="middle">
        {{ cellDataItem }}
      </text>
    </g>
  </g>
</template>
  <script>
import bus from "@/utils/mitt";
import { getScale } from "../fabLayoutUtils";
export default {
  // props: ["height", "color", "width", "scale"],
  props: {
    height: {
      type: Number,
      default: 10,
    },
    color: {
      type: String,
      default: "",
    },
    id: {
      type: String,
      default: "",
    },
    width: {
      type: Number,
      default: 0,
    },
    scale: {
      type: Number,
      default: 0,
    },
    rows: {
      type: Number,
      default: 2,
    },
    cols: {
      type: Number,
      default: 5,
    },
  },
  data() {
    return {
      tableRows: [
        ["数据1", "数据2", "数据3", "数据4", "数据5"],
        ["更多数据", "更多数据", "更多数据", "更多数据", "更多数据"],
        // 可以根据需要添加更多行
      ],
      cellWidth: 80,
      cellHeight: 80,
      rowMargin: 0,
      // cellWidth: 100, // 每个单元格的宽度
      // cellHeight: 50, // 每个单元格的高度
      // rowMargin: 10,  // 行之间的间隔
      tableCols: 5, // 每行的单元格数量（这里可以省略，因为可以通过row.length获取）
      defautWidthPx: 12, // 默认16像素
      defautHeightPx: 24, // 默认24
      scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
      scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
    };
  },
  watch: {
    height(newVal, oldVal) {
      this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    },
    width(newVal, oldVal) {
      this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    },
  },
  methods: {
    getScaleFactor(current, defaultValue) {
      return getScale(current, defaultValue);
    },
  },
  computed: {},
  created() {
  },
  mounted() {
    bus.on("data", (val) => {
      // console.log("传过来的数据", val);
      if (val.id === this.id) {
        this.tableRows = val.data;
        this.tableCols = this.tableRows[0].length;
      }
    });
    this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
    this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
  },
};
</script>
  <style lang="less" scoped>
.cell {
  fill: #1f2530;
  stroke: #91d8c2;
  stroke-width: 1;
}
.text {
  font-size: 12px;
  fill: #01bfb0;
  text-anchor: middle;
  alignment-baseline: middle;
}
</style>