<template>
  <div id="components-fab-dashboard-layout">
    <div ref="tipsContainer" style="position: absolute; visibility: hidden; z-index: 999999; width: 34%">
      <tips ref="tipsRef"></tips>
    </div>
    <div>
      <!-- 全屏 -->
      <!-- <span v-if="shrink" @click="fullScreen" class="icon-shrink svgfont">&#xe648;</span>
          <span v-if="!shrink" @click="exitFullscreen" class="icon-shrink svgfont">&#xe62b;</span> -->
      <el-container class="pageMain" :class="getSwitchColor === 'dark' ? 'pageMain_bg' : ''"
        :style="{ height: height + 'px' }" @contextmenu.prevent="disableContextMenu">
        <el-main class="centerContain" :class="{ fixed: !shrink }">
          <div class="container">
            <div class="trigger" @mouseenter="show = true" @mouseleave="show = false">
              <el-icon>
                <ArrowRight />
              </el-icon>
            </div>
            <transition name="fade">
              <div class="trigger2" v-if="show">
                <span class="span_cls"></span>
                <!--上 -->
                <div class="trigger2_top">
                  <div class="green"></div>
                  <div class="red"></div>
                  <div class="blue"></div>
                  <div class="yellow"></div>
                  <div class="orange"></div>
                </div>

                <div class="trigger2_bottom">
                  <div class="text-1" :style="languageRegion === 'zh-cn' ? 'margin-left:18px' : 'margin-left:27px'">{{
                    $t('label.RUN') }}</div>
                  <div class="text-2" :style="languageRegion === 'zh-cn' ? 'margin-left:0px' : 'margin-left:13px'">{{
                    $t('label.STOP') }}</div>
                  <div class="text-3" :style="languageRegion === 'zh-cn' ? 'margin-left:17px' : 'margin-left:18px'">{{
                    $t('label.UPKEEP') }}</div>
                  <div class="text-4" :style="languageRegion === 'zh-cn' ? 'margin-left:10px' : 'margin-left:18px'">{{
                    $t('label.LEISURE') }}</div>
                  <div class="text-5" :style="languageRegion === 'zh-cn' ? 'margin-left:16px' : 'margin-left:18px'">{{
                    $t('label.PAUSE') }}</div>
                </div>
              </div>
            </transition>
          </div>
          <div id="canvas" class="canvas-content">
            <!-- 画布 -->
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
              :width="canvasWidthValue" :viewBox="svgViewBox" :height="canvasHeightValue" class="mainCanvas">
              <filter id="solid" x="0" y="0" width="1" height="1">
                <feFlood flood-color="rgb(255,255,255)" />
                <feComposite in="SourceGraphic" />
              </filter>
              <g v-for="item in svgItems2Show" :id="item.id" :key="item.id" :style="{ cursor: 'pointer' }"
                :transform="'translate(' + item.svgPositionX + ',' + item.svgPositionY + ')' + 'rotate(' + item.angle + ')'"
                @mouseover="svgItemMouseover(item, $event)" @mouseleave="svgItemMouseleave(item, $event)">
                <title>{{ item.title }}</title>
                <svg-components-property v-if="item.svgData && item.svgData.length > 0" :height="item.height"
                  :stateid="item.svgStateID" :width="item.width" :svgData="item.svgData" />
                <svg-components :height="item.height" :color="item.svgColor" :stateid="item.svgStateID"
                  :width="item.width" :type="item.type" :scale="item.scale" :bdwidth="item.bdwidth"
                  :tableData="item.tableData" :fontSize="item.fontSize" :svgText="item.svgText" :mesData="item.mesData"
                  :LineBody="item.LineBody" :parameterlist="item.parameterlist" :IndexParameters="item.IndexParameters"
                  :paramaliasname='item.paramaliasname' :id="item.id" @findObjInArrCamera="findObjInArrCamera"
                  @findObjInArrStocker="findObjInArrStocker" :JobOrderName="item.JobOrderName" :lineName="item.lineName"
                  @findObjInArrRailAGV="findObjInArrRailAGV" @findObjInArrOptimizationNo="debouncedSubmitForm" />
              </g>
            </svg>
          </div>

          <div>
            <el-dialog v-model="mykey" :tltle="$t('label.DeviceInformation')" :width="dialogWidth1"
              :fullscreen.sync="isFullScreen" :modal-append-to-body="false" :before-close="handleClose"
              :close-on-click-modal="true" :show-close="false" :height="dialogHeight1" z-index="2007"
              class="dialog_tiles_left">
              <div class="title_class_boder_top"></div>
              <template #header>
                <div class="messageListTitle">
                  <h3>{{ aliasName || "" }}</h3>
                  &nbsp; &nbsp;
                  <h3>{{ machineName || "" }} {{ ['LiPianCang'].includes(Commtype) ? $t('label.storage') :
                    $t('label.argument') }}</h3> <span v-if="Commtype === 'LiPianCang'" style="margin-top: 5px;"> &nbsp;
                    &nbsp;{{ count.otherCount }}/{{ count.totalCount }}&nbsp; &nbsp;{{ count.otherPercentage }}</span>
                  <span style="position: absolute;right:11px;top:19px;" @click="openFullScreenDialog" v-if="['YuanPianChuangSuoCang'].includes(Commtype)"> <el-icon>
                      <FullScreen />
                    </el-icon></span>
                </div>
              </template>
              <div class="title_class_boder_middle"></div>
              <ul class="messageListTitle_uls" v-if="['LiPianCang'].includes(Commtype)">
                <el-tabs v-model="activeTabIndex" @tab-click="handleClick" class="tabsClass2">
                  <el-tab-pane v-for="(label, index) in adjustedTabLabels" :key="index + 1" :label="label"
                    :name="index + 1" class="tab-pane-scrollable">
                    <div class="tab-content">
                      <table>
                        <thead>
                          <tr>
                            <th>{{ $t('label.layrId') }}</th>
                            <th>{{ $t('label.GlassID') }}</th>
                            <th>{{ $t('label.Updatetime') }}</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr v-for="(item, subIndex) in shipinList" :key="subIndex" v-if="shipinList.length > 0">
                            <td>{{ item.layrId }}</td>
                            <td>{{ item.codeId }}</td>
                            <td>{{ item.updateTime }}</td>
                          </tr>
                          <div v-else class="Custom_cls_table">
                            <svg-icon icon-class="noData" width="160px" height="160px" />
                          </div>
                        </tbody>

                      </table>

                    </div>
                    <div class="right_bottom_text">&nbsp; &nbsp;{{ count.layerCount }} {{ count.layerCount &&
                      count.layerTotalCount &&
                      count.layerPercentage ? '/' : '' }} {{
                        count.layerTotalCount }}
                      &nbsp; &nbsp;{{
                        count.layerPercentage }}</div>
                  </el-tab-pane>
                </el-tabs>
              </ul>
              <!--原片穿梭仓 YuanPianChuangSuoCang-->
              <ul class="messageListTitle_ulX" v-else-if="['YuanPianChuangSuoCang'].includes(Commtype)"  :style="isFullScreen? 'height:100%':'height:92%'">
                <div class="tab-contents" :style="isFullScreen? 'height:100%':'height:100%'">
                  <table>
                    <thead>
                      <tr>
                        <th>{{ $t('label.breadth') }}</th>
                        <th>{{ $t('label.Altitude') }}</th>
                        <th>{{ $t('label.thickness') }}</th>
                        <th>{{ $t('label.qtyPer') }}</th>
                        <th>{{ $t('label.layrId') }}</th>
                        <th>{{ $t('label.typeName') }}</th>
                        <th>{{ $t('label.glassSn') }}</th>
                        <th>{{ $t('label.materialName') }}</th>
                        <th>{{ $t('label.supplier') }}</th>
                        <th>{{ $t('label.abFace') }}</th>
                        <th>{{ $t('label.colorId') }}</th>
                        <th>{{ $t('label.filmSeries') }}</th>
                        <th>{{ $t('label.NameOfProductionLine') }}</th>
                        <th>{{ $t('label.baseName') }}</th>
                        <th>{{ $t('label.whPositionName') }}</th>
                        <th>{{ $t('label.isPackage') }}</th>
                        <th>{{ $t('label.packFull') }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="(item, subIndex) in shipinList" :key="subIndex" v-if="shipinList.length > 0">
                        <td>{{ item.width }}</td>
                        <td>{{ item.height }}</td>
                        <td>{{ item.thickness }}</td>
                        <td>{{ item.qtyPer }}</td>
                        <td>{{ item.layer }}</td>
                        <td>{{ item.typeName }}</td>
                        <td>{{ item.glassSn }}</td>
                        <td>{{ item.glassName }}</td>
                        <td>{{ item.supplier }}</td>
                        <td>{{ item.abFace }}</td>
                        <td>{{ getStr(item.typeName) }}</td>
                        <td>{{ item.filmSeries }}</td>
                        <td>{{ item.workLineName }}</td>
                        <td>{{ item.baseName }}</td>
                        <td>{{ item.whPositionName }}</td>
                        <td>{{ item.isPackage ? '是' : '否' }}</td>
                        <td>{{ item.packFull ? '是' : '否' }}</td>
                      </tr>
                      <div v-else class="Custom_cls_table">
                        <svg-icon icon-class="noData" width="160px" height="160px" />
                      </div>
                    </tbody>
                  </table>
                </div>
              </ul>
              <!--立体仓 LiTiCang-->
              <ul class="messageListTitle_ulX" v-else-if="['LiTiCang'].includes(Commtype)"  :style="isFullScreen? 'height:100%':'height:92%'">
                <div class="tab-contents" :style="isFullScreen? 'height:100%':'height:100%'">
                  <table>
                    <thead>
                      <tr>
                        <th>{{ $t('label.CaseNumber') }} </th> <!--箱号-->
                        <th>{{ $t('label.storagetime') }}</th>   <!--入库时间-->
                        <th>{{ $t('label.total') }}</th>  <!--数量-->
                        <th style="width: 14%;">{{ $t('label.customerName') }}</th>  <!--客户名称-->
                        <th>{{ $t('label.typeName') }}</th>    <!--玻璃类型-->
                        <th>{{ $t('label.square') }}</th>  <!--面积-->
                        <th>{{ $t('label.Boxheight') }}</th>   <!--箱子高度-->
                        <th style="width: 8%;">{{ $t('label.WarehouseNumber') }}</th>  <!--仓库编号-->
                        <th>{{ $t('label.Glassheight') }}</th>  <!--玻璃高度-->
                        <th style="width: 10;">{{ $t('label.Warehousenumber') }}</th> <!--库位编号-->
                        
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="(item, subIndex) in shipinList" :key="subIndex" v-if="shipinList.length > 0">
                        <td>{{ item.BOXID }}</td>
                        <td>{{ item.INLKTIME }}</td>
                        <td>{{ item.QTY }}</td>
                        <td>{{ item.PROJECTNAME }}</td>
                        <td>{{ item.PRODUCTTYPEDESC2 }}</td>
                        <td>{{ item.ACREAGE }}</td>
                        <td>{{ item.BOXWEIGHT }}</td>
                        <td>{{ item.WAREHOUSENUMBER }}</td>
                        <td>{{ item.GLASSWEIGHT }}</td>
                        <td>{{ item.STORAGENAME }}</td>
                      </tr>
                      <div v-else class="Custom_cls_table">
                        <svg-icon icon-class="noData" width="160px" height="160px" />
                      </div>
                    </tbody>
                  </table>
                </div>
              </ul>
              <ul class="messageListTitle_ul" v-else>
                <li v-for="(item, index) in shipinList" :key="index" v-if="shipinList.length > 0">
                  <div>{{ textDisplay(item.ALIASNAME) || "--" }}</div>
                  <div>{{ getTypeUnit(item.ALIASNAME, item.value) }}</div>
                </li>
                <div v-else class="more">{{ $t('label.NoDataAvailable') }}</div>
              </ul>

              
              <div class="title_class_boder_bottom"></div>
              <div class="goMore_cls" v-if="TextMore" @click="seeMore()">
                <div>{{ $t('label.SeeMore') }}</div>
                <el-icon style="margin-top: 3px">
                  <ArrowRight />
                </el-icon>
              </div>
            </el-dialog>
             <!-- TODO  视频弹框-->
            <el-dialog v-model="mykey" :tltle="$t('label.camera')" :width="dialogWidth2" :height="dialogHeight2"
              :close-on-click-modal="false" :showClose="false" :before-close="handleClose" z-index=""
              style="padding: 0;margin-bottom:0" class="dialog_tiles_right">
              <CameraComonents :playerOptions="playerOptions" :mykey="mykey" :layout="layout" :moreVisible="moreVisible"
                :camerraHeight="camerraHeight" :cameraDialogStatus="cameraDialogStatus" :showModal="showModal">
              </CameraComonents>
            </el-dialog>
          </div>
          <!--  存储设备弹框-->
          <dialogStocker :dialogVisible="dialogVisible" :CoordinateData="CoordinateData" :kindList="kindList"
            :arrList="arrList" :emchineData="emchineData" @cancels="cancels" @refresh="refresh"
            @handleClose="handleCloses" :app="dialogStockerlanguageRegion"> </dialogStocker>
          <!-- AGV弹框 -->
          <!-- <drawTrajectory :drawTrajectoryVisible="drawTrajectoryVisible" @handleClose="handleCloseDrawTrajectory"></drawTrajectory> -->
        </el-main>
      </el-container>
    </div>
    <el-dialog v-model="moreVisible" :title="$t('label.MoreInformation')" append-to-body="true" :width="dialogWidth3"
      :before-close="handleCloseMore" z-index="" style="height: 80%" class="moreDialog_cls">
      <el-table :data="tableData()" style="width: 100%; height: 90%">
        <el-table-column :label="$t('label.serialNo')" width="50">
          <template #default="scope">
            {{ scope.$index + 1 }}
          </template>
        </el-table-column>
        <el-table-column prop="ALIASNAME" :label="$t('label.AnotherName')" />
        <el-table-column prop="value" :label="$t('label.value')" :formatter="formatMoney" />
        <el-table-column prop="POINTCODE" :label="$t('label.PointCoding')" />
      </el-table>
      <pagination v-if="total > 0" :total="total" v-model:pageNumTo="queryParams.pageNum"
        v-model:pageSizeTo="queryParams.pageSize" style="padding: 0" /> <!-- <template #footer>
          <el-button @click="cancel">取 消</el-button>
          <el-button type="primary" @click="submitForm">确 定</el-button>
        </template> -->
    </el-dialog>

    <!-- 任务单 提示框 -->
    <div class="notifications-container" v-if="animeItems.length > 0 && isShow">
      <div class="messageBox" :class="{ 'is-show': isShow }" v-for="(message, index) in animeItems" :key="index">
        <div class="title">
          <div style="font-size: 12px;">{{ message.lineName }} {{ message.orderList.length > 0 ? '/' : '' }}
            {{ message.orderList.length > 0 ? $t('label.optimizationNo') : '' }}{{ message.orderList.length > 0 ?
              '：' :
              ''
            }}{{
              message.orderList && message.orderList[0] && message.orderList[0].optimizationNo || '' }}</div>
        </div>
      </div>
    </div>
    <el-dialog v-model="showModal" :title="$t('label.MoreInformationAboutTaskSheets')" :width="dialogWidth4"
      :height="dialogHeight4" :top="dialogTop" :left="dialogLeft" :before-close="closeModal" z-index="9999"
      class="GlassInformation_process_dialog">
      <template #header><span class="GlassInformation_process_cls"
          v-if="selectedOrder && selectedOrder[0] && selectedOrder[0].optimizationNo">{{
            JobOrderNameTitle
          }}：{{ selectedOrder && selectedOrder[0] && selectedOrder[0].optimizationNo }}&nbsp;&nbsp;{{
            $t('label.processRate') }} ：{{ selectedOrder && selectedOrder[0] && selectedOrder[0].process
          }}&nbsp;&nbsp; {{ selectedOrder && selectedOrder[0] && selectedOrder[0].processRate }} </span>
      </template>
      <el-table :data="selectedOrder" :height="dialogHeight" border highlight-current-row stripe>
        <el-table-column :label="$t('label.serialNo')" width="70">
          <template #default="scope">
            {{ scope.$index + 1 }}
          </template>
        </el-table-column>
        <el-table-column property="LineBodyName" :label="$t('label.LineBodyName')" width="80" />
        <el-table-column property="productionOrderName" :label="$t('label.productionOrderName')" width="130" />
        <el-table-column property="OptimizationPackage" :label="$t('label.OptimizationPackage')" width="90" />
        <el-table-column property="projectName" :label="$t('label.NameOfProject')" width="anto" />
        <el-table-column property="customerName" :label="$t('label.customerName')" width="anto" />
      </el-table>
    </el-dialog>

    <!-- <el-dialog v-model="Originalfilmvisible" :title="$t('label.Moreshuttlebininformation')" :width="dialogWidth4"
      :height="dialogHeight4" :top="dialogTop" :left="dialogLeft" :before-close="closeModal" z-index="9999"
      class="GlassInformation_process_dialog">
      <el-table :data="OriginalfilmList" :height="dialogHeight" border highlight-current-row stripe>
        <el-table-column property="thickness" :label="$t('label.thickness')" width="80" />
        <el-table-column property="basePosition" :label="$t('label.basePosition')" width="130" />
        <el-table-column property="baseId" :label="$t('label.baseId')" width="90" />
        <el-table-column property="glassSn" :label="$t('label.glassSn')" width="anto" />
        <el-table-column property="glassName" :label="$t('label.glassName')" width="anto" />
      </el-table>
    </el-dialog> -->
  </div>
</template>
<script>
import _ from "lodash"; // 确保你已经安装了lodash
import { getLayout } from "@/api/fabLayout.js";
import bus from "@/utils/mitt";
import SvgComponents from "./SvgComponents.vue";
import CameraComonents from "./CameraComonents.vue";
import Tips from "./Tips.vue";
import dialogStocker from "../storageManagement/dialogStocker.vue";
// import drawTrajectory from "./drawTrajectory.vue";
import { isEmpty, isNotEmpty } from "@/utils/common";
import { ElMessage, ElNotification } from "element-plus";
import SvgComponentsProperty from "./SvgComponentsProperty.vue";
import { getParameterList, CameraAndParameterList, storageInfo, getIotSingleMachineParameterValue, getInProductionOrderRequest, getParameterByLayoutCode, countStoreSpace, getLPCData, getGlassInracksData,getgetLkBoxInfo } from "@/api/parameter.js";
import useStore from "@/store";
import router from "@/router";
export default {
  name: "fabLayoutDashboards",
  components: {
    SvgComponents,
    SvgComponentsProperty,
    Tips,
    CameraComonents,
    dialogStocker,
    // drawTrajectory,
  },
  data() {
    return {
      isFullScreen: false, // 控制全屏的变量
      tabLabels: ['1', '2', '3', '4', '5', '6'], // tab 标签
      activeTabIndex: 1, // 初始激活的 tab 索引
      process: '',
      Originalfilmvisible: false,
      processRate: '',
      dialogTop: "250px", // 距离顶部100像素
      dialogLeft: "200px",
      selectedOrder: null, // 存储当前选中的订单详情  
      isShow: false,
      showModal: false, // 控制模态框的显示  
      lines: [], // 初始为空数组，将在created钩子中填充数据 
      Commtype: "",
      queryParams: {
        pageNum: 1,
        pageSize: 20,
      },
      total: 0,
      playerOptions: {
        appkey: "", //必填
        ip: "", //必填
        port: null, //必填
        secret: "", //必填
        cameraIndexList: [], //必填 摄相机的codeA线挂牌机器人入口
      },
      show: false,
      shipinList: [],
      dialogWidth1: "44%", // 默认宽度
      dialogHeight1: "80%", // 默认高度
      dialogWidth2: 775, // 默认宽度
      dialogHeight2: 600, // 默认高度
      dialogWidth4: 975, // 默认宽度
      dialogHeight4: 600, // 默认高度
      dialogWidth3: "80%",
      mykey: false,
      svgViewBox: this.getBoxViewportSize(), //视口位置
      canvasWidthDefault: this.getCanvasWidthDefault(), //宽元素
      canvasHigthDefault: this.getCanvasHigthDefault(), //高元素
      canvasWidthValue: 3260, //画板宽度
      canvasHeightValue: this.getcanvasHeightValue(), //画板高度
      canvasZoomValue: 2,
      boardId: null, // 布局建模id 编辑时用
      layoutName: null, // 布局建模名字
      shrink: true, // 全屏状态
      svgLists: [],
      height: this.getHeight(),
      websocket: null,
      parameterList: [],
      socketDeviceMessage: [],
      socketMESMessage: [],
      camerTitle: "",
      dialogVisible: {
        title: "详情",
        visible: false,
      },
      drawTrajectoryVisible: {
        visible: false,
      },
      CoordinateData: {},
      kindList: [],
      arrList: [],
      emchineData: {},
      layout: "2x2",
      TextMore: false,
      moreVisible: false,
      moreList: [],
      timer: null,
      startTime: 0, // 初始开始请求时间
      pointcodeList: [],
      animeItems: [],
      camerraHeight: '',
      JobOrderNameTitle: "",
      cameraDialogStatus: true,
      pageSizeLPC: 60, // 每页显示的数据条数
      count: {}
    };
  },
  computed: {
    adjustedTabLabels() {
      return this.tabLabels.map((label, index) => `${index + 1}`);
    },
    // filteredShipinList() {
    //   const startIndex = (this.activeTabIndex - 1) * this.pageSizeLPC;
    //   return this.shipinList.slice(startIndex, startIndex + this.pageSizeLPC);
    // },
    dialogHeight() {
      return document.body.clientHeight * 0.4;
    },
    activaDashboardLayout: {
      get() {
        return useStore().app.dashboard.activeLayout;
      },
    },
    fabRegion: {
      get() {
        return useStore().app.dashboard.region;
      },
    },
    dialogStockerlanguageRegion: {
      get() {
        return useStore().app;
      },
    },
    languageRegion: {
      get() {
        return useStore().app.language;
      },
    },
    getSwitchColor: {
      get() {
        return useStore().app.colorStyle;
      },
    },
    // 要显示的SVG对象，因为用户可以选择全部、前段、后端
    svgItems2Show: {
      get() {
        if (this.fabRegion == "all") {
          let att = []
          this.svgLists.forEach(element => {
            if (element.type === 'ParamValue') {
              att.push(element.id)

            }
            if (['LiPianCang', 'YuanPianChuangSuoCang','LiTiCang', 'Stocker'].includes(element.type)) {
              return
            }


          });
          this.getParameterByLayoutCodeFun(att)
          return this.svgLists;
        } else {
          const _this = this;
          return this.svgLists.filter(function (item) {
            return item.region == _this.fabRegion;
          });
        }
      },
    },
  },
  watch: {
    // 当用户在右上角选择其它的建模时
    activaDashboardLayout(newVal, oldVal) {
      if (this.websocket != null) {
        // 暂时不接受消息
        this.websocket.onmessage = null;
        this.websocket.onopen = null;
        this.websocket.onerror = null;
        this.websocket.onclose = null;
        this.websocket.close();
        this.websocket = null;
      }

      // localStorage.setItem("layoutName", newVal.label);
      // localStorage.setItem("layoutId", newVal.value);
      this.init(newVal);
    },
    // 当用户在右上角选择 前段、后端、所有时
    fabRegion(newVal, oldVal) {
      // if (newVal == 'all') {
      //   // 通过修改viewbox来达到调整视野的效果
      //   // x改成0
      //   let viewBoxList = this.svgViewBox.split(' ');
      //   viewBoxList[0] = '0';
      //   this.svgViewBox = viewBoxList.join(' ');
      // }
    },
    mykey: {
      handler: function (newVal, oldVal) {
        if (!newVal) {
          clearTimeout(this.timer);
        } else {
          if (this.pointcodeList.length > 0 && this.TextMore) {
            this.handlerData();
          }
        }
      },
      deep: true,
    },
    activeTabIndex: {
      handler: function (newVal, oldVal) {
        if (newVal !== oldVal) {
          this.getcleavageValue(newVal);
        }
      },
      deep: true,

    }
  },
  mounted() {
    this.init();
    this.getCamera()
    // 组件挂载后，立即执行一次接口请求  
    // this.getTaskListInformation()
    // this.drawConnections();
    // 设置定时器，每5分钟（1200000毫秒）再次执行接口请求  
    this.intervalId = setInterval(this.getTaskListweb, 10000);
    const _this = this;
    // this.drawIconsWithLines();
    // svgItems2Show
    // if (this.animeItems.length > 0) {
    //   _this.isShow = true;
    // } else {
    //   _this.isShow = false;
    // }
    window.onresize = function () {
      _this.height = _this.getHeight();
    };

    // 获取params参数
    console.log("this.$route.params.AlarmCode",this.$route.query.id)

    if(this.$route.query.id){
      this.findObjInArrCamera(true,this.$route.query.id,'GangHuaLu')
    }
    

  },
  beforeUnmount() {
    if (this.websocket) {
      this.websocket.close();
      this.websocket = null;
    }
    // 组件销毁前清除定时器  
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  },
  unmounted() {
    // 清除定时器
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    if (this.debouncedSubmitForm) {
      this.debouncedSubmitForm.cancel();
    }
  },
  created() {
    this.debouncedSubmitForm = _.debounce(this.findObjInArrOptimizationNo, 300); // 300 毫秒是延迟时间 

  },
  methods: {
    getStr(data) {
      let match = data.match(/mm(.*)/);
      if (match && match.length > 1) {
        let result = match[1];
        return result
      }
      return data
    },
    // handleClick(tab, event) {
    //   console.log(tab, event)
    // },
    getTaskListweb() {
      let att = []
      this.svgLists.forEach(element => {
        if (element.type === 'ParamValue') {
          att.push(element.id)
        }

      });
      this.getParameterByLayoutCodeFun(att)
    },
    getTaskListInformation(data, item) {
      return new Promise((resolve, reject) => {
        let arr = [
          {
            "lineName": data
          },
        ]

        getInProductionOrderRequest(arr)
          .then((res) => {
            if (res.code === '0' && res.data) {
              let dataList = res.data || []
              this.animeItems = dataList || []
              let lineName = this.animeItems?.[0]?.lineName || ''
              let dataListOrder = this.animeItems?.[0]?.orderList || []
              if (dataListOrder.length > 0) {
                let newArr = dataListOrder.map(obj => ({
                  ...obj, // 展开当前对象以保留所有现有属性  
                  LineBodyName: lineName // 添加新的 LineBodyName 字段，并给它一个默认值  
                }));
                this.selectedOrder = newArr
                this.JobOrderNameTitle = item || '优化包'
                this.showModal = true;
              }
            }
            resolve(res);
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    getParameterByLayoutCodeFun(data) {
      return new Promise((resolve, reject) => {
        const _this = this;
        getParameterByLayoutCode(data)
          .then((res) => {
            let datas = res.data
            let arrt = []
            let mapping = this.svgLists.forEach(x => {
              datas.forEach(v => {
                if (x.id === v.LAYOUTCODE) {
                  x.parameterlist = v.PARAMETERLIST
                  x.svgData = v.PARAMETERLIST
                }
              })
            })
            _this.svgItems2Show = mapping
            resolve(res);

          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    closeModal() {
      this.showModal = false; // 关闭模态框  
      this.selectedOrder = []
    },
    tableData() {
      return this.moreList.filter((item, index) => index < this.queryParams.pageNum * this.queryParams.pageSize && index >= this.queryParams.pageSize * (this.queryParams.pageNum - 1));
    },
    formatMoney(row, column, cellValue) {
      // 使用 toFixed() 方法保留两位小数
      return Number.isFinite(+cellValue) && +cellValue.toString().includes(".") ? Number(cellValue).toFixed(2) : cellValue;
    },
    getTypeUnit(text, value) {
      // 定义一个包含单位和其对应关键字的映射对象
      const unitsMap = {
        速度: "min/s",
        时间: "s", // 注意：这里使用'PM'可能不是通用的时间单位，可能需要根据实际情况调整
        片: "片",
        风压: "Pa",
        温度: "°C",
        吹风距离: "min/s", // 注意：吹风距离通常不用m/s表示距离，这里可能是个特例或错误
        厚度: "mm",
        版面: "m",
        转速: "r/s",
        压力: "kPa", // 注意：'kpa'通常写作'kPa'
      };

      // 遍历映射对象，检查文本中是否包含某个关键字
      for (const key in unitsMap) {
        if (text.includes(key)) {
          return this.getFormattedNumber(value) + unitsMap[key];
        }
      }
      // 如果没有找到匹配的关键字，则返回原始值
      return value;
    },
    getFormattedNumber(data) {
      return Number.isFinite(+data) && +data.toString().includes(".") ? Number(data).toFixed(2) : data ? data : 0 || 0;
    },
    handlerData() {
      this.startTime = new Date().getTime(); // 获取触发轮询时的时间
      this.inquireData(); // 调用轮询接口,开始进行轮询
    },
    seeMore() {
      if (this.Commtype === 'LiPianCang') {
        this.mykeys = false
      } else {
        this.moreVisible = true
      }
    },
    // 文字溢出处理
    textDisplay(data) {
      return data && data.length > 10 ? data.substring(0, 10) + "..." : data || "";
    },
    // 阻止右键点击
    disableContextMenu(event) {
      event.preventDefault();
    },
    //关闭更多
    handleCloseMore() {
      this.moreVisible = false;
    },
    openFullScreenDialog() {
      this.isFullScreen = !this.isFullScreen;
      bus.emit("kanno", this.isFullScreen);
    },

    handleClose() {
      this.mykey = false;
      this.TextMore = false;
      this.shipinList = [];
      this.isFullScreen = false;
      this.activeTabIndex = 1
      clearTimeout(this.timer);
    },
    findObjInArrCamera(data, id, type) {
       console.log(data, id, type, "设备信息、摄像头");
       console.log('adfs',data); // true
       console.log('adfs_id',id); // HS-JB-HSGH-07-00-GHL-001
       console.log('adfs_type',type);  // GangHuaLu
       console.log(this.Commtype, "this.Commtype");
       
      this.Commtype = type;
      // 理片、穿梭  
      if (type === 'LiPianCang') {
        this.cleavage(id, data)
      } else if (type === 'YuanPianChuangSuoCang') {
        this.Originalfilm(id, data)
      }else if(type === 'LiTiCang'){
        this.OriginalfilmII(id, data)  
      }else {
        this.getVideoList(id, data);
      }
    },
    // 原片
    Originalfilm(id, status) {
      return new Promise((resolve, reject) => {
        let p = {
          machineName: id,
        };

        CameraAndParameterList(p)
          .then((res) => {
            let dataList = res?.data || {};
            let resData = dataList.cameraList || [];
            this.aliasName = dataList.aliasName || "";
            this.machineName = dataList.machineName || "";
            this.getOriginalValue();
            this.getItoy(resData.length);
            if (resData.length > 0) this.playerOptions.cameraIndexList = resData || [];
            this.cameraDialogStatus = resData.length > 0
            this.camerTitle = resData[0]?.CAMERADESC || "";
            this.mykey = status;

            this.$nextTick(() => {
              let element = this.$el.querySelector('.dialog_tiles_left');
              if (element) {
                let height = element.offsetHeight;
                this.camerraHeight = height;
              }
            });
          })
          .catch((error) => {
            reject(error);
          });
      });
    },

    OriginalfilmII(id, status) {

      return new Promise((resolve, reject) => {
        let p = {
          machineName: id,
        };

        CameraAndParameterList(p)
          .then((res) => {
            let dataList = res?.data || {};
            let resData = dataList.cameraList || [];
            this.aliasName = dataList.aliasName || "";
            this.machineName = dataList.machineName || "";
            this.getOriginalValueII();
            this.getItoy(resData.length);
            if (resData.length > 0) this.playerOptions.cameraIndexList = resData || [];
            this.cameraDialogStatus = resData.length > 0
            this.camerTitle = resData[0]?.CAMERADESC || "";
            this.mykey = status;

            this.$nextTick(() => {
              let element = this.$el.querySelector('.dialog_tiles_left');
              if (element) {
                let height = element.offsetHeight;
                this.camerraHeight = height;
              }
            });
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    // 其他设备
    cleavage(id, status) {
      return new Promise((resolve, reject) => {
        let p = {
          machineName: id,
        };

        CameraAndParameterList(p)
          .then((res) => {
            let dataList = res?.data || {};
            let resData = dataList.cameraList || [];
            this.aliasName = dataList.aliasName || "";
            this.machineName = dataList.machineName || "";
            this.getcleavageValue(this.activeTabIndex);
            this.getItoy(resData.length);
            if (resData.length > 0) this.playerOptions.cameraIndexList = resData || [];
            this.cameraDialogStatus = resData.length > 0
            this.camerTitle = resData[0]?.CAMERADESC || "";
            this.mykey = status;

            this.$nextTick(() => {
              let element = this.$el.querySelector('.dialog_tiles_left');
              if (element) {
                let height = element.offsetHeight;
                this.camerraHeight = height;
              }
            });
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    getOriginalValue() {
      return new Promise((resolve, reject) => {
        let p = {
          rackEmpty: false,
          position_empty: true,
          isOriginal: true
        }
        getGlassInracksData(p)
          .then((res) => {
            if (res.code === '0') {
              this.shipinList = res?.data || []
            }

          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    getOriginalValueII() {
      return new Promise((resolve, reject) => {
       
        getgetLkBoxInfo()
          .then((res) => {
            if (res.code === '0') {
              this.shipinList = res?.data || []
            }

          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    getcleavageValue(data) {
      return new Promise((resolve, reject) => {
        let obj = {
          machineName: this.machineName,
          layerId: data
        }
        getLPCData(obj)
          .then((res) => {
            if (res.code === '0') {
              this.count = res?.data?.count || {};
              let dataList = res?.data?.records || [];
              this.shipinList = dataList;
            }
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    findObjInArrOptimizationNo(data, id, item) {
      // console.log(data, id, "任务单");
      this.getTaskListInformation(id, item)
    },
    findObjInArrStocker(data, id) {
      // console.log(data, id, "暂存");
      this.dialogVisible = {
        title: "详情",
        visible: data,
      };
      this.emchineData = id;
      this.getEmachineDeatil(id);
    },

    findObjInArrRailAGV(data, id) {
      // console.log(data, id, "小车");
      // this.drawTrajectoryVisible.visible = true
    },
    init(data = 0) {
      getLayout()
        .then((res) => {
          this.svgLists = JSON.parse(res.data[data].LAYOUT)
          this.factoryName = res.data[data].FACTORYNAME;
        })
        .catch((error) => {
        });
    },
    getHeight() {
      return document.body.clientHeight;
    },
    getBoxViewportSize() {
      return useStore().app.colorStyle === 'light' ? '0 0 16300 9750' : '0 0 65000 12000'
    },
    getCanvasWidthDefault() {
      return useStore().app.colorStyle === 'light' ? 1630 : 65000
    },
    getCanvasHigthDefault() {
      return useStore().app.colorStyle === 'light' ? 975 : 12000
    },
    getcanvasHeightValue() {
      return useStore().app.colorStyle === 'light' ? 1950 : this.getHeight()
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
    websocketonopen() {
      // this.stopWs = false;
      // this.reconnectAttempts = 0;
      //连接建立之后执行send方法发送数据
    },
    websocketonerror() {
      console.log("WebSocket", `连接异常[onerror]...`);
    },
    websocketonmessage(value) {
      //数据接收
      let jsonData = JSON.parse(value.data);
      // data代表的是设备参数信息
      if (isNotEmpty(jsonData.data)) {
        this.socketDeviceMessage = jsonData.data;
        this.parseDeviceMessage();
      }
      // MES发过来的消息
      else if (isNotEmpty(jsonData.Message)) {
        // debugger
        this.socketMESMessage = Object.assign({}, jsonData.Message.Header, jsonData.Message.Body);
        this.parseMESMessage();
      }
    },
    websocketsend(Data) {
      //数据发送
      this.websocket.send(Data);
    },
    websocketclose(e) {
      // if (this.reconnectAttempts === 0) {
      //   console.log(`连接断开[onclose]...`);
      // }
      // if (!this.stopWs) {
      //   this.handleReconnect();
      // }
    },
    // handleReconnect() {
    //   if (this.reconnectAttempts < this.maxReconnectAttempts) {
    //     this.reconnectAttempts++;
    //     console.log("WebSocket", `尝试重连...${this.reconnectAttempts}`);
    //     setTimeout(() => {
    //       this.init();
    //     }, this.reconnectInterval);
    //   } else {
    //     console.log(`最大重连失败，终止重连:`);
    //   }
    // },
    getCamera() {
      let p = {
        "queryName": "GetCameraConfig",
        "versionCode": "V0001"
      }
      getParameterList(p).then(res => {
        if (res.code === '0') {
          let resData = res.data[0] || {};
          this.playerOptions.appkey = resData.Appkey || '';
          this.playerOptions.ip = resData.IP || '';
          this.playerOptions.port = +resData.Port || '';
          this.playerOptions.secret = resData.Secret || '';
        }

      })
    },
    parseMESMessage() {
      if (this.svgLists.length > 0 && isNotEmpty(this.socketMESMessage)) {
        let status = this.socketMESMessage.MESSAGENAME === "StorageStateChanged" ? this.socketMESMessage.MACHINENAME : this.socketMESMessage.UNITNAME;
        let matchedSvg = this.svgLists.filter((svgItem) => isNotEmpty(svgItem.svgStateID) && svgItem.svgStateID === status);
        if (["ProcessStart", "GlassInByUnit"].includes(this.socketMESMessage.MESSAGENAME)) {
          const socketMESMessage = {
            UNITNAME: this.socketMESMessage.UNITNAME,
            LOTNAME: this.socketMESMessage.LOTNAME,
            SLOTNO: this.socketMESMessage.SLOTNO,
            PRODUCTIONORDERNAME: this.socketMESMessage.PRODUCTIONORDERNAME,
            BOXNO: this.socketMESMessage.BOXNO,
            OPTIMIZATIONNO: this.socketMESMessage.OPTIMIZATIONNO,
            WIDTH: this.socketMESMessage.WIDTH,
            HEIGHT: this.socketMESMessage.HEIGHT,
            THICKNESS: this.socketMESMessage.THICKNESS,
            TYPE: this.socketMESMessage.TYPE,
            EVENTUSER: this.socketMESMessage.EVENTUSER,
            OPERATIONUSERID: this.socketMESMessage.OPERATIONUSERID,
            WORKGROUP: this.socketMESMessage.WORKGROUP,
            WORKGROUPCODE: this.socketMESMessage.WORKGROUPCODE,
            HEADERPID: this.socketMESMessage.HEADERPID,
            NOTE: this.socketMESMessage.NOTE,
          };
          const lines = [];
          for (const key in socketMESMessage) {
            if (socketMESMessage.hasOwnProperty(key) && this.labelMap[key]) {
              lines.push(`${this.getLabel(key)}: ${socketMESMessage[key]}`);
            }
          }
          const str = lines.join(";"); // 使用分号和换行符作为分隔符
          this.useList = str;
        }
        // 应该只有一个满足
        if (matchedSvg.length > 0) {
          matchedSvg[0].mesData = this.socketMESMessage;
        }
      }
    },
    parseDeviceMessage() { },
    svgItemMouseover(svgItem, event) { },
    svgItemMouseleave(svgItem, event) {
      // let style = this.$refs.tipsContainer.style;
      // style.visibility = "hidden";
    },
    // 获取设备摄像机ID，运行参数列表
    getVideoList(id, status) {
      return new Promise((resolve, reject) => {
        let p = {
          machineName: id,
        };

        CameraAndParameterList(p)
          .then((res) => {
            let dataList = res?.data || {};
            let resData = dataList.cameraList || [];
            this.aliasName = dataList.aliasName || "";
            this.machineName = dataList.machineName || "";
            this.pointcodeList = dataList?.parameterList || [];
            if (this.pointcodeList.length > 12) {
              // 显示更多按钮
              this.TextMore = true;
            }
            if (this.pointcodeList.length > 0) {
              // 接口
              this.getParameterValue(p, this.pointcodeList);
            }
            if (Array.from(this.pointcodeList).length === 0 && Array.from(resData).length === 0) {
              ElMessage.warning(this.languageRegion === 'zh-cn' ? "该设备暂未配置参数和摄像头信息" : "Parameters and camera information are not configured for the device");
              return;
            }
            this.getItoy(resData.length);
            if (resData.length > 0) this.playerOptions.cameraIndexList = resData || [];
            this.cameraDialogStatus = resData.length > 0
            this.camerTitle = resData[0]?.CAMERADESC || "";
            this.mykey = status;

            this.$nextTick(() => {
              let element = this.$el.querySelector('.dialog_tiles_left');
              if (element) {
                let height = element.offsetHeight;
                this.camerraHeight = height;
              }
            });
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    getParameterValue(p, data) {
      return new Promise((resolve, reject) => {
        let p = {
          machineName: this.machineName,
        };

        getIotSingleMachineParameterValue(p)
          .then((res) => {
            if (res.data.error_msg === "token Expired") {
              this.shipinList = data.slice(0, 12) || [];
            } else {
              let dataList = res.data?.property_data || [];
              let dataArray = Object.keys(dataList).map((key) => ({ POINTCODE: key, ...dataList[key] }));
              let mergedData = data.map((item) => ({
                ...item, // 保留原始对象中的属性
                value: dataArray[0][item.POINTCODE]?.value || 0, // 从 data 对象中获取对应的 value
              }));
              this.shipinList = mergedData.slice(0, 12) || [];
              this.moreList = mergedData.sort((a, b) => b.value - a.value) || [];
              this.total = this.moreList.length;
              resolve(res);
            }
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    inquireData() {
      let p = {
        machineName: this.machineName,
      };
      clearTimeout(this.timer); // 清除定时器
      // 超过30分钟则停止轮询
      if (new Date().getTime() - this.startTime > 30 * 60 * 1000) {
        clearTimeout(this.timer);
        return;
      }
      // 5s一次, 轮询中
      this.timer = setTimeout(() => {
        this.inquireData(); // 调用轮询
      }, 5000);
      this.getParameterValue(p, this.pointcodeList);
    },
    getItoy(data) {
      switch (data) {
        case 0:
        case 1:
          this.layout = "1x1";
          break;
        case 2:
          this.layout = "1x2";
          break;
        case 3:
        case 4:
          this.layout = "2x2";
          break;
        case 5:
        case 6:
          this.layout = "1+5";
          break;
      }
    },
    // 截取方法
    getBeforeOrAfterLastDash(str, after = false) {
      // 找到最后一个'-'的位置
      const lastIndex = str.lastIndexOf("-");

      // 如果没有'-'，则根据after的值决定返回原字符串或空字符串
      if (lastIndex === -1) {
        return after ? "" : str; // 如果要获取之后的数据但找不到'-'，则返回空字符串；否则返回原字符串
      }

      // 如果要获取之后的数据，则从lastIndex+1开始到字符串末尾
      if (after) {
        return str.slice(lastIndex + 1);
      }
      // 如果要获取之前的数据，则从字符串开头到lastIndex
      return str.slice(0, lastIndex);
    },
    // 暂存仓 - 弹框
    getEmachineDeatil(data) {
      const before = this.getBeforeOrAfterLastDash(data);
      const after = this.getBeforeOrAfterLastDash(data, true);
      let p = {
        machineName: before,
        zoneName: after,
      };

      storageInfo(p).then((res) => {
        this.CoordinateData = res.data || {};
        let dataList = res.data?.list || [];
        this.arrList = dataList || [];
      });
    },
    // handleCloseDrawTrajectory(data){
    //   this.drawTrajectoryVisible.visible = data
    // },
    cancels(data) {
      this.dialogVisible.visible = data;
      this.arrList = [];
      this.CoordinateData = {};
    },
    getLabel(key) {
      return this.labelMap[key] || ""; // 如果找不到映射，则返回空字符串
    },
    // 刷新
    refresh(data) {
      this.getEmachineDeatil(data);
    },
    handleCloses(data) {
      this.dialogVisible.visible = data;
      this.arrList = [];
      this.CoordinateData = {};
    },
  },
};
</script>

<style lang="less">
@import "./index.scss";

.el-notification {
  --el-notification-width: 600px;
}

.moreDialog_cls .el-dialog__body {
  height: 100% !important;
}

.moreDialog_cls .el-dialog__header {
  background-color: var(--dialog-light-bg)
}

.GlassInformation_process_dialog .el-dialog__header {
  background-color: var(--dialog-light-bg)
}

.drawer_tag_cls {
  position: fixed;
  left: 0;
  bottom: 5%;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
  flex-wrap: wrap;
  // background-color: #91d8c2;
  border-radius: 1%;
  // transition: width 0.3s ease-in-out; /* 平滑过渡效果 */
  transition: max-height 0.3s ease-out;
  // background-color: wheat;
  width: 50%;
  // height: 600px;
  z-index: 999;

  .drawer_tag_cls_icon {
    position: absolute;
    right: -24px;
    top: 50%;
    z-index: 9999;
    overflow: hidden;
    font-size: 22px;
    cursor: pointer;
    color: #97eff1;
    // transition: max-height 0.3s ease-out;
    max-height: 1000px;

    /* 初始设置一个很大的值 */
    .collapsed {
      max-height: 0;
      /* 收起时设置为0 */
    }
  }

  .drawer_tag_cls_list {
    display: flex;
    align-items: center;
    // justify-content: space-between;
    // flex-wrap: wrap;
    width: 100%;
    // width: 500px;
    height: 50px;
    padding: 5px;
    // overflow-y: auto;
    // margin: 8px;

    .drawer_tag_cls_list_tag {
      display: flex;
      // justify-content: space-between;
      // flex-wrap: wrap;
      // width: 100%;
      height: 50px;
      margin: 5px 0 5px 0;
      color: #02cfbe;
      background-color: #0b3338;
      border: none;
      font-size: 18px;
      // margin: 5px;
      // padding: 5px;
    }
  }

  // flex-wrap: wrap;
}

.dialog_tiles_left {
  height: 47%;
  background: linear-gradient(#5bb3b5 2%, #434f65 50%);
  position: absolute;
  left: 6%;
  // position: relative;
  border-left: 2px solid #97eff1;
  border-right: 2px solid #97eff1;

  .more {
    position: absolute;
    left: 45%;
    top: 115px;
    color: white;
    font-size: 18px;
    font-weight: 600;
  }

  .goMore_cls {
    display: flex;
    position: absolute;
    margin: 3px;
    right: 0;
    bottom: 0;
    font-size: 16px;
    color: white;
  }

  .title_class_boder_top {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, #97eff1, #7b92a2);
    // border-bottom: 2px solid #6eb2ba;
  }

  .title_class_boder_middle {
    position: absolute;
    top: 50px;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, #97eff1, #7b92a2);
    // border-bottom: 2px solid #6eb2ba;
  }

  .title_class_boder_bottom {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, #97eff1, #7b92a2);
    // border-bottom: 2px solid #6eb2ba;
  }

  .messageListTitle {
    display: flex;
    color: #fff;
    justify-content: flex-start;
    align-items: center;
  }

  .messageListTitle_ul {
    position: relative;
    display: flex;
    justify-content: flex-start;
    flex-flow: wrap;
    list-style-type: none;
    /* 去除列表前的项目符号 */
    padding: 0;

    /* 去除默认的padding */
    li {
      width: 186px;
      height: 67px;

      div:nth-child(1) {
        margin: 33px 0 10px 0;
        color: #fff;
        font-size: 18px;
        font-weight: 600;
      }

      div:nth-child(2) {
        margin: 10px 0 10px 0;
        color: #5cbdb6;
        font-size: 18px;
        font-weight: 600;
      }
    }
  }

  .messageListTitle_ulX {
    position: relative;
    height: 379px;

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
}

.dialog_tiles_left .el-dialog__header {
  background-color: var(--dialog-tiles-left-color);
  // height: 51px;
}

@media screen and (min-width: 1000px) and (max-width: 1151px) {
  .dialog_tiles_left {
    width: 48%;

    height: 74%;
    background: linear-gradient(#5bb3b5 2%, #434f65 50%);
    position: absolute;
    left: 6%;
    // position: relative;
    border-left: 2px solid #97eff1;
    border-right: 2px solid #97eff1;

    .messageListTitle_ul {
      position: relative;
      display: flex;
      justify-content: flex-start;
      flex-flow: wrap;
      list-style-type: none;
      /* 去除列表前的项目符号 */
      padding: 0;

      /* 去除默认的padding */
      li {
        width: 146px;
        height: 67px;

        div:nth-child(1) {
          margin: 33px 0 10px 0;
          color: #fff;
          font-size: 18px;
          font-weight: 600;
        }

        div:nth-child(2) {
          margin: 10px 0 10px 0;
          color: #5cbdb6;
          font-size: 18px;
          font-weight: 600;
        }
      }
    }
  }
}



@media screen and (min-width: 1200px) and (max-width: 1251px) {
  .dialog_tiles_left {
    height: 64%;
    background: linear-gradient(#5bb3b5 2%, #434f65 50%);
    position: absolute;
    left: 6%;
    // position: relative;
    border-left: 2px solid #97eff1;
    border-right: 2px solid #97eff1;

    .messageListTitle_ul {
      position: relative;
      display: flex;
      justify-content: flex-start;
      flex-flow: wrap;
      list-style-type: none;
      /* 去除列表前的项目符号 */
      padding: 0;

      /* 去除默认的padding */
      li {
        width: 167px;
        height: 67px;

        div:nth-child(1) {
          margin: 33px 0 10px 0;
          color: #fff;
          font-size: 18px;
          font-weight: 600;
        }

        div:nth-child(2) {
          margin: 10px 0 10px 0;
          color: #5cbdb6;
          font-size: 18px;
          font-weight: 600;
        }
      }
    }
  }
}

@media screen and (min-width: 1300px) and (max-width: 1380px) {
  .dialog_tiles_left {
    height: 59%;
    background: linear-gradient(#5bb3b5 2%, #434f65 50%);
    position: absolute;
    left: 6%;
    // position: relative;
    border-left: 2px solid #97eff1;
    border-right: 2px solid #97eff1;

    .messageListTitle_ul {
      position: relative;
      display: flex;
      justify-content: flex-start;
      flex-flow: wrap;
      list-style-type: none;
      /* 去除列表前的项目符号 */
      padding: 0;

      /* 去除默认的padding */
      li {
        width: 186px;
        height: 67px;

        div:nth-child(1) {
          margin: 33px 0 10px 0;
          color: #fff;
          font-size: 18px;
          font-weight: 600;
        }

        div:nth-child(2) {
          margin: 10px 0 10px 0;
          color: #5cbdb6;
          font-size: 18px;
          font-weight: 600;
        }
      }
    }
  }
}

@media screen and (min-width: 1500px) and (max-width: 1518px) {
  .dialog_tiles_left {
    height: 59%;
    background: linear-gradient(#5bb3b5 2%, #434f65 50%);
    position: absolute;
    left: 6%;
    // position: relative;
    border-left: 2px solid #97eff1;
    border-right: 2px solid #97eff1;

    .messageListTitle_ul {
      position: relative;
      display: flex;
      justify-content: flex-start;
      flex-flow: wrap;
      list-style-type: none;
      /* 去除列表前的项目符号 */
      padding: 0;

      /* 去除默认的padding */
      li {
        width: 186px;
        height: 67px;

        div:nth-child(1) {
          margin: 33px 0 10px 0;
          color: #fff;
          font-size: 18px;
          font-weight: 600;
        }

        div:nth-child(2) {
          margin: 10px 0 10px 0;
          color: #5cbdb6;
          font-size: 18px;
          font-weight: 600;
        }
      }
    }
  }
}

@media screen and (min-width: 1900px) and (max-width: 2050px) {
  .dialog_tiles_left {
    height: 47%;
    background: linear-gradient(#5bb3b5 2%, #434f65 50%);
    position: absolute;
    left: 6%;
    // position: relative;
    border-left: 2px solid #97eff1;
    border-right: 2px solid #97eff1;

    .messageListTitle_ul {
      position: relative;
      display: flex;
      justify-content: flex-start;
      flex-flow: wrap;
      list-style-type: none;
      /* 去除列表前的项目符号 */
      padding: 0;

      /* 去除默认的padding */
      li {
        width: 201px;
        height: 67px;

        div:nth-child(1) {
          margin: 33px 0 10px 0;
          color: #fff;
          font-size: 18px;
          font-weight: 600;
        }

        div:nth-child(2) {
          margin: 10px 0 10px 0;
          color: #5cbdb6;
          font-size: 18px;
          font-weight: 600;
        }
      }
    }
  }
}

@media screen and (min-width: 2100px) and (max-width: 3840px) {
  .dialog_tiles_left {
    height: 59%;
    background: linear-gradient(#5bb3b5 2%, #434f65 50%);
    position: absolute;
    left: 6%;
    // position: relative;
    border-left: 2px solid #97eff1;
    border-right: 2px solid #97eff1;

    .messageListTitle_ul {
      position: relative;
      display: flex;
      justify-content: flex-start;
      flex-flow: wrap;
      list-style-type: none;
      /* 去除列表前的项目符号 */
      padding: 0;

      /* 去除默认的padding */
      li {
        width: 201px;
        height: 67px;

        div:nth-child(1) {
          margin: 33px 0 10px 0;
          color: #fff;
          font-size: 18px;
          font-weight: 600;
        }

        div:nth-child(2) {
          margin: 10px 0 10px 0;
          color: #5cbdb6;
          font-size: 18px;
          font-weight: 600;
        }
      }
    }
  }
}


.dialog_tiles_right {
  z-index: 9999;
  // position: relative;
  height: 66%;
  position: absolute;
  right: 6%;
  top: 0%;
  bottom: 30%;
  // opacity: var(--cammer-dialog-opacity);
  background-color: var(--cammer-dialog-color) !important;
  // border: 2px solid #97eff1;
  // border-left: 2px solid #97eff1;

  .title_class_boder_top {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, #97eff1, #7b92a2);
    border-bottom: 2px solid #6eb2ba;
  }

  .title_class_boder_middle {
    position: absolute;
    top: 50px;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, #97eff1, #7b92a2);
    border-bottom: 2px solid #6eb2ba;
  }

  .title_class_boder_bottom {
    position: absolute;
    bottom: 19px;
    left: -16px;
    width: 104%;
    height: 2px;
    background: linear-gradient(to right, #97eff1, #7b92a2);
  }

  .messageListTitle_right {
    display: flex;
    color: #fff;
    justify-content: flex-start;
    align-items: center;
  }
}

@media screen and (min-width: 1000px) and (max-width: 1151px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 40%;
    height: 74%;
    position: absolute;
    right: 2%;
    top: 0%;
    // border: 2px solid #97eff1;
  }
}

@media screen and (min-width: 1200px) and (max-width: 1231px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 40%;
    height: 53%;
    position: absolute;
    right: 6%;
    top: 0%;
    // border: 2px solid #97eff1;
  }
}

@media screen and (min-width: 1232px) and (max-width: 1243px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 37%;
    height: 64%;
    position: absolute;
    right: 9%;
    top: 0%;
    // border: 2px solid #97eff1;
  }
}

@media screen and (min-width: 1300px) and (max-width: 1380px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 36%;
    height: 59%;
    position: absolute;
    right: 10%;
    top: 0%;
    // border: 2px solid #97eff1;
  }
}

@media screen and(min-width: 1500px) and (max-width: 1518px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 32%;
    height: 59%;
    position: absolute;
    right: 14%;
    top: 0%;
    // border: 2px solid #97eff1;
  }
}

@media screen and(min-width: 1700px) and (max-width: 1710px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 32%;
    height: 48%;
    position: absolute;
    right: 14%;
    top: 0%;
    // border: 2px solid #97eff1;
  }
}

@media screen and(min-width: 1790px) and (max-width: 1841px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 32%;
    height: 48%;
    position: absolute;
    right: 14%;
    top: 0%;
    // border: 2px solid #97eff1;
  }
}

@media screen and(min-width: 1900px) and (max-width: 2050px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 31%;
    height: 47.5%;
    position: absolute;
    right: 16%;
    top: 0%;
    // border: 2px solid #97eff1;
  }
}

@media screen and(min-width: 2100px) and (max-width: 3840px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 40%;
    height: 59%;
    position: absolute;
    right: 4%;
    top: 13%;
    // border: 2px solid #97eff1;
  }
}

@media screen and(min-width: 5000px) and (max-width: 5780px) {

  .dialog_tiles_right {
    z-index: 9999;
    width: 40%;
    height: 47%;
    position: absolute;
    right: 4%;
    top: 0%;
    // border: 2px solid #97eff1;
  }
}



.trigger2 {
  // z-index: 4500;
  position: absolute;
  left: -12px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  align-items: center;
  width: 85%;
  height: 71px;
  background: #205d54;
  box-shadow: inset 0px 0px 20px 0px rgba(58, 69, 82, 0.33);
  border-radius: 2px;

  .span_cls {
    position: absolute;
    top: 11px;
    right: 2px;
    width: 2px;
    height: 40px;
    background-color: var(--trigger2-left-border-color)
  }

  .trigger2_top {
    margin-left: 10px;
    margin-top: 5px;
    margin-right: 29px;
    display: flex;

    // justify-content: center;
    // align-items: center;
    .green {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-left: 25px;
      margin-right: 10px;
      background-color: #008000;
      color: white;
      width: 22px;
      height: 20px;
    }

    .red {
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #ff0000;
      color: white;
      margin-left: 10px;
      margin-right: 10px;
      width: 22px;
      height: 20px;
    }

    .blue {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-left: 19px;
      margin-right: 10px;
      background-color: #0000ff;
      color: white;
      width: 22px;
      height: 20px;
    }

    .yellow {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-left: 10px;
      margin-right: 10px;
      background-color: #ffff00;
      color: black;
      width: 22px;
      height: 20px;
    }

    .orange {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-left: 15px;
      margin-right: 10px;
      background-color: #ba7131;
      color: black;
      width: 22px;
      height: 20px;
    }
  }

  .trigger2_bottom {
    margin-right: 23px;
    display: flex;
    margin-left: 3px;
    width: 100%;

    // justify-content: center;
    // align-items: center;
    .text-1 {
      display: flex;
      justify-content: center;
      align-items: center;
      color: var(--table--bg);
      font-size: 11px;
      width: 31px;
      height: 30px;
      // margin-left: 16px;
      // margin-right: 10px;
    }

    .text-2 {
      display: flex;
      justify-content: center;
      align-items: center;
      color: var(--table--bg);
      font-size: 11px;
      // margin-left: 10px;
      // margin-right: 10px;
      width: 43px;
      height: 30px;
    }

    .text-3 {
      display: flex;
      justify-content: center;
      align-items: center;
      color: var(--table--bg);
      font-size: 11px;
      // margin-left: 11px;
      width: 31px;
      height: 30px;
    }

    .text-4 {
      display: flex;
      justify-content: center;
      align-items: center;
      color: var(--table--bg);
      font-size: 11px;
      // margin-left: 18px;
      width: 31px;
      height: 30px;
    }

    .text-5 {
      display: flex;
      justify-content: center;
      align-items: center;
      color: var(--table--bg);
      font-size: 11px;
      // margin-left: 18px;
      width: 31px;
      height: 30px;
    }
  }
}

.container {
  // z-index: 4300;
  position: fixed;
  width: 300px;
  // height: 200px;
}

.trigger {
  position: fixed;
  left: 0;
  width: 9px;
  height: 71px;
  // padding: 10px;
  // background-color: #5eead4;
  display: flex;
  justify-content: center;
  align-items: center;

  // text-align: center;
  // margin-bottom: 10px;
  .el-icon {
    color: var(--table--bg);
    margin-top: 5px;
    margin-left: 3px
  }
}

.trigger_icon {
  position: fixed;
  bottom: -1%;
  width: 9px;
  height: 71px;
  // padding: 10px;
  // background-color: #5eead4;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;

  .el-icon {
    color: var(--table--bg);
    margin-top: 5px;
    margin-left: 3px
  }

  // text-align: center;
  // margin-bottom: 10px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.1s;
}

.fade-enter,
.fade-leave-to

/* .fade-leave-active below version 2.1.8 */
  {
  opacity: 0;
}

.layoutName .el-input__wrapper {
  background-color: rgba(87, 93, 111, 0) !important;
  border: 1px solid rgba(87, 93, 111, 0.5) !important;
  box-shadow: none;
}

.layoutName .el-input__wrapper>input {
  color: #fff;
  height: 40px;
  font-size: 16px;
}

// .el-input__wrapper.is-focus {
//   border: 1px solid rgba(87,93,111,0.5) !important;
//   box-shadow: none;
// }

#components-fab-dashboard-layout .el-select__wrapper {
  box-shadow: 0 0 0 1px rgba(87, 93, 111, 0.5) inset;
}

#components-fab-dashboard-layout .el-collapse {
  --el-collapse-border-color: transparent !important;
  --el-collapse-header-bg-color: #575d6f !important;
}

#components-fab-dashboard-layout .el-collapse-item__wrap {
  background-color: transparent !important;
}

#components-fab-dashboard-layout .el-collapse-item__header {
  margin-bottom: 2px;
  color: #ffffff;
}

#components-fab-dashboard-layout .dashboard {
  //background-image: linear-gradient(270deg, rgba(16, 19, 28, 0.54) 0%, rgba(12, 14, 21, 0.54) 100%);
  //border: 1px solid rgba(38, 36, 57, 1);
  background-image: url("../../assets/fabLayout/layoutDashboardBg1.png");
  background-size: 100% 100%;
  height: 120px;
  width: 832px;
  margin: 10px;
}

#components-fab-dashboard-layout .dashboardItem {
  background-image: url("../../assets/fabLayout/layoutDashboardBg2.png");
  background-size: 100% 100%;
  height: 40px;
}

#components-fab-dashboard-layout .centerContain::-webkit-scrollbar {
  display: none;
}

#components-fab-dashboard-layout .rightNav::-webkit-scrollbar {
  display: none;
}
</style>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="less">
:deep(.el-dialog.is-fullscreen) {
  --el-dialog-width: 100%;
  --el-dialog-margin-top: 0;
  height: 100%;
  margin-bottom: 0;
  /* overflow: auto; */
  position: absolute;
  top: 50px;
  left: 0;
}

.layoutName {
  position: fixed;
  left: 420px;
  z-index: 999;
  width: 200px;
}

.exportPNG {
  left: 20px;
}

.exportSVG {
  left: 120px;
}

.factoryName {
  left: 220px;
  width: 150px;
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
  right: 450px;
  width: 32px;
  border-radius: 50%;
  padding: 8px;
  min-width: auto;
  height: 32px !important;
}

.canvasPlus {
  right: 400px;
  width: 32px;
  border-radius: 50%;
  padding: 8px;
  min-width: auto;
  height: 32px !important;
}

:deep(aside) {
  padding: 8px 4px 8px 10px;
}

#components-fab-dashboard-layout {
  background: #040404;
}

#components-fab-dashboard-layout .el-header {
  background: #0a111c;
  color: rgb(0, 0, 0);
  z-index: 2;
  box-shadow: 1px 1px 5px #ddd;
}

#components-fab-dashboard-layout .el-aside {
  background: #0a111c;
  color: rgb(167, 164, 164);
}

#components-fab-dashboard-layout .itemLabel {
  color: #31d4a2;
  align-items: center;
  font-size: 12px;
  margin-left: 5px;
  height: 100%;
}

#components-fab-dashboard-layout .itemLabelValue {
  color: #fff;
  align-items: center;
  font-size: 12px;
  margin-right: 5px;
  height: 100%;
}

.pageMain {
  position: relative;
  overflow: auto;
  background-color: var(--dashboard-color) !important;

}

.pageMain_bg {
  background-size: cover;
  background-image: url('../../../src/assets/images/supervisory_control.png');
}

.leftNav {
  min-width: unset !important;
  max-width: unset !important;
  width: 260px !important;
  z-index: 1;
  overflow: auto;
}

.centerContain {
  // background: white;
  // background-image: linear-gradient(90deg, rgba(241, 243, 244, 1) 10%, transparent 0), linear-gradient(rgba(241, 243, 244, 1) 10%, transparent 0);
  background-size: 10px 10px;
  overflow: auto !important;
  transition: all 0.3s;
  z-index: 111;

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

  .centerContain_right {
    position: absolute;
    left: 0;
    top: 54%;
    color: white;
    font-size: 20px;
    z-index: 9999;
  }
}

.rightNav {
  min-width: unset !important;
  max-width: unset !important;
  width: 300px !important;
  z-index: 1;
  overflow: auto;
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
  border: 1px solid #0cf;
  cursor: nwse-resize;
}

.resize-left-bottom {
  height: 10px;
  width: 10px;
  background-color: white;
  border: 1px solid #0cf;
  cursor: nesw-resize;
}

.resize-right-top {
  height: 10px;
  width: 10px;
  background-color: white;
  border: 1px solid #0cf;
  cursor: nesw-resize;
}

.resize-right-bottom {
  height: 10px;
  width: 10px;
  background-color: white;
  border: 1px solid #0cf;
  cursor: nwse-resize;
}

.topo-layer-view-selected {
  outline: 10px solid #0cf;
  outline-offset: 20px;
}

.mainCanvas {
  position: absolute;
  top: -12%;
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

.grid-container {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  align-items: center;
  // display: grid;
  // grid-template-columns: repeat(2, 1fr); /* 创建两列 */
  // grid-gap: 10px; /* 格子之间的间隙 */
}

:deep(.drawer_tag_cls_list .el-tag__content) {
  display: flex;
  width: 100%;
}

.grid-item {
  width: 47%;
  height: 288px;
  margin: 5px;
  border: 1px solid black;
  /* 格子的边框 */
  display: flex;
  /* 使格子内容居中（如果需要） */
  justify-content: center;
  /* 水平居中 */
  align-items: center;

  /* 垂直居中 */
  img {
    width: 100%;
    height: 100%;
    background-size: auto;
    background-position: center;
    background-repeat: no-repeat;
  }
}

.test-box {
  position: absolute;
  left: 20%;
  top: 50%;
  width: 550px;
  height: 50px;
  background: #0b3338;
  font-family: PingFangSC-Regular;
  font-size: 20px;
  color: #00cfbe;
  text-align: center;
  line-height: 25.6px;
  font-weight: 400;
  overflow: hidden;

  .test-block {
    width: 100%;
    height: 100%;
    line-height: 50px;
    transition: all 0.5s ease-in-out;
  }
}

// .live-anime-container {
//   position: fixed;
//   left: 0;
//   bottom: 3%;
//   display: flex;
//   flex-direction: column;
//   width: 800px;
//   padding: 0;
//   /* 移除默认的padding，以防影响布局 */
// }

// .live-anime {
//   display: flex;
//   align-items: center;
//   width: 100%;
//   height: 50px;
//   background-color: #0b3338;
//   border-radius: 2px 2px 0 0;
//   margin: 15px 0;
//   /* 修改margin以适应垂直堆叠 */
//   color: #00cfbe;
//   padding: 10px;
//   overflow: hidden;
//   /* 防止文本溢出 */
//   white-space: nowrap;
//   /* 防止文本换行 */
// }

// .live-anime0 {
//   animation: liveAnime0 4s infinite steps(2);
// }

// .live-anime1 {
//   animation: liveAnime1 3s infinite steps(1);
// }

// .live-anime2 {
//   animation: liveAnime2 5s infinite steps(2);
// }

// @keyframes liveAnime0 {
//   0% {
//     width: 40%;
//   }

//   50% {
//     width: 8cm;
//   }

//   100% {
//     width: 90%;
//   }
// }

// @keyframes liveAnime1 {
//   0% {
//     width: 30%;
//   }

//   50% {
//     width: 50%;
//   }

//   100% {
//     width: 90%;
//   }
// }

// @keyframes liveAnime2 {
//   0% {
//     width: 20%;
//   }

//   50% {
//     width: 70%;
//   }

//   100% {
//     width: 100%;
//   }
// }

.notifications-container {
  /* 您可以为容器添加一些样式，比如宽度、最大高度和滚动条 */
  display: flex;
  position: fixed;
  bottom: -19px;
  max-height: 1000px;
  /* 示例：限制通知列表的高度 */
  width: 100%;
  overflow-x: auto;
  /* 如果内容超出高度，则显示滚动条 */
  padding: 10px;
  /* 可选：为容器内部添加一些内边距 */
  z-index: 9999;
}

.messageBox {
  height: 100%;
  width: 32%;
  border: 1px solid #00cfbe;
  margin: 5px;
  padding: 5px;
  border-radius: 10px;
  box-shadow: -2px -2px 10px #00cfbe;
  background-color: var(--optimization-bg-color);
  z-index: 9999;
  opacity: 1;
  margin-bottom: 10px;
  /* 在每个消息通知之间添加间距 */

  /* 确保初始时消息框是可见的 */
  // transform: translateY(0); /* 初始位置在底部 */
  .title {
    display: flex;
    justify-content: space-between;
    color: var(--optimization-text-color);
    // margin-bottom: 20px;
  }

  .content_ms {
    position: relative;
    line-height: 30px;

    .reason {
      width: 100%;
      color: var(--optimization-text-color);
      // border: 1px solid red;
      // overflow: hidden; //文本溢出隐藏超出部分
      white-space: nowrap; //不换行
      text-overflow: ellipsis; //溢出部分省略号显示
      display: inline-block; //将span变成行内快
    }
  }

  .footer {
    margin-top: 30px;
  }

  .footer div:first-child {
    margin-bottom: 10px;
  }

  .footer div:nth-child(2) {
    float: right;
  }
}

// 在屏幕宽度在600px到900px之间时，该样式将被应用 */
@media screen and (min-width: 1300px) and (max-width: 1600px) {
  .messageBox {
    width: 16%;
  }
}

@media screen and (min-width: 1700px) and (max-width: 1920px) {
  .messageBox {
    width: 14%;
  }
}

@media screen and (min-width: 1200px) and (max-width: 1280px) {
  .messageBox {
    width: 37%;
  }
}

@media screen and (min-width: 1000px) and (max-width: 1100px) {
  .messageBox {
    width: 42%;

  }
}

.isShow {
  display: block;
}

.toggle-button {
  position: absolute;
  right: 10px;
  bottom: -17px;
  transform: translateY(-50%);
  z-index: 9999;
  font-size: 27px;
  color: #00CFBE;

}

.toggle-top-button {
  position: absolute;
  /* 或其他适当的定位方式 */
  top: 0;
  right: -11px;
  /* 可根据需要调整 */
  transform: translateY(-50%);
  /* 垂直居中 */
  /* 其他样式，如背景、边框、字体大小等 */
  z-index: 9999;
  font-size: 12px;
  // background-color: white;
  color: #00CFBE;

}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-right-enter,
.slide-right-leave-to

/* .slide-right-leave-active 在 Vue 2.1.8+ */
  {
  opacity: 0;
  transform: translateX(-10%);
  transform-origin: right;
  /* 动画从右边开始 */
}

/* 您的样式，包括模态框的样式 */
.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: white;
  padding: 20px;
  border: 1px solid #ccc;
  z-index: 1000;
  /* 确保模态框在其他内容之上 */
}

.GlassInformation_cls {
  color: var(--txt-color);
}

.GlassInformation_process_cls {
  color: #01c3b4;
}

.tabsClass2 {
  .tab-pane-scrollable {
    position: relative;
    height: 342px;

    /* 确保内边距和边框不会增加元素的总高度 */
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

    .tab-content {
      max-height: 300px;
      /* 设置内容区域的最大高度 */
      overflow-y: auto;
      /* 当内容超出时，允许垂直滚动 */
      padding: 10px 10px 10px 0;
      /* 可选，为内容区域添加内边距 */
      box-sizing: border-box;

      table {
        // height: 400px; /* 设置固定高度 */
        // overflow-y: auto; /* 允许垂直滚动 */
        width: 100%;
        // height: 257px;
        margin: 0 auto;
        // position: relative;
        border-collapse: collapse;
      }

      td {
        text-align: center;
        border: 1px solid #ddd;
        padding: 8px;
        color: #f9f9f9;
      }

      tr {
        height: 10px;
      }

      th {
        border: 1px solid #ddd;
        width: 33%;
        padding: 8px;
        background-color: #f2f2f2;
      }

    }

  }

  // max-width: 800px; /* 可选，设置容器的最大宽度 */
  .flex-container {
    display: flex;
    flex-wrap: wrap;
    /* 允许子元素换行 */
    justify-content: center;
    /* 水平居中 */
    align-items: center;
    /* 垂直居中（如果子元素高度不一致，可能需要调整） */
    padding: 10px;
  }

  .flex-item {
    background-color: #f0f0f0;
    border: 1px solid #ccc;
    padding: 20px;
    margin: 10px;
    flex: 1 1 200px;
    /* 子元素的最小宽度为200px，且可以伸缩 */
    text-align: center;
  }

  .el-tabs__item {
    font-size: 12px;
    /* 修改标签项的字号 */
    font-weight: bold;
    /* 修改标签项的字体粗细 */
    color: white;
    background-color: var(--tabs-bg-color);
    width: 110px;
    height: 31px;
    margin: 0 5px 0 0;
    text-align: center;
    padding: 0 5px 0 5px;
    cursor: default;
  }

  .el-tabs__item.is-active {
    background-color: #4b5163;
    color: #01b5a7;
    border-bottom: 1px solid;
  }

  .el-tabs__item:hover {
    color: var(--tabs-hover-color);

    cursor: pointer;
  }

  .el-tabs__nav-wrap::after {
    position: static !important;
  }

  .el-tabs__active-bar {
    background-color: transparent !important;
  }
}

/* 这个类可以应用于 el-tab-pane 以设置其内容区域的最大高度和滚动行为 */
.tab-contents {
  // max-height: 367px;
  /* 设置内容区域的最大高度 */
  overflow-y: auto;
  /* 当内容超出时，允许垂直滚动 */
  padding: 10px;
  /* 可选，为内容区域添加内边距 */
  box-sizing: border-box;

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


  table {
    // height: 400px; /* 设置固定高度 */
    // overflow-y: auto; /* 允许垂直滚动 */
    width: 100%;
    // height: 257px;
    margin: 0 auto;
    // position: relative;
    border-collapse: collapse;
  }

  td {
    text-align: center;
    border: 1px solid #ddd;
    padding: 8px;
    color: #f9f9f9;
  }

  tr {
    height: 10px;
  }

  th {
    border: 1px solid #ddd;
    // width: 33%;
    padding: 8px;
    background-color: #f2f2f2;
  }

}

.right_bottom_text {
  position: absolute;
  right: 0;
  bottom: 0;
  height: 31px;
  color: white;
}

.Custom_cls_table {
  position: absolute;
  top: 50%;
  left: 50%;
  /* 如果也需要水平居中 */
  transform: translate(-50%, -50%);
}
</style>