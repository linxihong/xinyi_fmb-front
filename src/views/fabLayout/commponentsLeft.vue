<template>
  <div>
    <el-scrollbar>
      <ul class="svg-nav-list" v-if="!show">
        <li v-for="machine in machines" :key="machine.id" draggable="true" onselectstart="return false;" @mousedown="throttledMove(
          $event,
          machine.id,
          machine.name,
          machine.color,
          machine.height,
          machine.fontSize,
          machine.text,
          machine.borderWidth,
          machine.width,
          machine.scale
        )">
          <div class="title">{{ $t(machine.labelKey) }}</div>
          <img :title="$t(machine.labelKey)" :style="getStyleBox(machine)" :src="machine.imagePath" />
        </li>
        <!-- <li
          draggable="true"
          onselectstart="return false;"
          @mousedown="
            throttledMove(
              $event,
              'tableSvg',
              '表格',
              '#e0e0e0',
              65, // height
              0, // font size
              '', // text
              0, // border width
              65, // width
              0.1 // scale
            )
          "
        >
          <div class="title">表格</div>
          <img title="表格" src="@/assets/fabLayout/tableSvg.png" />
        </li> -->
      </ul>
    </el-scrollbar>
  </div>
</template>
<script>
import global from "@/store/global.js"; //全局变量
import _ from "lodash"; // 确保你已经安装了lodash
import useStore from "@/store";
// import bus from "@/utils/mitt";
export default {
  data() {
    return {
      machines: [
        {
          id: 'ShangPianTai',
          name: '切割上片台',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 35 : 104,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 35 : 111,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/ShangPianTai2.png", import.meta.url).href,
          labelKey: 'label.CuttingTable'
        },
        {
          id: 'XiaPianTai',
          name: '钢化下片台',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light'  ? 19 : 73,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light'  ? 12 :66,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/XiaPianTai.png", import.meta.url).href,
          labelKey: 'label.ToughenedBottomPlate'
        },
        {
          id: 'XiaPianJi',
          name: '下片机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light'  ?  18 :73,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light'  ? 21 : 86,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/XiaPianJi.png", import.meta.url).href,
          labelKey: 'label.ChipCuttingMachine'
        },
        {
          id: 'LiPianShangPianTai',
          name: '理片上片台',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 21: 88,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light'  ? 31 : 166,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/LiPianShangPianTai.png", import.meta.url).href,
          labelKey: 'label.ArrangeTheChipsOnTheTable'
        },
        {
          id: 'DaBiaoJi',
          name: '打标机',
          color: '#e0e0e0',
          height:useStore().app.colorStyle === 'light' ? 70 : 315,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 100 : 468,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/DaBiaoJi2.png", import.meta.url).href,
          labelKey: 'label.MarkingMachine'
        },
        {
          id: 'BaiPianTai',
          name: '掰片台',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 60 : 218,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 96 : 362,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/BaiPianTai2.png", import.meta.url).href,
          labelKey: 'label.FilmBreakingTable'
        },
        {
          id: 'QieGeJi',
          name: '切割机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 70 : 430,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 97 : 614,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/QieGeJi2.png", import.meta.url).href,
          labelKey: 'label.CuttingMachine'
        },
        {
          id: 'MoBianJi',
          name: '磨边机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 90 : 462,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 66 : 337,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/MoBianJi2.png", import.meta.url).href,
          labelKey: 'label.EdgingMachine'
        },
        {
          id: 'QingXiJi',
          name: '清洗机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ?102 :  430,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 144 :614,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/QingXiJi2.png", import.meta.url).href,
          labelKey: 'label.CleaningMachine'
        },
        {
          id: 'LiPianJi',
          name: '理片机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ?  51 : 182,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 119 : 462,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/LiPianJi2.png", import.meta.url).href,
          labelKey: 'label.SchleppingMachine'
        },
        {
          id: 'GangHuaLu',
          name: '钢化炉',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ? 103 :537,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:useStore().app.colorStyle === 'light' ? 477 : 2718,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/GangHuaLu2.png", import.meta.url).href,
          labelKey: 'label.TemperingFurnace'
        },
        {
          id: 'LiPianCang',
          name: '理片仓',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 248 : 1671,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 111 : 704,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/LiPianCang2.png", import.meta.url).href,
          labelKey: 'label.PieceSortingBin'
        },
        {
          id: 'LiTiCang',
          name: '立体仓',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 248 : 1671,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 111 : 704,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/LiPianCang2.png", import.meta.url).href,
          labelKey: 'label.VerticalBin'
        },
        {
          id: 'PingYaJi',
          name: '平压机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 24 : 104,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 18 : 65,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/PingYaJi.png", import.meta.url).href,
          labelKey: 'label.FlatPress'
        },
        {
          id: 'JiaCengHePianJi',
          name: '夹层合片机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 31 : 138,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 31 : 138,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/JiaCengHePianJi.png", import.meta.url).href,
          labelKey: 'label.SandwichClosingMachine'
        },
        {
          id: 'GaoYaFu',
          name: '高压釜',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ?  23 : 119,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 39 : 222,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/GaoYaFu.png", import.meta.url).href,
          labelKey: 'label.autoclave'
        },
        {
          id: 'JunzhiLu',
          name: '均质炉',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 13 : 64,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 13 : 37,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/JunzhiLu.png", import.meta.url).href,
          labelKey: 'label.HomogenizingFurnace'
        },
        {
          id: 'WanGangLu',
          name: '弯钢炉',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ?  36 : 126,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ?  19 : 63,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/WanGangLu.png", import.meta.url).href,
          labelKey: 'label.BendingFurnace'
        },
        {
          id: 'ChuMoJi',
          name: '除膜机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 76 : 258,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 102 : 349,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/ChuMoJi2.png", import.meta.url).href,
          labelKey: 'label.FilmRemovingMachine'
        },
        {
          id: 'HePianJi',
          name: '合片机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ?  77 : 262,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 126 : 434,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/HePianJi2.png", import.meta.url).href,
          labelKey: 'label.flaker'
        },
        {
          id: 'DaJiaoJi',
          name: '打胶机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 63 : 262,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 103 : 434,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/DaJiaoJi2.png", import.meta.url).href,
          labelKey: 'label.GluingMachine'
        },
        {
          id: 'ZheWanJi',
          name: '折弯机',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 59 : 210,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 274 : 1087,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/ZheWanJi2.png", import.meta.url).href,
          labelKey: 'label.BendingMachine'
        },
        {
          id: 'FanZhuanTai',
          name: '反转台',
          color: '#e0e0e0',
          height:useStore().app.colorStyle === 'light' ?  111 : 470,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width: useStore().app.colorStyle === 'light' ? 68 :281,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/FanZhuanTai.png", import.meta.url).href,
          labelKey: 'label.turntable'
        },
        {
          id: 'YuanPianChuangSuoCang',
          name: '原片穿梭仓',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ?  152 : 597,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 224 : 883,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/YuanPianChuangSuoCang.png", import.meta.url).href,
          labelKey: 'label.OriginalFilmShuttleWarehouse'
        },
        {
          id: 'ZiDongXiaPianTai',
          name: '自动下片台',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ? 118 : 563,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 118 : 565,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/ZiDongXiaPianTai.png", import.meta.url).href,
          labelKey: 'label.AutomaticDropTable'
        },
        {
          id: 'RailVertical',
          name: '传动带(上下方向)',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ? 55 :312,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 23 :115,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/RailVertical.png", import.meta.url).href,
          labelKey: 'label.UpAndDownBelt'
        },
        {
          id: 'RailHorizontal',
          name: '传动带(左右方向)',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ? 42 : 203,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 123 : 644,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/RailHorizontal2.png", import.meta.url).href,
          labelKey: 'label.LeftAndRightTransmissionBelt'
        },
        {
          id: 'RailCorner',
          name: '传动带(转角)',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ? 30 : 156,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 30 : 156,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/RailCorner.png", import.meta.url).href,
          labelKey: 'label.CornerDriveBelt'
        },
        {
          id: 'AGVRouter',
          name: 'AGV路线',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ? 41 :306,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 26 : 172,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/AGVRoute2.png", import.meta.url).href,
          labelKey: 'label.AGVRoute'
        },
        {
          id: 'RailAGV',
          name: 'AGV轨道',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ? 60 : 306,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 36 : 172,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/RailAGV2.png", import.meta.url).href,
          labelKey: 'label.AGVorbit'
        },
        {
          id: 'Stocker',
          name: '暂存仓',
          color: '#e0e0e0',
          height: useStore().app.colorStyle === 'light' ? 44 : 326,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 54 : 152,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/Stocker(1).png", import.meta.url).href,
          labelKey: 'label.TemporaryStorageBin'
        },
        {
          id: 'Vehicle',
          name: '小车',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ? 41 : 186,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 31 : 129,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/Vehicle2.png", import.meta.url).href,
          labelKey: 'label.trolley'
        },
        {
          id: 'Port',
          name: 'Port',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ? 14 : 85,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 14 :85,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/Port.png", import.meta.url).href,
          labelKey: 'label.Port'
        },
        {
          id: 'LabelSvg',
          name: 'LabelSvg',
          color: '#FF941C',
          height:  useStore().app.colorStyle === 'light' ? 26 : 80,
          fontSize: 0,
          text: 'Label',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 41 : 203,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/Label.png", import.meta.url).href,
          labelKey: 'label.LabelSvg'
        },
        {
          id: 'ParamBg',
          name: '参数背景',
          color: '#e0e0e0',
          height:useStore().app.colorStyle === 'light' ? 31 : 130,
          fontSize: 0,
          text: 'Label',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ? 157 : 840,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/ParamBg.png", import.meta.url).href,
          labelKey: 'label.ParameterBackground'
        },
        {
          id: 'ParamValue',
          name: '运行参数',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ?  22 : 110,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ?  84 : 483,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/ParamValue.png", import.meta.url).href,
          labelKey: 'label.RunningParameter'
        },
        {
          id: 'IndexParameter',
          name: '指标参数',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ?  22 : 110,
          fontSize: 0,
          text: '',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ?  84 : 492,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/IndexParameter.png", import.meta.url).href,
          labelKey: 'label.IndexParameter'
        },
        {
          id: 'JobOrder',
          name: '任务单',
          color: '#e0e0e0',
          height:  useStore().app.colorStyle === 'light' ?  22 : 269,
          fontSize: 0,
          text: 'JobOrder',
          borderWidth: 0,
          width:  useStore().app.colorStyle === 'light' ?  84 : 203,
          scale: 1,
          imagePath: new URL("@/assets/fabLayout/JobOrder2.png", import.meta.url).href,
          labelKey: 'label.Joborder'
        },
        // {
        //   id: 'tableSvg',
        //   name: 'tableSvg',
        //   color: '#e0e0e0',
        //   height:  useStore().app.colorStyle === 'light' ?  22 : 110,
        //   fontSize: 0,
        //   text: '表格',
        //   borderWidth: 0,
        //   width:  useStore().app.colorStyle === 'light' ?  84 : 483,
        //   scale: 1,
        //   imagePath: new URL("@/assets/fabLayout/tableSvg.png", import.meta.url).href,
        //   labelKey: 'label.argument'
        // },
        // 可以继续添加其他机器  
      ]
    };
  },
  // computed: {
  //   getSwitchColor: {
  //     get() {

  //       return useStore().app.colorStyle;
  //     },
  //   }
  // },
  methods: {
    getStyleBox(data) {
      // 创建一个映射对象，将 id 映射到相应的样式  
      const styleMap = {
        'LiPianCang': { height: '70%', width: '50%' },
        'LiTiCang': { height: '70%', width: '50%' },
        'RailVertical': { height: '75%', width: '40%' },
        'RailHorizontal': { height: '30%', width: '70%' },
        'ParamBg': { height: '30%', width: '70%' },
        'LabelSvg': { height: '30%', width: '70%' },
        'JobOrder': { height: '50%', width: '50%' },
        'RailAGV': { height: '75%', width: '50%' },
        'GangHuaLu': { height: '25%', width: '95%' },
        'JunzhiLu': { height: '25%', width: '95%' },
        'FanZhuanTai': { height: '25%', width: '90%' },
        'ParamValue': { height: '40%', width: '100%' },
        'IndexParameter':{ height: '40%', width: '100%' },
        'QieGeJi':{ height: '50%', width: '70%' },
        // 'Vehicle': { height: '50%', width: '50%' },
        'QingXiJi': { height: '50%', width: '70%' },
        'DaBiaoJi': { height: '50%', width: '70%' },
        'BaiPianTai': { height: '40%', width: '70%' },
        'PingYaJi': { height: '40%', width: '70%' },
        'MoBianJi': { height: '65%', width: '50%' },
        'XiaPianJi':{ height: '40%', width: '70%' },
        'WanGangLu':{ height: '40%', width: '70%' },
        'Port': { height: '30%', width: '30%' },
        'LiPianJi': { height: '35%', width: '70%' },
        'HePianJi': { height: '35%', width: '70%' },
        'ChuMoJi': { height: '35%', width: '70%' },
        'DaJiaoJi': { height: '35%', width: '80%' },
        'ZheWanJi': { height: '30%', width: '90%' },
        'XiaPianTai': { height: '40%', width: '90%' },
        'ZiDongXiaPianTai': { height: '40%', width: '90%' },
        'YuanPianChuangSuoCang': { height: '40%', width: '100%' },
        'LiPianShangPianTai': { height: '60%', width: '70%' },
        'AGVRouter': { height: '10%', width: '90%' },
      };

      // 如果存在对应的样式，则返回它；否则返回一个默认样式（如果需要的话）  
      return styleMap[data.id] || { height: '50%', width: '50%' }; // 默认样式可以根据需要调整  
    },
    move(e, type, title, color, height, fontSize, text, bdwidth, width, scale) {
      let event = e.target; //获取wqh盒子
      //获取鼠标位置
      let pageX = e.pageX;
      let pageY = e.pageY;
      //获取鼠标按下时鼠标在盒子中的位置
      var boxX = pageX - event.offsetLeft;
      var boxY = pageY - event.offsetTop;

      document.onmousemove = (e) => {
        //获取鼠标拖拽式在页面上的位置
        let pageXs = e.pageX;
        let pageYs = e.pageY;
        event.style.left = pageXs - boxX + "px";
        event.style.top = pageYs - boxY + "px";
      };
      document.onmousedown = (e) => {
        global.CurrentlySelectedToolBarType = type;
        global.CurrentlySelectedToolBarTypeName = title;
        global.CurrentlySelectedToolBarTitle = title;
        global.CurrentlySelectedToolBarColor = color;
        global.CurrentlySelectedToolBarHeight = height;
        global.CurrentlySelectedToolBarFontSize = fontSize;
        global.CurrentlySelectedToolBarText = text;
        global.CurrentlySelectedToolBarBDWidth = bdwidth;
        global.CurrentlySelectedToolBarWidth = width;
        global.CurrentlySelectedToolBarScale = scale;
        global.CurrentlySelectedToolBarStateID = "";
        document.onmousemove = null; //删除拖拽事件
        // bus.off('kanno');
        // bus.emit("kanno", true);
      };
    },
  },
  created() {
    this.throttledMove = _.throttle(this.move, 500, { leading: true, trailing: false });
  },
  mounted() { },
};
</script>
<style lang="scss" scoped>
.svg-nav-list {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  margin: 0;
  padding: 0;
  height: 830px;
  -moz-user-select: none;
  /*火狐*/
  /*选中文字时避免出现蓝色背景*/
  -webkit-user-select: none;
  /*webkit浏览器*/
  /*选中文字时避免出现蓝色背景*/
  -ms-user-select: none;
  /*IE10*/
  /*选中文字时避免出现蓝色背景*/
  user-select: none;
  /*选中文字时避免出现蓝色背景*/
  border: var(--left-aside-border);

  li {
    position: relative;
    width: calc(26.5%);
    height: 84px;
    margin: var(--svg-nav-list);
    padding: 0;
    box-shadow: 1px 1px 5px #ddd;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:hover {
      box-shadow: 1px 1px 5px #0090ff;
    }

    img {
      display: block;
      width: 60%;
    }

    .title {
      display: block;
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: var(--crtead-components-color) !important;
      color: var(--left-components-text);
      height: 20px;
      line-height: 20px;
      font-size: 12px;
      text-align: center;
    }
  }

  // &.two-item {
  //   li {
  //     width: calc(50% - 30px);
  //     height: 100px;
  //     margin-bottom: 25px;
  //     border-radius: 10px;

  //     img {
  //       width: auto;
  //       height: 100%;
  //     }
  //   }
  // }
}

.scrollbar-demo-item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  margin: 10px;
  text-align: center;
  border-radius: 4px;
  background: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
}
</style>