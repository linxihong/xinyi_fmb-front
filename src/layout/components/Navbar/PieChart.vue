<template>
  <div ref="pieChart" style="width: 600px; height: 400px"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "PieChart",
  props: {
    chartData: {
      type: Object,
      required: true,
    },
  },
  mounted() {
    // alert(33);
    this.initChart();
  },
  methods: {
    initChart() {
      // 计算总和
      let total = this.chartData.data.reduce((sum, item) => sum + item.value, 0);

      // 转换为百分比数据（保留两位小数）
      const data = this.chartData.data.map((item) => ({
        ...item,
        // 注意：这里计算的是百分比值，不是带%的字符串
        value: ((item.value / total) * 100).toFixed(2),
      }));
      // console.log(data,'datadatadatadatadatadatadatadata');
      const chartDom = this.$refs.pieChart;
      //   console.log(chartDom, "chartDom");
      const myChart = echarts.init(chartDom);
      const option = {
        title: {
          text: "警报统计",
          left: "center",
          textStyle: {
            color: '#fff' // 这里设置标题颜色为红色
        }
        },
        tooltip: {
          trigger: "item",
        },
        legend: {
          orient: "vertical",
          left: "left",
          textStyle: {
            //图例文字的样式
            color: "#fff",
            fontSize: 16,
          },
        },
        series: [
          {
            name: "访问来源",
            type: "pie",
            radius: "50%",
            // ... 其他series配置
            data: data.map((item) => ({
              // 这里仍然使用不带%的百分比值
              value: parseFloat(item.value), // 转换回数字，因为ECharts期望value是数字
              name: item.name,
            })),
            label: {
              show: true,
              position: "inside",
              formatter:  "{d}%", // 在这里添加%
            },
            tooltip: {
              trigger: "item",
              formatter:"{b}: ({d}%)"
            },
          },
        ],
      };
      myChart.setOption(option);
    },
  },
  watch: {
    chartData: {
      handler(newVal) {
        if (this.$refs.pieChart) {
          this.$refs.pieChart.chart.setOption({
            series: [
              {
                data: newVal.data,
              },
            ],
          });
        }
      },
      deep: true,
    },
  },
  beforeUnmount() {
    if (this.$refs.pieChart) {
      this.$refs.pieChart.chart.dispose();
    }
  },
};
</script>

<style scoped>
/* 样式可以根据需要调整 */
</style>