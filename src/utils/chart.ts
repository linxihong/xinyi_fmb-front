//柱状图
export function getBar(data: any) {
    let option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        xAxis: {
            type: 'category',
            data: data.xdata
        },
        yAxis: {
            type: 'value'
        },
        grid: {
            left: '1%',
            right: '4%',
            bottom: '3%',
            top: '3%',
            containLabel: true
        },
        series: [
            {
                data: data.sdata,
                type: 'bar',
                showBackground: true,
                backgroundStyle: {
                    color: 'rgba(180, 180, 180, 0.2)'
                }
            }
        ]
    }
    return option;
}
//水平柱状图
export function getLevelBar(data: any) {
    let option = {
        title: {
            text: ''
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {},
        grid: {
            left: '1%',
            right: '4%',
            bottom: '3%',
            top: '1%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            boundaryGap: [0, 0.01]
        },
        yAxis: {
            type: 'category',
            data: data.ydata,
            axisLabel: {
                fontSize: 8
            }
        },
        series: [
            {
                // name: '进度（%）',
                type: 'bar',
                data: data.sdata,
                itemStyle: {
                    color: 'rgba(184, 68, 68, 1)'
                }
            }
        ]
    };
    return option;
}
//折线图
export function getLine(data: any) {
    let option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '1%',
            right: '4%',
            bottom: '3%',
            top: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: data.xdata
        },
        yAxis: {
            type: 'value'
        },
        series: [
            {
                data: data.sdata,
                type: 'line',
                smooth: true
            }
        ]
    };
    return option;
}
//饼图
export function getPieChart(data:any){
    let option = {
        tooltip: {},
        series: [
          {
            name: 'Access From',
            type: 'pie',
            radius: '80%',
            data: data.sdata,
            
          }
        ]
      };
      return option;
}
//漏斗图
export function getFunnel(data:any){
    let option = {
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b} : {c}%'
        },
        legend: {
          data: data.xdata
        },
      
        series: [
          {
            name: 'Funnel',
            type: 'funnel',
            left: 20,
            top: 50,
            bottom: 10,
            width: '90%',
            min: 0,
            max: 100,
            minSize: '0%',
            maxSize: '100%',
            sort: 'descending',
            gap: 2,
            label: {
              show: true,
              position: 'inside'
            },
            labelLine: {
              length: 10,
              lineStyle: {
                width: 1,
                type: 'solid'
              }
            },
            itemStyle: {
              borderColor: '#fff',
              borderWidth: 1
            },
            emphasis: {
              label: {
                fontSize: 20
              }
            },
            data: data.sdata
          }
        ]
      };
    return option
}