<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"
        :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
        <rect x="0" y="0" width="500" :height="getparameterlistHeight" fill="rgba(0,207,190,0.15)" />
        <text ref="myText" 
      :x="getWidth / 2" 
      :y="getTextheight()" 
      font-size="50" 
      fill="#00CFBE" 
      text-anchor="middle">
  <tspan v-for="(item, index) in svgData" 
         :key="index" 
         :x="getWidth / 2" 
         :y="getListIndexY(index)" 
         :dy="getListIndexDy(index)" 
         font-size="50">
    {{ item.ALIASNAME }}: {{ toCustomExponential(item.POINTVALUE) }} &nbsp;{{ item.PARAMUNITCODE }}
  </tspan>
</text>
    </g>
</template>
<script>
import { getScale } from './fabLayoutUtils'
import { isEmpty } from '@/utils/common';

export default {
    components: {
    },
    props: ['height', 'color', 'width', 'type', 'fontSize', 'svgText', 'bdwidth', 'scale', 'stateid', 'svgData'],
    data() {
        return {
            scaleFactorX: this.getScaleFactor(null, null),
            scaleFactorY: this.getScaleFactor(null, null),
        }
    },
    computed: {
        getparameterlistHeight: {
            get() {
                const length = this.svgData.length;
                const baseHeight = 120;
                const increment = 50;
                if (length >= 20) {
                    return 320
                }
                // 直接应用递增规律，无需额外的条件检查
                return length === 0 || length === 1 ? 120 : baseHeight + (length - 1) * increment;
            }
        },

        getWidth() {
                return this.width || 500 // 或者根据你的 props 提供默认值
        },
        adjustedYPositions() {
            return this.svgData.map((item, index) => {
                // 基本的y坐标计算  
                let baseY = index * 70;
                // 根据isSpecial条件增加额外的偏移  
                if (item.isSpecial) {
                    baseY += 5; // 假设为特殊项增加5的偏移  
                }
                return baseY;
            });
        },
        backgroundWidth: {

            get() {
                if (this.svgData && this.svgData.some(x => x.value.toString().length >= 10)) {
                    return 500
                } else if (this.svgData && this.svgData.some(x => x.label.length >= 10)) {
                    return 270
                } else if (this.svgData && this.svgData.some(x => x.label.length > 5)) {
                    return 170
                }
                return 120
            }
        },
        backgroundHeight: {
            get() {
                if (isEmpty(this.svgData)) {
                    return 0;
                }
                return 16 * this.svgData.length + 5;
            }
        },
        backgroundHeightTransform: {
            get() {
                if (isEmpty(this.svgData)) {
                    return 0;
                }
                // console.log(16 * this.svgData.length + 10,'0000');
                return - 180;
            }
        }
    },
    watch: {
        svgData(newVal, oldVal) {
        },
    },
    methods: {
        toCustomExponential(num) {
            const length = num.toString().length;
            if (length >= 20) {
                // 使用toExponential方法获取科学计数法表示
                let [coefficient, exponent] = num && num.toExponential().split('e');

                // 将系数四舍五入到小数点后一位（如果需要）
                coefficient = parseFloat(coefficient).toFixed(1);

                // 移除toFixed可能添加的多余的0或.
                if (coefficient.endsWith('.0')) {
                    coefficient = coefficient.slice(0, -2);
                } else if (coefficient === '10.0') {
                    coefficient = '10'; // 特殊处理10.0的情况
                }

                // 构建最终的字符串
                return `${coefficient} x 10^${parseInt(exponent)}`;
            } else {
                let isNaNCheck = !isNaN(num) && num.toString().indexOf('.') !== -1;
                const numAsNumber = Number(num);
                if (isNaNCheck) {
                    return parseFloat(numAsNumber.toFixed(4));
                } else {
                    return num
                }
            }



        },
        getTextheight() {
            // this.alarmMessagetHistoryList.length === 1
            return this.svgData.length === 1 ? "25" : '15'
        },
        getListIndexX(data) {
            return 30; // 往后都是15
        },
        getListIndexY(data) {
            // return data === 0 ? 80 : data + 20; // 往后都是15
            if (data === 0) {
                return 50
            }
            return data + 50; // 往后都是15
        },
        getListIndexDy(data) {
            const indexMap = [30, 70, 130, 190, 250, 310];
            return data < indexMap.length ? indexMap[data] : ''; // 如果 data 大于等于数组长度，返回空字符串
        },
        getScaleFactor(current, defaultValue) {
            return getScale(null, null);
        }
    },
    created() {
    },
    mounted() {
        this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
        this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    }
}
</script>