<template>
    <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"
        :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
        <rect id="矩形" :fill="getComponentsColor(colorStatus)" x="0" y="0" width="29.8342541" height="53.3701657" rx="14.9171271"></rect>
        <path
            d="M0,36.0049691 L29.8342541,36.0049691 L29.8342541,38.6569028 C29.8342541,46.8954046 23.1556289,53.5740299 14.9171271,53.5740299 C6.67862528,53.5740299 5.04462743e-16,46.8954046 0,38.6569028 L0,36.0049691 L0,36.0049691 Z"
            id="矩形备份-755" fill-opacity="0" :fill="getComponentsColor(colorStatus)"></path>
        <path
            d="M14.9171271,1.65745856 C23.1556289,1.65745856 29.8342541,8.33608384 29.8342541,16.5745856 L29.8342541,20.1381215 L29.8342541,20.1381215 L0,20.1381215 L0,16.5745856 C-1.00892549e-15,8.33608384 6.67862528,1.65745856 14.9171271,1.65745856 Z"
            id="矩形备份-756" fill-opacity="0.399352601" :fill="getComponentsColor(colorStatus)"></path>
        <path
            d="M0,34.8471017 L29.8342541,34.8471017 L29.8342541,38.4530387 C29.8342541,46.6915405 23.1556289,53.3701657 14.9171271,53.3701657 C6.67862528,53.3701657 5.04462743e-16,46.6915405 0,38.4530387 L0,34.8471017 L0,34.8471017 Z"
            id="矩形备份-771" fill-opacity="0.399352601" :fill="getComponentsColor(colorStatus)"></path>
        <path
            d="M1.62346384,10.6319017 C1.83353634,10.6319017 2.00383375,10.8021992 2.00383375,11.0122717 L2.00383375,43.8756489 C2.00383375,44.0857214 1.83353634,44.2560189 1.62346384,44.2560189 C1.41339133,44.2560189 1.24309392,44.0857214 1.24309392,43.8756489 L1.24309392,11.0122717 C1.24309392,10.8021992 1.41339133,10.6319017 1.62346384,10.6319017 Z"
            id="矩形备份-759" :fill="getComponentsColor(colorStatus)"></path>
        <path
            d="M28.3085467,10.6242228 C28.5186192,10.6242228 28.6889166,10.7945202 28.6889166,11.0045927 L28.6889166,43.8888804 C28.6889166,44.0989529 28.5186192,44.2692503 28.3085467,44.2692503 C28.0984742,44.2692503 27.9281768,44.0989529 27.9281768,43.8888804 L27.9281768,11.0045927 C27.9281768,10.7945202 28.0984742,10.6242228 28.3085467,10.6242228 Z"
            id="矩形备份-770" :fill="getComponentsColor(colorStatus)"></path>
        <polygon id="矩形备份-774" :fill="getComponentsColor(colorStatus)"
            points="1.24309392 20.0552486 28.3425414 20.0552486 28.3425414 34.8471017 1.24309392 34.8471017"></polygon>
        <polygon id="矩形备份-774" :fill="getComponentsColor(colorStatus)"
            points="2.00383375 20.1381215 27.9281768 20.1381215 27.9281768 34.6417112 2.00383375 34.6417112"></polygon>
        <rect id="矩形备份-757" fill-opacity="0" :fill="getComponentsColor(colorStatus)" x="1.53314917" y="9.96123934" width="26.7679558" height="1">
        </rect>
        <rect id="矩形备份-772" :fill="getComponentsColor(colorStatus)" x="1.53314917" y="39.0377132" width="26.7679558" height="1"></rect>
        <polygon id="矩形备份-758" :fill="getComponentsColor(colorStatus)"
            points="0 15.1645041 29.8342541 15.1737106 29.8342541 15.7678697 0 15.7678697"></polygon>
        <polygon id="矩形备份-773" :fill="getComponentsColor(colorStatus)"
            points="1.49171271 38.3734222 28.5911602 38.3734222 28.5911602 44.1962536 1.49171271 44.1962536"></polygon>
        <rect id="矩形备份-775" fill-opacity="0.745084749" fill="#3C7F70" x="1.16022099" y="9.87836641" width="27.2651934"
            height="5.8839779"></rect>
        <polygon id="矩形备份-775" :fill="getComponentsColor(colorStatus)"
            points="1.24309392 10.6242228 28.6889166 10.6242228 28.6889166 15.0993609 1.24309392 15.0993609"></polygon>
        <path
            d="M0.549082466,12.7368091 L12.1962215,12.7368091 L12.1962215,13.2368091 L0.549082466,13.2368091 L0.549082466,12.7368091 Z M17.5000889,12.7368091 L29.2851717,12.7368091 L29.2851717,13.2368091 L17.5000889,13.2368091 L17.5000889,12.7368091 Z M13.4393155,12.7368091 L16.6713597,12.7368091 L16.6713597,13.2368091 L13.4393155,13.2368091 L13.4393155,12.7368091 Z"
            id="形状" fill="#3C7F70"></path>
        <polygon id="矩形备份-768" fill="#3C7F70"
            points="0.331491713 41.0348379 29.5027624 41.0348379 29.5027624 41.5348379 0.331491713 41.5348379">
        </polygon>
    </g>
</template>
<script>
import { getScale } from '../fabLayoutUtils'
import { getComponentsColor } from '../../../utils/commpentColor.js'
export default {

    props: ['height', 'color', 'width', 'scale', "mesData"],
    data() {
        return {
            defautWidthPx: 32, // 默认92像素
            defautHeightPx: 30,// 默认60
            scaleFactorX: this.getScaleFactor(this.width, this.defautWidthPx),
            scaleFactorY: this.getScaleFactor(this.height, this.defautHeightPx),
            colorStatus: '',
            getComponentsColor
        }
    },
    watch: {
        height(newVal, oldVal) {
            this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
        },
        width(newVal, oldVal) {
            this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
        },
        mesData(newVal, oldVal) {
            //   console.log(newVal, oldVal,'GaoYaFu');
            this.colorStatus = newVal.MACHINESTATENAME || ''

        }
    },
    methods: {
        getScaleFactor(current, defaultValue) {
            return getScale(current, defaultValue);
        }
    },
    computed: {
    },
    created() {
    },
    mounted() {
        this.scaleFactorX = this.getScaleFactor(this.width, this.defautWidthPx);
        this.scaleFactorY = this.getScaleFactor(this.height, this.defautHeightPx);
    }
}
</script>
<style lang="less" scoped></style>