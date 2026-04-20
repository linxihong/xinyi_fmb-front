<!-- 编辑器页面 -->
<template>
  <div>
    <div id="components-fab-layout">
      <el-container>
        <el-header :style="{ height: '0px', padding: 0 }" />
        <!-- 全屏 -->
        <!-- <span v-if="shrink" @click="fullScreen" class="icon-shrink svgfont">&#xe648;</span>
        <span v-if="!shrink" @click="exitFullscreen" class="icon-shrink svgfont">&#xe62b;</span> -->
        <!-- { width: barShow ? '263px' : '5%' } -->
        <el-container class="pageMain" :style="{ height: height + 'px' }" @contextmenu.prevent="disableContextMenu">
          <div :class="!barShow ? 'pageMain_btn pageMain_btns' : 'pageMain_btn'" :style="getWidthFun()">
            <div v-if="barShow" class="JmList_cls_top" @click="BarShowHide">
              <div class="left_text" :style="isEdit ? 'top:87px' : 'top:77px'"></div>
              <div class="JmList_cls_top_left">&nbsp;&nbsp;&nbsp;{{ $t('label.ModelingComponent') }}</div>
              <div class="JmList_cls_top_right">
                <el-tooltip class="box-item" effect="dark" :content="$t('label.PackUp')" placement="bottom">
                  <el-icon style="margin-top: 5px">
                    <ArrowLeft />
                  </el-icon>
                </el-tooltip>
              </div>
            </div>

            <div v-if="!barShow" class="JmList_cls_bottom" @click="BarShowHide">
              <div class="left_texts" :style="isEdit ? 'top:89px' : 'top:80px'"></div>
              <div class="JmList_cls_bottom_left">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{ $t('label.ModelingComponent') }}
              </div>
              <el-tooltip class="box-item" effect="dark" :content="$t('label.unfold')" placement="bottom">
                <el-icon style="margin: 13px 0 0 2px">
                  <ArrowRight />
                </el-icon>
              </el-tooltip>
            </div>
          </div>
          <el-aside class="leftNav" v-if="barShow">
            <componentsLeft></componentsLeft>
          </el-aside>
          <!-- <el-button type="primary" class="exportPNG commonButton" @click="exportPNG">导出PNG</el-button> -->
          <el-main class="centerContain" :class="{ fixed: !shrink }">
            <!-- <el-input v-model="layoutName" :placeholder="$t('label.PleaseEnteraModelingName')" class="layoutName"
              :disabled="isEdit" /> -->
            <div class="canvasSwtich commonButton"><span>&nbsp;{{ $t('label.gridlines') }}&nbsp;</span><el-switch
                v-model="gridLineShow" class="ml-2"
                :class="getSwitchColor === 'light' ? 'swicth_color_btn_light' : 'swicth_color_btn_dark'" /></div>
            <el-tooltip class="box-item" effect="dark" :content="$t('label.Reset')" placement="bottom">
              <el-button circle icon="Refresh" class="canvasReplace commonButton" @click="CanvasRefresh"></el-button>
            </el-tooltip>
            <el-tooltip class="box-item" effect="dark" :content="$t('label.minification')" placement="bottom">
              <el-button circle icon="Remove" class="canvasMinus commonButton" @click="CanvasSmall"></el-button>
            </el-tooltip>
            <el-tooltip class="box-item" effect="dark" :content="$t('label.BlowUp')" placement="bottom">
              <el-button circle icon="CirclePlus" class="canvasPlus commonButton" @click="CanvasBig"></el-button>
            </el-tooltip>
            <el-tooltip class="box-item" effect="dark" :content="isEdit ? $t('label.SaveChanges') : $t('label.Save')"
              placement="bottom">
              <el-button circle icon="Suitcase" class="IconCertificate_cls commonButton" @click="onSave"></el-button>
              <!-- <div class="IconCertificate_cls commonButton" @click="onSave"> -->
              <!-- <svg width="30" height="30" viewBox="0 0 30 30" fill="#00cfbe" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M27.3691 30.0989H3.73246C3.00822 30.0982 2.31367 29.8104 1.80143 29.2984C1.2892 28.7864 1.00097 28.0919 1 27.3676V3.73097C1.00097 3.00673 1.2892 2.31254 1.80143 1.80054C2.31367 1.28854 3.00822 1.00065 3.73246 1H20.8051L30.1001 10.295V27.3715C30.0981 28.0949 29.8099 28.7878 29.2981 29.299C28.7862 29.8101 28.0925 30.0979 27.3691 30.0989V30.0989ZM3.73246 3.73097V27.3676H27.3655V11.4201L19.6761 3.73097H19.5892V11.5414C19.5879 12.6278 19.1557 13.6693 18.3873 14.4375C17.619 15.2056 16.5774 15.6378 15.4909 15.6387H9.98718C8.90071 15.6378 7.85885 15.2056 7.09049 14.4375C6.32212 13.6693 5.88993 12.6278 5.88863 11.5414V3.73097H3.73246ZM8.62468 3.73097V11.5426C8.625 11.9048 8.76896 12.2521 9.0251 12.5082C9.28123 12.7644 9.62853 12.9083 9.99076 12.9087H15.4945C15.8566 12.908 16.2038 12.764 16.4599 12.5079C16.7159 12.2519 16.8599 11.9047 16.8606 11.5426V3.73097H8.62468Z"
                    fill="#00cfbe"></path>
                  <path
                    d="M13.934 10.1715C14.1135 10.1716 14.2912 10.1364 14.457 10.0678C14.6228 9.99921 14.7735 9.89859 14.9004 9.7717C15.0273 9.64481 15.1279 9.49414 15.1965 9.32832C15.2651 9.16249 15.3003 8.98477 15.3002 8.80532V7.17377C15.3002 6.81144 15.1562 6.46396 14.9 6.20775C14.6438 5.95155 14.2963 5.80762 13.934 5.80762C13.5717 5.80762 13.2242 5.95155 12.968 6.20775C12.7118 6.46396 12.5679 6.81144 12.5679 7.17377V8.80532C12.5677 8.98477 12.6029 9.16249 12.6715 9.32832C12.7401 9.49414 12.8408 9.64481 12.9676 9.7717C13.0945 9.89859 13.2452 9.99921 13.411 10.0678C13.5769 10.1364 13.7546 10.1716 13.934 10.1715V10.1715Z"
                    fill="#00cfbe"></path>
                </svg> -->
              <!-- </div> -->
            </el-tooltip>
             <el-tooltip class="box-item" effect="dark" content="自定义模型图" placement="bottom">
              <el-button circle icon="Promotion" class="Iconpublish_cls commonButton" @click="Promotion"></el-button>
            </el-tooltip> 
            <el-tooltip class="box-item" effect="dark" :content="$t('label.quit')" placement="bottom">
              <el-button circle icon="TopRight" class="IconTopRight_cls commonButton" @click="quit"></el-button>
            </el-tooltip>
            <div id="canvas" class="canvas-content" @mousemove="mouseMove" @mousedown="mousedownCanvas"
              @mouseup="mouseupCanvas" @dblclick="dblClick" @mousewheel="mouseWheel" style="margin-top: 45px">
              <!--拖动辅助线-->
              <div id="guide-x"></div>
              <div id="guide-y"></div>
              <!-- 按钮 -->
              <!-- <el-button type="primary" class="exportPNG commonButton " @click="exportPNG">导出PNG</el-button> -->
              <!-- <el-button type="primary" class="exportSVG commonButton " @click="exportSVG">导出SVG</el-button> -->

              <!-- <el-select class="factoryName" v-model="factoryName" placeholder="选择工厂" size="large" :disabled="isEdit">
                <el-option v-for="item in factoryNameList" :key="item.value" :label="item.label" :value="item.value" />
              </el-select> -->

              <!-- <el-button v-if="isEdit" type="primary" class="saveButton commonButton" @click="onSave">保存修改</el-button> -->
              <!-- <el-button v-if="isEdit" type="primary" class="saveButton commonButton" @click="onSave">保存修改</el-button> -->

              <!-- <el-button type="primary" class="preview commonButton " @click="exportSVG">预览</el-button> -->

              <div :class="{ bdgrid: gridLineShow }" :style="getWidtHeight()" class="scrollable-content">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
                  :width="canvasWidthValue" :viewBox="svgViewBox"
                  :height="getSwitchColor === 'light' ? canvasHeightValue  : height " class="mainCanvas" :style="getBodyHeith()">
                  <filter id="solid" x="0" y="0" width="1" height="1">
                    <feFlood flood-color="rgb(255,255,255)" />
                    <feComposite in="SourceGraphic" />
                  </filter>
                  <rect :width="mouseDownSelectRectEvent.width" :height="mouseDownSelectRectEvent.height"
                    :x="mouseDownSelectRectEvent.x" :y="mouseDownSelectRectEvent.y" stroke="#fff" stroke-width="21"
                    :visibility="Object.keys(this.mouseDownSelectRectEvent).length > 0" />
                  <g v-for="(item, index) in svgLists" :id="item.id" :key="item.id" :style="{ cursor: 'pointer' }"
                    :transform="'translate(' + item.svgPositionX + ',' + item.svgPositionY + ')' + 'rotate(' + item.angle + ')'"
                    @mousedown="mousedownSvg(item.id, index, $event, item)"
                    @contextmenu.prevent="showDropdown(item, $event)">
                    <title>{{ item.title }}</title>
                    <svg-components :height="item.height" :color="item.svgColor" :stateid="item.svgStateID"
                      :width="item.width" :type="item.type" :scale="item.scale" :bdwidth="item.bdwidth"
                      :tableData="item.tableData" :fontSize="item.fontSize" :svgText="item.svgText" :id="item.id" :lineName="item.lineName"
                      :paramaliasname="item.paramaliasname" />
                  </g>
                </svg>
              </div>
            </div>
          </el-main>
          <el-aside class="rightNav">
            <property-tool-bar :svg-info="selectSvgInfo" @onDeviceBindEmit="onDeviceBindChange" :svgLists="svgLists" />
          </el-aside>
        </el-container>
      </el-container>
    </div>
    <el-dialog v-model="dialogVisible_checkbox" :title="$t('label.Tips')" width="500"
      :before-close="dialogVisible_checkboxHandleClose">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top" label-width="auto">
        <!-- <div style="display: flex; justify-content: flex-start; flex-wrap: wrap"> -->
        <el-form-item :label="$t('label.layoutName')" prop="layoutName">
          <el-input v-model="formData.layoutName" :placeholder="$t('label.input') + $t('label.layoutName')"
            class="select_cls_dialog" />
        </el-form-item>
        <!-- </div> -->
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible_checkboxHandleClose">{{ $t('label.Cancel') }}</el-button>
          <el-button type="primary" @click="submitLayoutName">
            {{ $t('label.save') }}
          </el-button>
        </div>
      </template>
    </el-dialog>
    <!-- <el-checkbox v-model="checked1" label="Option1" size="large" border /> -->
    <!-- 可配置表格 弹框 -->
    <!-- <tableContainer></tableContainer> -->
    <!-- 选择数据源 弹框 -->
    <el-dialog v-model="dialogVisibleDataSource" :title="$t('label.Select') + $t('label.dataSource')" width="95%"
      :before-close="handleClose" class="home-confirm-dialog">
      <div class="tip_cls">
        <div class="tip_cls_left" :style="selectSvgInfo.type === 'ParamValue' ? 'width:50%' : 'width:100%'">
          <div class="tip_top_left_boder"></div>
          <div class="tip_bottom_left_boder"></div>
          <div class="tip_top_right_boder"></div>
          <div class="tip_bottom_right_boder"></div>
          <div class="tip_bottom2_left_boder"></div>
          <div class="tip_bottom_Stand_boder"></div>
          <div class="tip_bottom2_right_boder"></div>
          <div class="tip_bottom_Standright_boder"></div>
          <dialogLeftSelect :selectSvgInfo="selectSvgInfo" :dialogVisibleDataSource="dialogVisibleDataSource"
            @handleClose="handleClose">
          </dialogLeftSelect>
        </div>
        <div class="tip_cls_right" v-if="selectSvgInfo.type === 'ParamValue'">
          <div class="tip_top_left_boder"></div>
          <div class="tip_bottom_left_boder"></div>
          <div class="tip_top_right_boder"></div>
          <div class="tip_bottom_right_boder"></div>
          <div class="tip_bottom2_left_boder"></div>
          <div class="tip_bottom_Stand_boder"></div>
          <div class="tip_bottom2_right_boder"></div>
          <div class="tip_bottom_Standright_boder"></div>
          <dialogRightSelect :selectSvgInfo="selectSvgInfo" :dialogVisibleDataSource="dialogVisibleDataSource">
          </dialogRightSelect>
        </div>
      </div>
    </el-dialog>
    <input type="file" id="imageUpload" accept="image/*" style="display: none;" @change="handleImageUpload" />
  </div>
</template>
<script>
import { nextTick } from 'vue';
import { createFabLayout, getFabLayoutList, editFabLayout, deleteCode } from "@/api/fabLayout.js";
import componentsLeft from "./commponentsLeft.vue";
import PropertyToolBar from "./PropertyToolBar.vue";
import dialogLeftSelect from "./dialogLeftSelect.vue";
import dialogRightSelect from "./dialogRightSelect.vue";
// import tableContainer from "./tableContainer.vue";
import SvgComponents from "./SvgComponents.vue";
import global from "@/store/global.js"; // 全局变量
import { isEmpty, isNotEmpty } from "@/utils/common";
import { ElMessage, ElMessageBox } from "element-plus";
import router from "@/router";
import useStore from "@/store";
import bus from "@/utils/mitt";
export default {
  name: "createFabLayout",
  // components: { componentsLeft, PropertyToolBar, SvgComponents },
  components: { componentsLeft, PropertyToolBar, SvgComponents, dialogLeftSelect, dialogRightSelect },
  data() {
    return {
      rules: {
        layoutName: [{ required: true, message: this.$t('label.input') + this.$t('label.layoutName'), trigger: "blur" }],
      },
      dialogVisibleDataSource: false,
      dialogVisible: false,
      svgViewBox: this.getBoxViewportSize(), //视口位置
      canvasWidthDefault: this.getCanvasWidthDefault(), //宽元素
      canvasHigthDefault: this.getCanvasHigthDefault(), //高元素
      canvasWidthValue: 3260, //画板宽度
      canvasHeightValue: this.getcanvasHeightValue(), //画板高度
      canvasZoomValue: 2,
      isEdit: false, // 是否是编辑状态
      boardId: null, // 布局建模id 编辑时用
      layoutName: null, // 布局建模名字
      factoryName: "JJJ", // 工厂名
      factoryNameList: [],
      shrink: true, // 全屏状态
      svgLists: [],
      selectedSvgList: [], // 用户可以多选 用鼠标选中一块区域，区域里面的都会被包含进来
      // 鼠标按下位置，为了避免偶尔点击鼠标一次也会引起坐标变动的逻辑
      mouseDownEvent: null,
      // 用鼠标选中一块区域
      mouseDownSelectRectEvent: {},
      mouseDownSelectRectEventDown: false,
      layoutorder: '',
      backgroundImageUrl: '',
      // 辅助线元素
      guideX: "",
      guideY: "",
      CurrentlySelectedToolBarType: "", // 选中的工具栏svg类型
      CurrentlySelectedToolBarTypeName: "", // 选中的工具栏svg类型名称
      CurrentlySelectedToolBarTitle: "", // 选中的工具栏svg标题
      CurrentlySelectedToolBarColor: "", // 选中的工具栏svg颜色
      CurrentlySelectedToolBarHeight: "", // 选中的工具栏svg高度
      CurrentlySelectedToolBarWidth: "", // 选中的工具栏svg宽度
      CurrentlySelectedToolBarScale: "", // 选中的工具栏svg缩放比
      CurrentlySelectedToolBarFontSize: "", // 选中的工具栏svg字体大小
      CurrentlySelectedToolBarText: "", // 选中的工具栏svg文字
      CurrentlySelectedToolBarBDWidth: "", // 选中的工具栏svg边框粗细度
      CurrentlySelectedToolBarStateID: "", // 选中的工具栏svg数据ID
      CurrentlySelectedToolBarAngle: "", // 选中的工具栏svg角度
      moveSvgID: "", // 要移动的svg
      moveSvgIndex: 0,
      selectSvgInfo: "",
      userInfo: "",
      height: this.getHeight()  + "px",
      templateSelcet: {},
      gridLineShow: false,
      barShow: true,
      inputDialogList: [],
      historyStack: [],
      dialogVisible_checkbox: false,
      // checked1: false,
      checkAll: false,
      isIndeterminate: false,
      checkedCities: [],
      statusList: false,
      stateStatus: '',
      ctrlKeyPressed: false,
      formData: {
        layoutName: "",
      },
      selectedIcons: [],
      isSelecting: false,
      offset: { x: 0, y: 0 },
      start_x: '',
      start_y: '',
      end_x: '',
      end_y: "",
      selectIdList: [],
      isDragging: false,
      offsetCalculated: false,
      originalPositions: {}, // 用于存储原始位置
    };
  },
  computed: {
    languageSvgRegion: {
      get() {
        return useStore().app.language || 'zh-cn';
      },
    },
    getSwitchColor: {
      get() {
        return useStore().app.colorStyle;
      },
    }
  },
  mounted() {
    if (isNotEmpty(this.$route.params.id)) {
      this.isEdit = true;
      this.boardId = this.$route.params.id;
      this.layoutName = localStorage.getItem("layoutName");
      this.getLayoutDetail(this.layoutName);
    }
    const _this = this;
    window.onresize = function () {
      _this.height = _this.getHeight();
    };

    const canvasdiv = document.querySelector("#canvas");
    _this.guideX = document.querySelector("#guide-x"); // 辅助线x轴
    _this.guideY = document.querySelector("#guide-y"); // 辅助线y轴
    canvasdiv.addEventListener(
      "dragover",
      function (e) {
        e.preventDefault();
        _this.CurrentlySelectedToolBarType = global.CurrentlySelectedToolBarType;
        _this.CurrentlySelectedToolBarTitle = global.CurrentlySelectedToolBarTitle;
        _this.CurrentlySelectedToolBarTypeName = global.CurrentlySelectedToolBarTypeName;
        _this.CurrentlySelectedToolBarColor = global.CurrentlySelectedToolBarColor;
        _this.CurrentlySelectedToolBarStateID = global.CurrentlySelectedToolBarStateID;
        _this.CurrentlySelectedToolBarHeight = global.CurrentlySelectedToolBarHeight;
        _this.CurrentlySelectedToolBarFontSize = global.CurrentlySelectedToolBarFontSize;
        _this.CurrentlySelectedToolBarText = global.CurrentlySelectedToolBarText;
        _this.CurrentlySelectedToolBarWidth = global.CurrentlySelectedToolBarWidth;
        _this.CurrentlySelectedToolBarBDWidth = global.CurrentlySelectedToolBarBDWidth;
        _this.CurrentlySelectedToolBarScale = global.CurrentlySelectedToolBarScale;
        _this.CurrentlySelectedToolBarAngle = global.CurrentlySelectedToolBarAngle;
        // _this.templateSelcet = global.CurrentlySelectedToolBarAngles
      },
      false
    );
    canvasdiv.addEventListener(
      "drop",
      function (e) {
        // 矩形选择的变量清除
        _this.mouseDownSelectRectEvent = {};
        _this.mouseDownSelectRectEventDown = false;
        _this.selectedSvgList = [];

        e.preventDefault();
        if (_this.CurrentlySelectedToolBarType == "") {
          return;
        }
        let svgPositionXNum = useStore().app.colorStyle === 'light' ? 16300 : 65000;
        let svgPositionYNum = useStore().app.colorStyle === 'light' ? 9750 : 14000;
        // 根据类型和鼠标位置创建组件
        const svgItem = {
          id: _this.$UCore.GenUUid(),
          sort: 0,
          title: _this.CurrentlySelectedToolBarTitle,
          type: _this.CurrentlySelectedToolBarType,
          typeName: _this.CurrentlySelectedToolBarTypeName,
          svgColor: _this.CurrentlySelectedToolBarColor,
          svgStateID: _this.CurrentlySelectedToolBarStateID,
          svgPositionX: e.offsetX * (svgPositionXNum / _this.canvasWidthValue),
          svgPositionY: e.offsetY * (svgPositionYNum / _this.canvasHeightValue),
          height: _this.CurrentlySelectedToolBarHeight,
          scale: _this.CurrentlySelectedToolBarScale,
          width: _this.CurrentlySelectedToolBarWidth,
          bdwidth: _this.CurrentlySelectedToolBarBDWidth,
          fontSize: _this.CurrentlySelectedToolBarFontSize,
          svgText: _this.CurrentlySelectedToolBarText,
          angle: _this.CurrentlySelectedToolBarAngle,
          // parameterLabel: _this.templateSelcet.selectedText,
        };
        _this.svgLists.push(svgItem);
        // _this.mouseDownEvent = e
         console.log(svgItem, "0999");
        // if (svgItem.type === "ParamValue") {

        //   _this.dialogVisible = true;
        // }
        setTimeout(function () {
          // 获取所有g标签 将当前标签追加选中样式
          const gAnyList = document.querySelectorAll("g");
          gAnyList.forEach((g) => {
            g.classList.remove("topo-layer-view-selected");
          });
          document.getElementById(svgItem.id).classList.add("topo-layer-view-selected");

          _this.selectSvgInfo = svgItem;
        }, 100);
      },
      false
    );
    canvasdiv.addEventListener(
      "contextmenu",
      function (e) {
        e.preventDefault();
      },
      false
    );
    // this.setCanvas();
    this.getFactoryList();
    // window.addEventListener('beforeunload', this.handleBeforeUnload);
  },
  created() {
    const _this = this;
    _this.historyStack = []
    // bus 事件
    bus.off('status')
    bus.on("status", (val) => {
      _this.dialogVisibleDataSource = val;
    });
    // bus.emit("arr_status", true)
    //   bus.on("val", (res) => {
    //  let obj = {
    //     id:res.id,
    //     list:res.data
    //    }
    //    this.inputDialogList.push(obj)
    //   });
    // 当前页面监视键盘输入
    document.onkeydown = function (e) {
      if (e.target.closest('input')) {
        return
      }
      // 获取当前选中组件
      const selectSvgInfo = _this.selectSvgInfo;
      if (selectSvgInfo == undefined || selectSvgInfo == null || selectSvgInfo == "") {
        return;
      }
      nextTick(() => {
        let obj = {
          type: 'move',
          id: selectSvgInfo.id,
          oldX: selectSvgInfo.svgPositionX,
          oldY: selectSvgInfo.svgPositionY,
          oldwidth: selectSvgInfo.width,
          oldheight: selectSvgInfo.height,
        }
        _this.historyStack.push(obj)
      });
      // 事件对象兼容
      const event = e || window.event || arguments.callee.caller.arguments[0];
      // 键盘按键判断:左箭头-37;上箭头-38；右箭头-39;下箭头-40
      if (event && event.keyCode == 37) {
        e.preventDefault();
        selectSvgInfo.svgPositionX -= 1;
      } else if (event && event.keyCode == 38) {
        e.preventDefault();
        selectSvgInfo.svgPositionY -= 1;
      } else if (event && event.keyCode == 39) {
        e.preventDefault();
        selectSvgInfo.svgPositionX += 1;
      } else if (event && event.keyCode == 40) {
        e.preventDefault();
        selectSvgInfo.svgPositionY += 1;
      }
      // ctrl  c
      else if (event && event.ctrlKey && event.keyCode == 67) {
        e.preventDefault();
        const copySvgInfoStr = JSON.stringify(selectSvgInfo);
        const copySvgInfo = JSON.parse(copySvgInfoStr);
        copySvgInfo.id = _this.$UCore.GenUUid();
        copySvgInfo.svgPositionX = selectSvgInfo.svgPositionX + 10;
        copySvgInfo.svgPositionY = selectSvgInfo.svgPositionY + 10;
        _this.svgLists.push(copySvgInfo);
        _this.selectSvgInfo = copySvgInfo;
        setTimeout(function () {
          // 获取所有g标签 将当前标签追加选中样式
          const gAnyList = document.querySelectorAll("g");
          gAnyList.forEach((g) => {
            g.classList.remove("topo-layer-view-selected");
          });
          document.getElementById(copySvgInfo.id).classList.add("topo-layer-view-selected");
        }, 100);
      }
      // deleted
      else if (event && event.keyCode == 46) {
        e.preventDefault();
        // 根据当前id找到当前元素的index
        const selectSvgIndex = _this.svgLists.indexOf(_this.svgLists.filter((f) => f.id == selectSvgInfo.id)[0]);
        _this.svgLists.splice(selectSvgIndex, 1);
        const indexInHistoryStack = _this.historyStack.findIndex(entry => entry.id === selectSvgInfo.id[0]);
        if (indexInHistoryStack !== -1) {
          _this.historyStack.splice(indexInHistoryStack, 1);
        }

      } // ctrl+z  
      else if (event && event.ctrlKey && event.keyCode == 90) {
        e.preventDefault();
        // 选择模组的id
        _this.undo(selectSvgInfo.id);
      } else if (event.ctrlKey) {
        // console.log('Ctrl键被按下');
        _this.ctrlKeyPressed = true;
        // // 获取所有g标签 将当前标签追加选中样式
        // const gAnyList = document.querySelectorAll("g");
        // gAnyList.forEach((g) => {
        //   g.classList.remove("topo-layer-view-selected");
        // });
        // document.getElementById(selectSvgInfo.id).classList.add("topo-layer-view-selected");
        // let arr = []
        // arr.push(selectSvgInfo)
        // console.log(arr, 'arrr');

        // this.selectedSvgList = arr;
        // console.log(this.selectedSvgList, '00000000');

        // 在这里执行需要的操作
      }
    };
    // 键盘抬起事件
    document.onkeyup = (e) => {
      // 取消默认事件
      e.preventDefault();
      //事件对象兼容
      let e1 = e || event || window.event || arguments.callee.caller.arguments[0]
      switch (e.keyCode) {
        case 17:
          _this.ctrlKeyPressed = false;  // 如果ctrl抬起下就让他按下的标识符变为false
          break;
      }
    }
  },
  methods: {

    getWidthFun() {
      if (this.getSwitchColor === 'light') {
        return { width: this.barShow ? '250px' : '5%' }
      } else {
        return { width: this.barShow ? '263px' : '5%', top: this.isEdit ? '7%' : '6%' }
      }
      // { width: barShow ? '263px' : '5%' } 
    },
    // handleCheckAllChange(val) {
    //   this.checkedCities = val ? this.cities : []
    //   this.isIndeterminate = false
    // },
    // handleCheckedCitiesChange(value) {
    //   const checkedCount = value.length
    //   this.checkAll = checkedCount === this.cities.length
    //   this.isIndeterminate = checkedCount > 0 && checkedCount < this.cities.length
    // },
    // 定义一个函数来执行撤销操作  
    undo(resId) {
      if (this.historyStack.length === 0) return;
      let foundObject = this.historyStack.find(item => item.id === resId);
      if (foundObject) {
        if (foundObject.type === 'move') {
          // 恢复 SVG 的位置  
          this.selectSvgInfo.svgPositionX = foundObject.oldX;
          this.selectSvgInfo.svgPositionY = foundObject.oldY;
          this.selectSvgInfo.width = foundObject.oldwidth;
          this.selectSvgInfo.height = foundObject.oldheight;
        }
      } else {
        console.log('未找到 ID 为', resId, '的对象');
        ElMessage.warning('已经是最早的记录了')

      }
    },

    disableContextMenu(event) {
      event.preventDefault();
    },
    BarShowHide() {
      this.barShow = !this.barShow;
    },
    //网格线宽高
    getWidtHeight() {

      return { width: '100%', height: this.getHeight() - 70 + "px" };
    },

    getBodyHeith(){
      return {  height: this.getHeight() - 180 + "px" };
    },
    // {'width':canvasWidthValue,'height': canvasHeightValue}
    //左对齐
    // getSizeLeft() {
    //   return {
    //     display: "flex",
    //   };
    // },
    onDeviceBindChange(event) {
      if (isNotEmpty(event.svgStateID)) {
        let dupDeviceId = this.svgLists.filter(function (item) {
          return item.id != event.id && item.svgStateID == event.svgStateID;
        });

        if (dupDeviceId.length > 0) {
          this.selectSvgInfo.svgStateID = "";
          ElMessage.error(this.languageSvgRegion === 'zh-cn' ? "所选设备已被绑定，请选择其它设备" : 'The selected device has been bound. Please select another device');
        }
      }
    },
    getLayoutDetail(layoutName) {
      let p = {
        queryName: "GetLayout",
        versionCode: "V0001",
        bindMap: {
          LAYOUTNAME: layoutName,
        },
      };

      const _this = this;
      getFabLayoutList(p).then((res) => {
        let editLayout = res.data.filter(function (item) {
          return item.ID == _this.boardId;
        });

        if (editLayout.length !== 1) {
          ElMessage.warning(this.languageSvgRegion === 'zh-cn' ? "建模不存在" : 'Modeling does not exist');
          return;
        }
        this.svgLists = JSON.parse(editLayout[0].LAYOUT);
        // console.log(editLayout[0].LAYOUT);
        // console.log(this.svgLists, "this.svgListsthis.svgListsthis.svgLists");
        this.factoryName = editLayout[0].FACTORYNAME;
        this.layoutorder = editLayout[0].LAYOUTORDER;
        this.formData.layoutName = editLayout[0].LAYOUTNAME;
        this.stateStatus = editLayout[0].STATE;
      });
    },
    getFactoryList() {
      let p = {
        queryName: "GetFactoryList",
        versionCode: "V0001",
        bindMap: {
          LAYOUTNAME: "",
        },
      };
      getFabLayoutList(p).then((res) => {
        this.factoryNameList = res.data.map((item) => {
          return { label: item.FACTORYNAME, value: item.FACTORYNAME };
        });
      });
    },
    getHeight() {
      return document.body.clientHeight - 70;
    },
    getBoxViewportSize() {
      return useStore().app.colorStyle === 'light' ? '0 0 16300 9750' : '0 0 65000 14000'
    },
    getCanvasWidthDefault() {
      return useStore().app.colorStyle === 'light' ? 1630 : 2000
    },
    getCanvasHigthDefault() {
  
      return useStore().app.colorStyle === 'light' ? 975 : 975
    },
    getcanvasHeightValue() {
      
      return useStore().app.colorStyle === 'light' ? 1950 : this.getHeight()
    },
    dialogVisible_checkboxHandleClose() {
      this.dialogVisible_checkbox = false
      this.formData = {}
    },
    handleClose() {
      if (!this.statusList) {
        bus.emit('Cancel', false)
        this.dialogVisibleDataSource = false;
      } else {
        let obj = {
          "layoutCode": this.selectSvgInfo.id
          // "parameterId": "101"
        }
        deleteCode(obj).then((res) => {
          if (res.code === '0') {
            bus.emit('Cancel', false)
            this.dialogVisibleDataSource = false;
            // bus.emit("arr_status", true)
          }
        });
      }

      // bus.emit('Cancel', false)
      // this.dialogVisibleDataSource = false;

      // });

    },
    // handleBeforeUnload(event){
    //   localStorage.removeItem("dragStatus");
    // },
    //画布重置事件
    CanvasRefresh() {
      this.canvasZoomValue = 2;
      this.canvasWidthValue = 3260;
      this.canvasHeightValue = this.getHeight();
    },
    //画布缩小事件
    CanvasSmall() {
      if (this.canvasZoomValue > 1) {
        this.canvasZoomValue = this.canvasZoomValue - 1;
        this.canvasWidthValue = this.canvasWidthDefault * this.canvasZoomValue;
        this.canvasHeightValue = this.canvasHigthDefault * this.canvasZoomValue;
      } else if (1 >= this.canvasZoomValue) {
        this.canvasZoomValue = 1;
        this.canvasWidthValue = this.canvasWidthDefault * this.canvasZoomValue;
        this.canvasHeightValue = this.canvasHigthDefault * this.canvasZoomValue;
      }
    },
    // 画布放大事件
    CanvasBig() {
      if (this.canvasZoomValue < 10) {
        this.canvasZoomValue = this.canvasZoomValue + 1;
        this.canvasWidthValue = this.canvasWidthDefault * this.canvasZoomValue;
        this.canvasHeightValue = this.canvasHigthDefault * this.canvasZoomValue;
      }
    },
    // 全屏
    fullScreen() {
      const _this = this;
      this.shrink = !this.shrink;
      const element = document.documentElement;
      if (element.requestFullscreen) {
        element.requestFullscreen();
      } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen();
      } else if (element.mozRequestFullScreen) {
        element.mozRequestFullScreen();
      } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen();
      }
      // 监听全屏后esc事件
      window.onresize = function () {
        if (!checkFull()) {
          _this.shrink = !_this.shrink;
        }
      };
      function checkFull() {
        var isFull = document.fullscreenElement || document.mozFullScreenElement || document.webkitFullscreenElement;
        if (isFull === undefined) isFull = false;
        return isFull;
      }
    },
    // 退出全屏
    exitFullscreen() {
      // this.shrink = !this.shrink
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    },
    hideMenu() {
      let id = "fablayout-svg-com-contextmenu";
      let existContextMenu = document.getElementById(id);
      if (isNotEmpty(existContextMenu)) {
        existContextMenu.parentNode.removeChild(existContextMenu);
      }
    },
    createMenu(options) {
      let id = "fablayout-svg-com-contextmenu";
      const ul = document.createElement("ul");
      ul.id = id;
      ul.classList.add("custom-context-menu");
      const { menus } = options;
      if (menus && menus.length > 0) {
        for (let menu of menus) {
          const li = document.createElement("li");
          li.textContent = menu.name;
          li.onclick = menu.onClick;
          ul.appendChild(li);
        }
      }

      let existContextMenu = document.getElementById(id);
      if (isNotEmpty(existContextMenu)) {
        existContextMenu.parentNode.removeChild(existContextMenu);
      }

      const body = document.querySelector("body");
      body.appendChild(ul);
      return ul;
    },
    // 选中矩形区域，方便多选操作
    selectRectArea(event) {
      // console.log(event, '0000000');

      let svgPositionXNum = useStore().app.colorStyle === 'light' ? 16300 : 65000;
      let svgPositionYNum = useStore().app.colorStyle === 'light' ? 9750 : 14000;
      // console.log(this.mouseDownSelectRectEvent,this.mouseDownSelectRectEventDown,'----------------------');
      if (Object.keys(this.mouseDownSelectRectEvent).length > 0 && this.mouseDownSelectRectEventDown == true) {
        // debugger
        let x = event.offsetX * (svgPositionXNum / this.canvasWidthValue);
        let y = event.offsetY * (svgPositionYNum / this.canvasHeightValue);
        // console.log(x, "x");
        // console.log(y, "y");
        x = x < 1 ? 10 : x;
        y = y < 1 ? 10 : y;

        let width = x - this.mouseDownSelectRectEvent.rawX;
        let height = y - this.mouseDownSelectRectEvent.rawY;
        // console.log(width, "width");
        // console.log(height, "height");

        if (width < 0) {
          this.mouseDownSelectRectEvent.x = x;
        }

        if (height < 0) {
          this.mouseDownSelectRectEvent.y = y;
        }

        this.mouseDownSelectRectEvent.width = Math.abs(width);
        this.mouseDownSelectRectEvent.height = Math.abs(height);
        // console.log(this.mouseDownSelectRectEvent.height, "9777777777777");

        const _this = this;
        const containedItems = this.svgLists.filter(function (item) {
          return item.svgPositionX > _this.mouseDownSelectRectEvent.x && item.svgPositionY > _this.mouseDownSelectRectEvent.y && item.svgPositionX + item.width * (svgPositionXNum / _this.canvasWidthValue) < _this.mouseDownSelectRectEvent.x + _this.mouseDownSelectRectEvent.width && item.svgPositionY + item.height * (svgPositionYNum / _this.canvasHeightValue) < _this.mouseDownSelectRectEvent.y + _this.mouseDownSelectRectEvent.height;
        });

        // 获取所有g标签 将当前标签追加选中样式
        const gAnyList = document.querySelectorAll("g");
        gAnyList.forEach((g) => {
          g.classList.remove("topo-layer-view-selected");
        });
        containedItems.forEach((element) => {
          document.getElementById(element.id).classList.add("topo-layer-view-selected");
        });
        this.selectedSvgList = containedItems;
        // console.log(this.selectedSvgList, '0000');

      }
    },
    // 鼠标移动
    mouseMove(e) {
      if (this.ctrlKeyPressed) {

        // console.log(this.selectedIcons, '0000000');

        // // debugger
        // this.selectedIcons.forEach(icon => {
        //   icon.x = event.clientX - this.offset.x;
        //   icon.y = event.clientY - this.offset.y;
        // });
      } else {
        let svgPositionXNum = useStore().app.colorStyle === 'light' ? 16300 : 65000;
        let svgPositionYNum = useStore().app.colorStyle === 'light' ? 9750 : 14000;
        if (e.offsetX <= 0 || e.offsetY <= 0) {
          return;
        }

        if (e.target.nodeName == "INPUT") {
          return;
        }

        if (this.moveSvgID == "") {
          this.selectRectArea(e);
          return;
        }
        // 坐标并没发生变化
        if (e.offsetX == this.mouseDownEvent.offsetX && e.offsetY == this.mouseDownEvent.offsetY) {
          return;
        }
        // 更新值
        this.mouseDownEvent = e;
       
        // 将要移动的元素坐标设备为鼠标坐标
        let svgPositionX = e.offsetX * (svgPositionXNum / this.canvasWidthValue);
        let svgPositionY = e.offsetY * (svgPositionYNum / this.canvasHeightValue) + e.offsetY * 5 + 4;
        svgPositionX = svgPositionX < 1 ? 40 : svgPositionX;
        svgPositionY = svgPositionY < 1 ? 40 : svgPositionY;
        console.log("svgPositionXNum",svgPositionXNum)
        console.log("svgPositionYNum",svgPositionYNum)
        console.log("this.canvasWidthValue",this.canvasWidthValue)
        console.log("this.canvasHeightValue",this.canvasHeightValue)
        console.log("元素坐标x",svgPositionX)
        console.log("元素坐标Y",svgPositionY)
        console.log("鼠标x", e.offsetX)
        console.log("鼠标y", e.offsetY)
        console.log("document.body.clientHeight",document.body.clientHeight)
        console.log("document.body.clientWidth",document.body.clientWidth)
        /// 设置初始高度为 953
        if(document.body.clientHeight> 953){
          console.log(document.body.clientHeight - 953)
          svgPositionY = svgPositionY - (document.body.clientHeight - 953 + 1300) 
        }
        // 初始宽度 1920   110%
        if(document.body.clientWidth< 1920){
          console.log(document.body.clientWidth - 282)
          svgPositionX = svgPositionX - (document.body.clientWidth - 282) 
        }
        console.log("元素坐标Y2",svgPositionY)
        console.log("元素坐标x2",svgPositionX)
        console.log("-----------------------")
       

        const svgID = this.svgLists[this.moveSvgIndex].id;
        // 排除当前元素剩下的所有svg元素的列表
        const anyPositionList = this.svgLists.filter(function (list) {
          return list.id != svgID;
        });

        const _this = this;
        setTimeout(function () {
          // 少于十个像素自动吸附
          // 从所有的x坐标列表中查与当前坐标少于10个像素的组件是否存在
          const exitsAdsorbX = anyPositionList.filter(function (list) {
            return list.svgPositionX - svgPositionX > -100 && list.svgPositionX - svgPositionX < 100;
          });
          if (exitsAdsorbX.length > 0) {
            svgPositionX = exitsAdsorbX[0].svgPositionX;
          }
          // y轴相同 横向坐标自动吸附
          const exitsAdsorbY = anyPositionList.filter(function (list) {
            return list.svgPositionY - svgPositionY > -100 && list.svgPositionY - svgPositionY < 100;
          });
          if (exitsAdsorbY.length > 0) {
            svgPositionY = exitsAdsorbY[0].svgPositionY;
          }
          _this.svgLists[_this.moveSvgIndex].svgPositionX = svgPositionX;
          _this.svgLists[_this.moveSvgIndex].svgPositionY = svgPositionY;
          // 从所有的x坐标列表中查当前坐标是否存在
          const exitsNowX = anyPositionList.filter(function (list) {
            return list.svgPositionX === svgPositionX;
          });
          if (exitsNowX.length > 0) {
            // _this.guideY.style.setProperty('left', svgPositionX - 1 + 'px')
            _this.guideY.style.setProperty("left", e.clientX + "px");
            _this.guideY.style.display = "block";
          } else {
            _this.guideY.style.display = "none";
          }
          // 从所有的y坐标列表中查当前坐标是否存在
          const exitsNowY = anyPositionList.filter(function (list) {
            return list.svgPositionY === svgPositionY;
          });
          if (exitsNowY.length > 0) {
            // _this.guideX.style.setProperty('top', svgPositionY - 1 + 'px')
            _this.guideX.style.setProperty("top", e.clientY + "px");
            _this.guideX.style.display = "block";
          } else {
            _this.guideX.style.display = "none";
          }
        }, 1);
      }


    },
    // 点击画布
    mousedownCanvas(event) {
      let svgPositionXNum = useStore().app.colorStyle === 'light' ? 16300 : 65000;
      let svgPositionYNum = useStore().app.colorStyle === 'light' ? 9750 : 14000;
      // debugger
      // 鼠标左键
      if (event.button == 0) {
        // 双击会取消选中的元素
        this.dblClick();

        // 选中矩形区域的起点
        let x = event.offsetX * (svgPositionXNum / this.canvasWidthValue);
        let y = event.offsetY * (svgPositionYNum / this.canvasHeightValue);
        x = x < 1 ? 40 : x;
        y = y < 1 ? 40 : y;
        // console.log(x, y, "-----");
        this.mouseDownSelectRectEvent = {};
        this.mouseDownSelectRectEventDown = true;
        this.mouseDownSelectRectEvent.x = x < 1 ? 40 : x;
        this.mouseDownSelectRectEvent.y = y < 1 ? 40 : y;

        // 为什么需要这两个变量
        // 当鼠标从左上角 --> 右下角移动的时候，svg的x y是不需要变化的
        // 反之，则需要改变x y
        this.mouseDownSelectRectEvent.rawX = this.mouseDownSelectRectEvent.x;
        this.mouseDownSelectRectEvent.rawY = this.mouseDownSelectRectEvent.y;
      }
      // 鼠标右键
      if (event.button == 2) {
        //
        event.stopPropagation();
        event.preventDefault();
      }
    },
    // 点击svg
    mousedownSvg(id, index, event, data) {
       console.log("进来了");
      // 检查是否点击了SVG图标（这里简化处理，假设点击了div内的任意位置都开始选择）
      // this.checkedCities.push(id)
      // this.selectedSvgList.push(data)
      this.mouseDownSelectRectEvent = {};
      this.mouseDownSelectRectEventDown = false;
      this.mouseDownEvent = event;
      global.CurrentlySelectedToolBarType = "";
      global.CurrentlySelectedToolBarTitle = "";
      this.CurrentlySelectedToolBarType = "";
      this.CurrentlySelectedToolBarTitle = "";
      // 从数组里面根据index找到当前元素
      this.moveSvgID = id;
      this.moveSvgIndex = index;
      this.selectSvgInfo = this.svgLists[index];
      // 获取所有g标签 将当前标签追加选中样式

      if (this.ctrlKeyPressed) {  // 如果按下的是ctrl
        let str = id // 这行代码没必要，但是案例是根据我项目改的，就懒得删了
        let i = this.checkedCities.indexOf(str)  // 判断选中列表中是否包含这个点击的div
        if (i < 0) {
          this.checkedCities.push(str)   // 不包含就加进去
        } else {
          this.checkedCities.splice(i, 1);  // 包含就删，
        }
        // console.log(this.checkedCities, '00000000000');
        this.selectedIcons.push(data)
        // this.isSelecting = true;
        const gAnyList = document.querySelectorAll("g");
        gAnyList.forEach((g) => {
          g.classList.remove("topo-layer-view-selected");
        });
        this.offset = { x: event.clientX - this.selectedIcons[0].x, y: event.clientY - this.selectedIcons[0].y };
        const uniqueCities = [...new Set(this.checkedCities)];
        uniqueCities.forEach((x) => {
          document.getElementById(x).classList.add("topo-layer-view-selected");
        });

      } else {
        // 单击（非Ctrl+单击）时，清空之前的选择并只选择当前元素
        this.checkedCities = [id];
        this.selectedIcons = [data];
        const gAnyList = document.querySelectorAll("g");
        gAnyList.forEach((g) => {
          g.classList.remove("topo-layer-view-selected");
        });
        document.getElementById(id).classList.add("topo-layer-view-selected");
      }
      // 阻止冒泡传递 这样可以mousedownCanvas中重置变量
      // 如果存在选中的元素，则设置拖拽相关的变量和事件监听器
      if (this.selectedIcons.length > 1) {
        // 初始化拖拽偏移量（这里不直接设置，因为后面会在mousemove事件中计算）
        this.offset = { x: 0, y: 0 };
        this.isDragging = true; // 新增变量来表示是否正在拖拽
        // 保存原始位置
        this.selectedIcons.forEach(icon => {
          this.originalPositions[icon.id] = { x: icon.svgPositionX, y: icon.svgPositionY };
        });
        // 计算偏移量
        const firstSelectedElement = document.getElementById(this.selectedIcons[0].id);
        if (firstSelectedElement) {
          const rect = firstSelectedElement.getBoundingClientRect();
          this.offset = {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
          };
        } else {
          console.error('First selected element not found!');
        }
        // // 添加鼠标移动和松开事件监听器（注意要在组件销毁时移除这些监听器以避免内存泄漏）
        document.addEventListener("mousemove", this.mousemoveSvg);
        document.addEventListener("mouseup", this.mouseupSvg);

        // 阻止默认行为（例如文本选择）可能需要根据实际情况调整
        event.preventDefault();
      }
      event.stopPropagation();
    },
    mousemoveSvg(event) {
      console.log("移动了");
      if (this.isDragging && this.selectedIcons.length > 1 && this.offset) {
        // 创建一个映射以便快速查找 svgLists 中的元素
        const svgMap = {};
        this.svgLists.forEach(element => {
          svgMap[element.id] = element;
        });
        let svgPositionXNum = useStore().app.colorStyle === 'light' ? 16300 : 65000;
        let svgPositionYNum = useStore().app.colorStyle === 'light' ? 9750 : 14000;
        // 更新选中图标的位置
        this.selectedIcons.forEach(icon => {
          const svgElement = svgMap[icon.id];
          if (svgElement) {
            // 使用偏移量计算新位置
            svgElement.svgPositionX = event.offsetX * (svgPositionXNum / this.canvasWidthValue);
            svgElement.svgPositionY = event.offsetY * (svgPositionYNum / this.canvasHeightValue);
          } else {
            console.warn(`No SVG element found for icon with ID: ${icon.id}`);
          }
        });
      }
    },
    mouseupSvg(event) {
      // 鼠标松开时，记录最终位置
      if (this.isDragging && this.selectedIcons.length > 1) {
        const svgMap = {};
        this.svgLists.forEach(element => {
          svgMap[element.id] = element;
        });

        this.selectedIcons.forEach(icon => {
          const svgElement = svgMap[icon.id];
          if (svgElement) {
            // 这里可以记录最终位置，例如存储到某个状态或发送到服务器
            // console.log(`Final position for icon with ID ${icon.id}:`, {
            //   x: svgElement.svgPositionX,
            //   y: svgElement.svgPositionY,
            // });

            // 如果您需要将这些位置重置为某种状态或进行其他处理，也可以在这里做
          } else {
            // console.warn(`No SVG element found for icon with ID: ${icon.id}`);
          }
        });

        // 重置拖动状态
        this.isDragging = false;
        this.offsetCalculated = false; // 如果您希望在下次拖动时重新计算偏移量
        // 移除鼠标移动和松开事件监听器
        document.removeEventListener("mousemove", this.mousemoveSvg);
        document.removeEventListener("mouseup", this.mouseupSvg);
      }
    },
    //     mousedownSvg(id, index, event) {
    //       // ...（保留原有的代码不变）
    //       this.mouseDownEvent = event;
    //       global.CurrentlySelectedToolBarType = "";
    //       global.CurrentlySelectedToolBarTitle = "";
    //       this.CurrentlySelectedToolBarType = "";
    //       this.CurrentlySelectedToolBarTitle = "";
    //       // 检查 Ctrl 键是否被按下
    //       // const ctrlKeyPressed = event.ctrlKey;

    //       // 根据 Ctrl 键的状态处理选中逻辑
    //       if (this.ctrlKeyPressed) {
    //         // Ctrl 键被按下，实现多选逻辑
    //         // 检查该元素是否已在选中列表中
    //         const alreadySelected = this.selectedSvgList.some(item => item.id === id);
    //         if (!alreadySelected) {
    //           // 如果不在列表中，则添加
    //           this.selectedSvgList.push({ id, ...this.svgLists[index] }); // 假设您想保留svgLists[index]中的其他属性
    //           document.getElementById(id).classList.add("topo-layer-view-selected");
    //         } else {
    //           // 如果在列表中，则移除（如果需要取消选择的功能）
    //           this.selectedSvgList = this.selectedSvgList.filter(item => item.id !== id);
    //           document.getElementById(id).classList.remove("topo-layer-view-selected");
    //         }
    //         console.log(this.selectedSvgList, '00000');

    //         // 注意：这里没有重新查询所有g标签来移除样式，因为我们已经知道要操作的元素
    //         // 并且直接对其进行了添加或移除样式的操作。如果需要重新同步选中列表和样式，
    //         // 可以添加相应的代码，但在这里为了效率，我们避免了不必要的DOM操作。
    //       } else {
    //         // Ctrl 键没有被按下，实现单选逻辑（如果之前已经有选中的元素，则取消它们的选择）
    //         // 清空之前的选中列表
    // // debugger
    // console.log(3333);

    //         this.moveSvgID = id;
    //         this.moveSvgIndex = index;
    //         this.selectSvgInfo = this.svgLists[index];
    //         console.log(this.selectSvgInfo,'99999');

    //         // this.selectedSvgList = [{ id, ...this.svgLists[index] }]; // 更新为新的选中元素

    //         // 移除所有g标签的选中样式
    //         const gAnyList = document.querySelectorAll("g");
    //         gAnyList.forEach((g) => {
    //           g.classList.remove("topo-layer-view-selected");
    //         });

    //         // 为当前元素添加选中样式
    //         document.getElementById(id).classList.add("topo-layer-view-selected");
    //       }

    //       // ...（保留原有的代码不变，如阻止冒泡等）
    //     },


    mousedownFun(event) {
      console.log(event, 'event');


    },
    // 松开鼠标
    mouseupCanvas(event) {
      // debugger
      this.mouseMove(event)
      this.mouseDownSelectRectEventDown = false;
      // this.ctrlKeyPressed = false
      // this.selectedSvgList = []
      this.guideX.style.display = "none";
      this.guideY.style.display = "none";
      // if (this.CurrentlySelectedToolBarTitle != "" || this.CurrentlySelectedToolBarType != "") {
      //   return;
      // }
      this.moveSvgID = "";
      // this.isSelecting = false;
      // this.selectedIcons = []; // 停止选择时清空选中列表（或根据实际情况处理）
      // 鼠标右键
      if (event.button == 2) {
        // 如果多选了 弹出右键菜单 前段 后段
        if (this.selectedSvgList.length > 0) {
          const _this = this;
          const menuSinglton = this.createMenu({
            menus: [
              {
                name: "设置为前段",
                onClick: function (e) {
                  _this.selectedSvgList.forEach((svgElement) => {
                    svgElement.region = "front";
                  });
                  _this.hideMenu();
                },
              },
              {
                name: "设置为后段",
                onClick: function (e) {
                  _this.selectedSvgList.forEach((svgElement) => {
                    svgElement.region = "back";
                  });
                  _this.hideMenu();
                },
              },
            ],
          });

          const menus = menuSinglton; //.getInstance();
          menus.style.top = `${event.clientY}px`;
          menus.style.left = `${event.clientX}px`;
          menus.style.display = "block";
        }
      }
    },
    showDropdown(data, event) {
      if (data.type === 'ParamValue' || data.type === 'IndexParameter') {
        this.dialogVisibleDataSource = true;
      }
    },
    //鼠标左键按下方法
    onmousedownClick(event) {
      console.log(event, '0000');

      // debugger
      // this.isRightClick = true;
      // this.start_x = event.clientX;
      // this.start_y = event.clientY;
      // console.log(" this.start_x=" + this.start_x);
      // console.log(" this.start_y=" + this.start_y);
      // let that = this;

      // document.onmousemove = function (event) {
      //   let end_x = event.clientX;
      //   let end_y = event.clientY;
      //   nextTick(() => {
      //     let divElement = document.getElementById("rectangular");
      //     divElement.style.display = 'block'
      //     divElement.className = 'rectangular';

      //     //从左往右
      //     // 画矩形
      //     if (that.start_x < end_x) {
      //       divElement.style.width = (end_x - that.start_x) + "px";
      //       divElement.style.height = (that.start_y > end_y > 0 ? (that.start_y - end_y) : (end_y - that.start_y)) + "px";
      //       divElement.style.left = that.start_x + "px";
      //       divElement.style.right = end_x + "px";
      //       //从下往上
      //       if (that.start_y > end_y) {
      //         divElement.style.top = end_y + "px";
      //         divElement.style.bottom = that.start_y + "px";
      //       } else {
      //         divElement.style.top = that.start_y + "px";
      //         divElement.style.bottom = end_y + "px";
      //       }
      //     } else {
      //       divElement.style.width = (that.start_x - end_x) + "px";
      //       divElement.style.height = (that.start_y > end_y > 0 ? (that.start_y - end_y) : (end_y - that.start_y)) + "px";
      //       divElement.style.left = end_x + "px";
      //       divElement.style.right = that.start_x + "px";
      //       //从下往上
      //       if (that.start_y > end_y) {
      //         divElement.style.top = end_y + "px";
      //         divElement.style.bottom = that.start_y + "px";
      //       } else {
      //         divElement.style.top = that.start_y + "px";
      //         divElement.style.bottom = end_y + "px";
      //       }
      //     }
      //   });

      // }
      // document.onmouseup = function () {
      //   //禁用鼠标移动时间
      //   document.onmousemove = function () {
      //     return false;
      //   }
      //   // 移动样式清空
      //   nextTick(() => {
      //     let divElement = document.getElementById("rectangular");
      //     divElement.style.display = 'none';
      //   })

      // }
    },
    //鼠标左键抬起方法
    handMouseUp: function (event) {
      console.log('左键抬起');


      // this.end_x = event.clientX;
      // this.end_y = event.clientY;
      // console.log(" this.end_x=" + this.end_x);
      // console.log(" this.end_y=" + this.end_y);
      // //核心内容，根据你的鼠标移动矩形区域来判断div是否在里面
      // this.isRightClick = false;
      // let files = document.getElementsByName("file");
      // let a = 0;
      // for (let i = 0; i < files.length; i++) {
      //   const file = files[i];
      //   let id = file.id;
      //   let el = file.getBoundingClientRect();
      //   let top = el.top //上边界
      //   let left = el.left;//左边界
      //   let right = el.right;//右边界
      //   let bottom = el.bottom;//下边界
      //   //原地点击
      //   if (this.start_x == this.end_x) {
      //     if (!(this.end_x >= left && this.end_x <= right && this.end_y > top && this.end_y < bottom)) {
      //       a += 1;
      //     }
      //   } else {
      //     //从左往右
      //     if (this.start_x < this.end_x) {
      //       //从下到上
      //       if (this.start_y > this.end_y) {
      //         if (top < this.start_y && bottom > this.end_y) {
      //           if (left < this.end_x && right > this.start_x) {
      //             if (this.selectIdList.indexOf(id) === -1) {
      //               this.selectIdList.push(id);
      //               file.className = file.className + " ctrlClick";
      //               file.style = 'border: 1px solid rgba(24, 135, 243, 0.5)'
      //             }
      //           }
      //         }
      //       }
      //       //从上到下
      //       else {
      //         if (top < this.end_y && bottom > this.start_y) {
      //           if (left < this.end_x && right > this.start_x) {
      //             if (this.selectIdList.indexOf(id) === -1) {
      //               this.selectIdList.push(id);
      //               file.className = file.className + " ctrlClick";
      //               file.style = 'border: 1px solid rgba(24, 135, 243, 0.5)'
      //             }
      //           }
      //         }
      //       }
      //       //从右往左
      //     } else {
      //       //从下到上
      //       if (this.start_y > this.end_y) {
      //         if (top < this.start_y && bottom > this.end_y) {
      //           if (left < this.start_x && right > this.end_x) {
      //             if (this.selectIdList.indexOf(id) === -1) {
      //               this.selectIdList.push(id);
      //               file.className = file.className + " ctrlClick";
      //               file.style = 'border: 1px solid rgba(24, 135, 243, 0.5)'
      //             }
      //           }
      //         }
      //       }
      //       //从上到下
      //       else {
      //         if (top < this.end_y && bottom > this.start_y) {
      //           if (left < this.start_x && right > this.end_x) {
      //             if (this.selectIdList.indexOf(id) === -1) {
      //               this.selectIdList.push(id);
      //               file.className = file.className + " ctrlClick";
      //               file.style = 'border: 1px solid rgba(24, 135, 243, 0.5)'
      //             }
      //           }
      //         }
      //       }

      //     }
      //   }
      // }
      // //如果点击空白处
      // if (a == files.length) {
      //   this.selectIdList = [];
      //   // this.setFileDivClass();
      // }
    },
    // 滚轮放大缩小事件
    mouseWheel(e) {
      e.preventDefault();
      // 获取当前选中组件
      const selectSvgInfo = this.selectSvgInfo;
      if (selectSvgInfo == undefined || selectSvgInfo == null || selectSvgInfo == "") {
        return;
      }
      // e.preventDefault();
      // 判断滚轮方向 -100是往上滑 100是下滑
      const svgZoom = e.deltaY < 0 ? "1.1" : "0.9";

      selectSvgInfo.width = Math.ceil(selectSvgInfo.width * parseFloat(svgZoom));
      selectSvgInfo.height = Math.ceil(selectSvgInfo.height * parseFloat(svgZoom));
    },
    // 双击事件
    dblClick() {
      // 获取所有g标签 清除所有选中样式
      const gAnyList = document.querySelectorAll("g");
      gAnyList.forEach((g) => {
        g.classList.remove("topo-layer-view-selected");
      });
      this.selectSvgInfo = "";
      this.hideMenu();
    },
    // 保存导出事件
    /**
     * 将svg导出成图片
     * @param node svg节点 => document.querySelector('svg')
     * @param name 生成的图片名称
     * @param width 生成的图片宽度
     * @param height 生成的图片高度
     * @param type 生成的图片类型
     */
    covertSVG2Image(node, name, width, height, type = "png") {
      const serializer = new XMLSerializer();
      const source = '<?xml version="1.0" standalone="no"?>\r\n' + serializer.serializeToString(node);
      const image = new Image();
      image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, 10000, 10000);
      image.onload = function () {
        context.drawImage(image, 0, 0);
        const a = document.createElement("a");
        a.download = `${name}.${type}`;
        a.href = canvas.toDataURL(`image/${type}`);
        a.click();
      };
    },
    // 导出PNG
    exportPNG() {
      var svgXml = document.querySelector(".mainCanvas");
      this.covertSVG2Image(svgXml, "工厂布局-01", "1920", "1080", "png");
    },
    // 导出svg事件
    exportSVG() {
      // this.svgLists = global.AnalogData;
      var svgXml = document.querySelector(".mainCanvas");
      const serializer = new XMLSerializer();
      const source = '<?xml version="1.0" standalone="no"?>\r\n' + serializer.serializeToString(svgXml);
      var blob = new Blob([source]);
      var filename = "工厂布局-01.svg";
      var a = document.createElement("a");
      var url = window.URL.createObjectURL(blob);
      a.href = url;
      a.download = filename;
      var body = document.getElementsByTagName("body")[0];
      body.appendChild(a);
      a.click();
      body.removeChild(a);
      window.URL.revokeObjectURL(url);
    },
    submitLayoutName() {
      this.$refs['formDataRef'].validate((valid) => {
        if (valid) {
          let data = {
            layout: this.svgLists,
            factoryName: this.factoryName,
            layoutType: "",
            layoutName: this.formData.layoutName,
            state: this.stateStatus
          };
          createFabLayout(data).then((res) => {
            if (res.code === '0') {
              ElMessage({
                message: this.languageRegion === 'zh-cn' ? "已保存" : 'HaveBeenSaved',
                type: "success",
              });
              router.push("/fabLayout/fabLayoutList/");
            }
          });
        } else {
          console.log('Error submit!!');
          return false;
        }
      });
    },
    // 保存事件
    onSave() {
      if (this.svgLists.length === 0) {
        ElMessage.error(this.languageSvgRegion === 'zh-cn' ? "建模不能为空" : 'Modeling cannot be empty');
        return
      }
      if (!this.isEdit) {
        this.dialogVisible_checkbox = true
      } else {
        let data = {
          id: this.boardId,
          layout: this.svgLists,
          factoryName: this.factoryName,
          layoutType: "",
          layoutName: this.formData.layoutName,
          layoutOrder: this.layoutorder,
          state: this.stateStatus
        };
        editFabLayout(data).then((res) => {
          if (res.code === '0') {
            ElMessage({
              message: this.languageSvgRegion === 'zh-cn' ? "已保存" : 'HaveBeenSaved',
              // message: "已保存",
              type: "success",
            });
            router.push("/fabLayout/fabLayoutList/");

          }

        });
      }



    },
    // 自定义上传模型  法以触发文件选择对话框
    async Promotion() {
      document.getElementById('imageUpload').click();
      console.log('发布进来的'); // 输出包含你的对象的数组


    },
     // 处理文件上传
  handleImageUpload(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.backgroundImageUrl = e.target.result;
        // 更新 .scrollable-content 的背景图片
        const scrollableContent = document.querySelector('.mainCanvas');
        if (scrollableContent) {
          scrollableContent.style.backgroundImage = `url(${this.backgroundImageUrl})`;
          scrollableContent.style.backgroundSize = 'cover'; // 或者根据需求调整
          scrollableContent.style.backgroundPosition = 'center';
        }
      };
      reader.readAsDataURL(file);
    } else {
      alert('请选择有效的图片文件');
    }
  },

    // 建模-退出
    quit() {
      ElMessageBox.confirm(
        this.languageSvgRegion === 'zh-cn' ? '是否保存建模?' : 'Save modeling or not',
        this.languageSvgRegion === 'zh-cn' ? '提示' : 'Tips',
        {
          confirmButtonText: this.languageSvgRegion === 'zh-cn' ? '确认' : 'save',
          cancelButtonText: this.languageSvgRegion === 'zh-cn' ? '取消' : 'cancel',
          type: 'warning',
        }
      )
        .then(() => {
          this.onSave()
        })
        .catch(() => {
          router.push("/fabLayout/fabLayoutList/");
        })
    }
  },
  beforeUnmount() {
    document.onkeydown = null
    // window.removeEventListener('beforeunload', this.handleBeforeUnload);
    // localStorage.removeItem("dragStatus");
  },
};
</script>

<style lang="less">
.scrollable-content {
  overflow-x: auto;
  /* 允许垂直滚动 */
  overflow-y: hidden;
  max-height: 100%;

  /* 确保内容不会超过容器的高度
  /* 针对整个滚动条的容器 */
  ::-webkit-scrollbar {
    width: 2px !important;
    /* 滚动条的宽度 */
    height: 2px !important;
    /* 如果为水平滚动条，则设置高度 */
  }

  /* 滚动条轨道 */
  ::-webkit-scrollbar-track {
    background: #f1f1f1;
    /* 轨道颜色 */
    border-radius: 10px;
    /* 圆角 */
  }

  /* 滚动条滑块 */
  ::-webkit-scrollbar-thumb {
    background: #d4d5d6;
    /* 滑块颜色 */
    border-radius: 10px;
    /* 圆角 */
    border: 3px solid #f1f1f1;
    /* 滑块与轨道之间的间距颜色，实际为透明，但设置边框宽度和颜色可以影响视觉效果 */
  }

  /* 滑块在悬停时的样式 */
  ::-webkit-scrollbar-thumb:hover {
    background: #d4d5d6;
    /* 悬停时的颜色 */
  }
}

.layoutName .el-input__wrapper {
  background-color: rgba(87, 93, 111, 0) !important;
  border: 1px solid rgba(87, 93, 111, 0.5) !important;
  box-shadow: none;
}

.layoutName .el-input__wrapper>input {
  color: #fff;
  height: 38px;
  font-size: 16px;
}

// .el-input__wrapper.is-focus {
//   border: 1px solid rgba(87,93,111,0.5) !important;
//   box-shadow: none;
// }

#components-fab-layout .el-select__wrapper {
  box-shadow: 0 0 0 1px rgba(87, 93, 111, 0.5) inset;
}

#components-fab-layout .el-collapse {
  --el-collapse-border-color: transparent !important;
  --el-collapse-header-bg-color: #575d6f !important;
}

#components-fab-layout .el-collapse-item__wrap {
  background-color: transparent !important;
}

#components-fab-layout .el-collapse-item__header {
  margin-bottom: 2px;
  color: var(--txt-color);
}

#components-fab-layout .centerContain::-webkit-scrollbar {
  display: none;
}

#components-fab-layout .rightNav::-webkit-scrollbar {
  display: none;
}

#components-fab-layout .el-main {
  border: var(--fab-layout-main-border);
  box-shadow: var(--page-table-box-shadow);
  margin: var(--main-magin);
  background-color: var(--crtead-components-color);
}
</style>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="less">
.layoutName {
  position: fixed;
  left: 312px;
  z-index: 999;
  width: 230px;
}

.preview {
  left: 738px;
}

.exportPNG {
  left: 20px;
}

.exportSVG {
  left: 120px;
}

.factoryName {
  // left: 380px;
  width: 150px;
  position: fixed;
}

.saveButton {
  left: 670px;
}

.commonButton {
  position: fixed;
  z-index: 999;
  opacity: 0.8;
}

.canvasMinus {
  // top: 107px;
  right: 503px;
  width: 32px;
  border-radius: 50%;
  padding: 8px;
  min-width: auto;
  // margin: 0 5px 0 5px;
  height: 32px !important;
}

.canvasReplace {
  // top: 107px;
  right: 544px;
  width: 32px;
  border-radius: 50%;
  padding: 8px;
  min-width: auto;
  // margin: 0 5px 0 15px;
  height: 32px !important;
}

.canvasSwtich {
  // top: 87px;
  // top: 107px;
  right: 557px;
  width: 111px;
  border-radius: 50%;
  padding: 8px;
  min-width: auto;
  color: var(--txt-color);
  font-size: 12px;
  // margin: 0 5px 0 15px;
  height: 32px !important;
}

.IconCertificate_cls {
  /* top: 65px; */
  right: 418px;
  width: 32px;
  /* border-radius: 50%; */
  /* padding: 8px; */
  min-width: auto;
  height: 31px !important;
  cursor: default;
}

.Iconpublish_cls {
  // top: 90px;
  right: 377px;
  width: 33px;
  /* border-radius: 50%; */
  /* padding: 8px; */
  min-width: auto;
  height: 31px !important;
  cursor: default;
  // color: #00cfbe;
}

.IconTopRight_cls {
  // top: 90px;
  right: 337px;
  width: 32px;
  /* border-radius: 50%; */
  /* padding: 8px; */
  min-width: auto;
  height: 31px !important;
  cursor: default;
  // color: #00cfbe;
}

.canvasPlus {
  // top: 107px;
  right: 460px;
  width: 32px;
  border-radius: 50%;
  padding: 8px;
  min-width: auto;
  height: 32px !important;
}

:deep(aside) {
  padding: var(--aside-padding)
}

#components-fab-layout {
  background: var(#eff0fd) !important;
}

#components-fab-layout .el-header {
  background: #0a111c;
  color: rgb(0, 0, 0);
  z-index: 2;
  box-shadow: 1px 1px 5px #ddd;
}

#components-fab-layout .el-aside {
  background: var(--crtead-components-color) !important;
  color: rgb(167, 164, 164);
}

.pageMain {
  overflow: auto;
  overflow-y: auto;
  /* 允许内容区域垂直滚动 */
  scrollbar-width: none;
  position: relative;

  .pageMain_btn {
    position: fixed;
    top: var(--pageMain-btn-top);
    left: var(--pageMain-btn-left);
    padding: 2px;
    z-index: 1000;
    /* 确保头部在其他内容之上 */
    color: white;
    font-size: 18px;
    width: 258px;
    height: 45px;
    text-align: right;
    transition: width 0.3s ease-in-out;
    /* 平滑过渡效果 */
    border-top: var(--pageMain-btn-border);
    border-left: var(--pageMain-btn-border);
    // border-right: var(--pageMain-btn-border) ;
    box-shadow: var(--page-table-box-shadow);
    background: var(--crtead-components-color) !important;

    .left_text {
      position: fixed;
      left: var(--left-text-left);
      top: var(--left-text-top);
      height: 10px;
      width: 2px;
      background: var(--table--bg);
      // content: "";
      margin-right: 10px;
    }

    .left_texts {
      position: fixed;
      left: 22px;
      top: var(--left-text-top-off);
      height: 10px;
      width: 2px;
      background: var(--table--bg);
      // content: "";
      margin-right: 10px;
    }
  }

  .pageMain_btns {
    margin-top: 5px;
    left: 12px;
    top: 7.5%;
    border: none;
    box-shadow: none;
  }

  .pageMain_btn_light {
    margin-top: 5px;
    left: 12px;
    top: 5.5%;
    border: none;
    box-shadow: none !important;
  }
}

.leftNav {
  margin-top: 45px;
  min-width: unset !important;
  max-width: unset !important;
  width: 260px !important;
  z-index: 222;
  // height: 100%;
  // overflow-y: auto; /* 允许内容区域垂直滚动 */
  scrollbar-width: none;
  user-select: none;
  /* 禁止用户选择文本 */
  -webkit-user-drag: none;
  /* 禁止拖动文本 */
  -moz-user-select: none;
  -ms-user-select: none;
}

// .scroll-container::-webkit-scrollbar {
//   display: none; /* 对于 Chrome, Safari 和 Opera */
// }

.centerContain {
  position: relative;
  // background: white;
  // background-image: linear-gradient(90deg, rgba(241, 243, 244, 1) 10%, transparent 0), linear-gradient(rgba(241, 243, 244, 1) 10%, transparent 0);
  background-size: 10px 10px;
  overflow: auto !important;
  transition: all 0.3s;
  z-index: 111;
  overflow-x: auto;
  scrollbar-width: none;

  &.fixed {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
  }

  .btns-content {
    position: fixed;
    bottom: 10px;
    right: 320px;
    left: 280px;

    button {
      margin-left: 10px;
    }
  }

  .Box_swithBtn {
    top: 98px;
    position: fixed;
    right: 512px;

    span {
      color: white;
      font-size: 12px;
      margin: 15px;
    }
  }
}

// .leftNav {
//   margin-left: var(--leftNav-margin-left);
//   min-width: unset !important;
//   max-width: unset !important;
//   width: var(--leftNav-width) !important;
//   z-index: 1;
//   overflow: auto;
// }

.rightNav {
  min-width: unset !important;
  max-width: unset !important;
  width: 222px !important;
  z-index: 1;
  // overflow: none;
  border: var(--rightNav-border);
  margin: 0 5px 0 5px;
  user-select: none;
  /* 禁止用户选择文本 */
  -webkit-user-drag: none;
  /* 禁止拖动文本 */
  -moz-user-select: none;
  -ms-user-select: none;
}

.icon-shrink {
  font-size: 24px;
  color: #fff;
  cursor: pointer;
  background: #1890ff;
  width: 38px;
  height: 38px;
  line-height: 38px;
  text-align: center;
  border-radius: 50%;
  user-select: none;
  z-index: 1111;
}

#guide-x {
  display: none;
  position: fixed;
  border-top: 1px dashed #55f;
  width: 100%;
  left: 0px;
  top: 0px;
}

#guide-y {
  display: none;
  position: fixed;
  border-left: 1px dashed #55f;
  height: 100%;
  left: 0px;
  top: 0px;
}

#canvas {
  -moz-user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
  -khtml-user-select: none;
  user-select: none;
}

.ant-slider {
  margin-bottom: 16px;
}

.topo-layer {
  width: 100%;
  height: 100%;
  position: absolute;
  transform-origin: left top;
  overflow: auto;

  background-image: linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc), linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc);
  background-size: 20px 20px;
  background-position: 0 0, 10px 10px;
}

.resize-left-top {
  height: 10px;
  width: 10px;
  background-color: white;
  border: 5px solid #0cf;
  cursor: nwse-resize;
}

.resize-left-bottom {
  height: 10px;
  width: 10px;
  background-color: white;
  border: 5px solid #0cf;
  cursor: nesw-resize;
}

.resize-right-top {
  height: 10px;
  width: 10px;
  background-color: white;
  border: 5px solid #0cf;
  cursor: nesw-resize;
}

.resize-right-bottom {
  height: 10px;
  width: 10px;
  background-color: white;
  border: 5px solid #0cf;
  cursor: nwse-resize;
}

.topo-layer-view-selected {
  outline: var(--topo-layer-view-selected_border);
  outline-offset: 20px;
}

.mainCanvas {
  background-color: transparent;
}

#canvas button {
  background: rgba(4, 82, 78, 0.32);
  border: 1px solid rgba(4, 82, 78, 1);
  height: 40px;
}

#canvas .el-button {
  font-size: 16px;
  color: #00cfbe !important;
  font-weight: 400;
}

.centerContain .el-button {
  font-size: 16px;
  color: var(--icon-crtead-color) !important;
  background-color: var(--icon-crtead-bg);
  font-weight: 400;
}

.centerContain button {
  background: rgba(4, 82, 78, 0.32);
  border: var(--icon-crtead-border-color);
  height: 40px;
}

.swicth_color_btn_dark {
  --el-switch-on-color: #00cfbe;
  --el-switch-off-color: #575d6f;
}

.swicth_color_btn_light {
  --el-switch-on-color: #0067cc;
  --el-switch-off-color: #c8c9cc;
}

.bdgrid {
  background-image: linear-gradient(to right, var(--gridLine-color) 1px, transparent 1px), linear-gradient(to bottom, var(--gridLine-color) 1px, transparent 1px);
  background-size: 20px 20px;
  /* 控制网格线的大小和间距，这里是10px的线条宽度 */
  background-position: 0 0;
  /* 背景图像的位置，这里不需要调整 */
  background-repeat: repeat;
  /* 确保渐变在整个元素上重复 */
}

.side-bar {
  width: 30%;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  overflow: hidden;

  .el-scrollbar__wrap {
    overflow-x: hidden;
  }
}

.JmList_cls_top {
  font-size: 13px;
  display: flex;
  align-items: center;
  font-weight: 700;
  color: var(--txt-color);
  margin-top: 11px;

  .JmList_cls_top_left {
    flex: 8;
    text-align: left;
    padding: 2px;
  }

  .JmList_cls_top_right {
    flex: 2;
  }
}

.JmList_cls_bottom {
  font-size: 13px;
  display: flex;
  align-items: center;
  font-weight: 700;
  color: var(--txt-color);
  border: none !important;

  .JmList_cls_bottom_left {
    margin-top: 11px;
  }
}

::v-deep.home-confirm-dialog .el-dialog__body {
  max-height: calc(100vh - 150px);
  overflow: auto;
  border-top: 1px solid #dfdfdf;
  border-bottom: 1px solid #dfdfdf;
}

::v-deep .el-dialog {
  position: fixed;
  height: fit-content;
  left: 0 !important;
  right: 0 !important;
  // top: 0 !important;
  top: 10%;

  bottom: 0 !important;
  margin: auto !important;
}

.tip_cls {
  // overflow-y: none;
  // overflow-x: none;
  display: flex;
  width: 100%;
  height: 100%;

  .tip_cls_left,
  .tip_cls_right {
    position: relative;
    // overflow: hidden;
    width: 50%;
    height: 780px;
    padding: 10px;
    margin: 10px;
    border: 3px solid;

    // background-color: #0cf;
    .tip_top_left_boder {
      position: absolute;
      left: 0;
      top: 0;
      width: 15px;
      height: 3px;
      background-color: #d4dde2;
    }

    .tip_bottom_left_boder {
      position: absolute;
      left: 0;
      top: 0;
      width: 3px;
      height: 15px;
      background-color: #d4dde2;
    }

    .tip_top_right_boder {
      position: absolute;
      right: 0;
      top: 0;
      width: 15px;
      height: 3px;
      background-color: #d4dde2;
    }

    .tip_bottom_right_boder {
      position: absolute;
      right: 0;
      top: 0;
      width: 3px;
      height: 15px;
      background-color: #d4dde2;
    }

    .tip_bottom2_left_boder {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 15px;
      height: 3px;
      background-color: #d4dde2;
    }

    .tip_bottom_Stand_boder {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 3px;
      height: 15px;
      background-color: #d4dde2;
    }

    .tip_bottom2_right_boder {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 15px;
      height: 3px;
      background-color: #d4dde2;
    }

    .tip_bottom_Standright_boder {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 3px;
      height: 15px;
      background-color: #d4dde2;
    }
  }
}

/* 自定义滚动条的宽度和背景色 */
.scrollable-content::-webkit-scrollbar {
  height: 10px; /* 滚动条的高度 */
  background-color: #f9f9f9; /* 滚动条的背景色 */
}
 
/* 自定义滚动条滑块的样式 */
.scrollable-content::-webkit-scrollbar-thumb {
  border-radius: 10px; /* 滑块的圆角 */
  background-color: #c1c1c1; /* 滑块的背景色 */
  min-height: 20px; /* 滑块的最小高度 */
}
 
// /* 自定义滚动条轨道的样式 */
// .scrollable-content::-webkit-scrollbar-track {
//   border-radius: 10px; /* 轨道的圆角 */
//   box-shadow: inset 0 0 5px grey; /* 轨道的阴影效果 */
//   background-color: #f0f0f0; /* 轨道的背景色 */
// }
</style>
