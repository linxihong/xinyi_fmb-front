<template>

  <div class="cammer_dialog_cls" :style="{ 'height': camerraHeight + 'px' }">
    <div v-if="cameraDialogStatus">
      <div class="playText_cls_top">
         <div id="playWnd" class="playWnd" />
      </div>
    </div>
    <div v-else class="noCamera_cls" :style="{ 'height': camerraHeight + 'px' }">
      尚未配置摄像头信息
    </div>
  </div>
</template>

<script>
// 声明公用变量
let oWebControl = null;
let initCount = 0;
let pubKey = "";
import { ElMessage } from "element-plus";
import bus from "@/utils/mitt";
export default {
  /**
   * index :当前组件所属页面 设备管理 为空 ||实时监控 realTime
   * type : 回放 || 直播
   * code : 监控点编号 监控设备页面String || 实时监控 Array
   * time 回放时间 暂时废弃
   */
  props: ["playerOptions", "mykey", "layout", "moreVisible", 'camerraHeight','cameraDialogStatus','showModal'],
  data() {
    return {
      screenWidth: null,
      screenHeight: '',
      swfWidth: 600,
      swfHeight: 760,
      playText: "",
      carrmeLeft: null,
      carrmeTop: null,
      widthS: null,
    };
  },

  created() { 
       bus.on("kanno", (val) => {
        if (val) {
          oWebControl.JS_HideWnd();
        } else {
          oWebControl.JS_ShowWnd();
        }  
        // _this.dialogVisible = val;
      });
  },
  computed: {
    // showDialog() {
    //   console.log(this.playerOptions?.cameraIndexList?.length !== 0,'----------------');
      
    //   return this.playerOptions?.cameraIndexList?.length !== 0
    // }
  },
  mounted() {
    if (this.playerOptions?.cameraIndexList && this.playerOptions.cameraIndexList.length !== 0) {
      this.initPlugin(); // 初始化video界面
    }
    // this.getHeightFun()

    window.addEventListener("resize", this.SetDocOffset);
    this.screenWidth = window.screen.width

    window.onresize = () => {
      return (() => {
        this.screenWidth = document.body.clientWidth
      })()
    }
  },
  unmounted() {
    // 组件销毁后
    this.destoryWnd();
    window.removeEventListener("resize", this.SetDocOffset);
    // window.removeEventListener('resize', this.handleResize);
  },
  beforeUnmount() {
    this.destoryWnd();
  },
  watch: {
    screenWidth: {
      handler: function (val) {
        this.updateDimensions(val)
      },
      deep: true,
      immediate: true,

    },
    mykey: {
      // 双向数据绑定的value
      handler: function (newVal, oldVal) {
        // console.log(newVal,oldVal,'--------------------');
        if (!newVal) {
          if (this.cameraDialogStatus) {
            oWebControl.JS_HideWnd(); // 先让窗口隐藏，规避可能的插件窗口滞后于浏览器消失问题
            oWebControl.JS_RequestInterface({
              funcName: "destroyWnd",
            }); // 销毁当前播放的视频
            oWebControl.JS_Disconnect(); // 断开与插件服务连接
            oWebControl = null;
          }
        } else {
          if (this.playerOptions?.cameraIndexList && this.playerOptions.cameraIndexList.length !== 0) {
            this.initPlugin();
          } else {
            if (this.cameraDialogStatus) {
              oWebControl.JS_HideWnd(); // 先让窗口隐藏，规避可能的插件窗口滞后于浏览器消失问题
              oWebControl.JS_RequestInterface({
                funcName: "destroyWnd",
              }); // 销毁当前播放的视频
              oWebControl.JS_Disconnect(); // 断开与插件服务连接
              oWebControl = null;
            } else {
              oWebControl = null;
            }
            // debugger

          }
        }
      },
      deep: true,
      immediate: true,
    },
    moreVisible: {
      handler: function (newVal, oldVal) {
        if (newVal) {
          oWebControl.JS_HideWnd();
        } else {
          oWebControl.JS_ShowWnd();
        }
      },
      deep: true,
      // immediate: true,
    },
    showModal: {
      handler: function (newVal, oldVal) {
        if (newVal) {
          oWebControl.JS_HideWnd();
        } else {
          oWebControl.JS_ShowWnd();
        }
      },
      deep: true,
      // immediate: true,
    },
  },

  methods: {
    updateDimensions(val) {
      console.log(val, 'valval');
       
      // 带鱼屏 3840*1080
      const screenWidthHandlers = {
        swfHeight: {
          1363: 370, 1366: 370, 1343: 370, 1340: 370,
          1093: 369, 1070: 369, 1067: 369,
          1242: 366, 1219: 366, 1216: 366,
          1518: 412, 1495: 412, 1492: 412,
          1708: 372, 1684: 372, 1681: 372,
          1798: 402, 1795: 402, 1821: 402,
          1920: 440,
          1901: 440,
          2026: 442, 2023: 442, 2049: 442,
          2114: 620,
          2133: 620,
          2381: 690,
          2400: 690,
          2560: 740, 2541: 740,
          2706: 750, 2732: 750,
          2861: 830, 2880: 830,
          3821: 926, 3840: 926,
          5760: 1330
          // 3840:
        },
        swfWidth: {
          1363: 475, 1366: 475, 1343: 475, 1340: 475,
          1093: 424, 1070: 424, 1067: 424,
          1242: 444, 1219: 444, 1216: 444,
          1518: 474, 1495: 474, 1492: 474,
          1708: 534, 1684: 534, 1681: 534,
          1798: 574, 1795: 574, 1821: 574,
          1920: 562,
          1901: 562,
          2026: 605, 2023: 605, 2049: 605,
          2114: 835,
          2133: 835,
          2381: 950,
          2400: 950,
          2560: 1010, 2541: 1010,
          2706: 1080, 2732: 1080,
          2861: 1140, 2880: 1140,
          3821: 1520, 3840: 1520,
          5760: 2280
        },
        carrmeLeft: {
          1363: -10, 1366: -10, 1343: -10, 1340: -10,
          1093: -10, 1070: -10, 1067: -10,
          1242: -10, 1219: -10, 1216: -10,
          1518: -10, 1495: -10, 1492: -10,
          1708: -13, 1684: -13, 1681: -13,
          1798: -13, 1795: -13, 1821: -13,
          1920: -13,
          1901: -13,
          2026: -13, 2023: -13, 2049: -13,
          2114: -13,
          2133: -13,
          2381: -13,
          2400: -13,
          2560: -13, 2541: -13,
          2706: -13, 2732: -13,
          2861: -13, 2880: -13,
          3821: -13, 3840: -13,
          5760: -13
        },
        carrmeTop: {
          1363: -30, 1366: -30, 1343: -30, 1340: -30,
          1093: -30, 1070: -30, 1067: -30,
          1242: -30, 1219: -30, 1216: -30,
          1518: -30, 1495: -30, 1492: -30,
          1708: -30, 1684: -30, 1681: -30,
          1798: -30, 1795: -30, 1821: -30,
          1920: -30,
          1901: -30,
          2026: -30, 2023: -30, 2049: -30,
          2114: -30,
          2133: -30,
          2381: -30,
          2400: -30,
          2560: -30, 2541: -30,
          2706: -30, 2732: -30,
          2861: -30, 2880: -30,
          3821: -30, 3840: -30,
          5760: -30
        }
      };
      if(!val){
        this.swfHeight = screenWidthHandlers.swfHeight[val] 
        this.swfWidth = screenWidthHandlers.swfWidth[val] 
        this.carrmeLeft = screenWidthHandlers.carrmeLeft[val]
        this.carrmeTop = screenWidthHandlers.carrmeTop[val]
      }else{
        this.swfHeight =  600;
        this.swfWidth =  760;
        this.carrmeLeft = -9;
        this.carrmeTop = -20;
      
      }
      console.log("this.swfHeight",this.swfHeight)
      // 设置 swfHeight  
    // this.swfHeight = screenWidthHandlers.swfHeight[val] || 600;
     
  

    //   // 设置 swfWidth  
    //this.swfWidth = screenWidthHandlers.swfWidth[val] || 760;
    


      // 设置 carrmeLeft  
      //this.carrmeLeft = screenWidthHandlers.carrmeLeft[val] || -9;

      // 设置 carrmeTop  
      //this.carrmeTop = screenWidthHandlers.carrmeTop[val] || -20;
      
    },
    // 下载插件
    frontDownload() {
      let a = document.createElement("a"); // 创建一个<a></a>标签
      a.href = "http://10.98.2.86:31099/VideoWebPlugin.exe"; // 给a标签的href属性值加上地址，注意，这里是绝对路径，不用加 点.
      a.download = "VideoWebPlugin.exe"; // 设置下载文件文件名，这里加上.xlsx指定文件类型，pdf文件就指定.fpd即可
      a.style.display = "none"; // 障眼法藏起来a标签
      document.body.appendChild(a); // 将a标签追加到文档对象中
      a.click(); // 模拟点击了a标签，会触发a标签的href的读取，浏览器就会自动下载了
      a.remove(); // 一次性的，用完就删除a标签
    },
    initPlugin() {
      let that = this;
      let falgDown = localStorage.getItem('plug_in')
      if (!falgDown) {
        oWebControl?.oOptions.cbConnectError()
      }
      if (this.playerOptions?.cameraIndexList && this.playerOptions.cameraIndexList.length !== 0) {
        oWebControl = new window.WebControl({
          szPluginContainer: "playWnd",
          iServicePortStart: 15900,
          iServicePortEnd: 15900,
          szClassId: "23BF3B0A-2C56-4D97-9C03-0CB103AA8F11", // 用于IE10使用ActiveX的clsid
          cbConnectSuccess() {
            console.log("创建WebControl实例成功");
            oWebControl
              .JS_StartService("window", {
                // WebControl实例创建成功后需要启动服务
                dllPath: "./VideoPluginConnect.dll", // 值"./VideoPluginConnect.dll"写死
              })
              .then(
                () => {
                  localStorage.setItem('plug_in', true)
                  // // 启动插件服务成功
                  oWebControl.JS_SetWindowControlCallback({
                    // 设置消息回调
                    cbIntegrationCallBack: that.cbIntegrationCallBack,
                  });
                  oWebControl.JS_CreateWnd("playWnd", that.swfWidth, that.swfHeight, { bEmbed: true }).then(() => {
                    //JS_CreateWnd创建视频播放窗口，宽高可设定
                    oWebControl.JS_SetDocOffset({
                      left: -9,
                      top: 0,
                    }); // 更新插件窗口位置
                    oWebControl.JS_Resize(that.swfWidth, that.swfHeight);
                    setTimeout(() => {
                      // that.startPreview(that.playerOptions.cameraIndexCodeasd)
                      that.initBtnClicked(); // 创建播放实例成功后初始化
                    }, 1000);
                  });
                },

                () => {
                  // 启动插件服务失败
                }
              )
              .catch((err) => {
                // 启动插件服务失败
                console.log(err, '启动插件服务失败');

              });
          },
          // 创建WebControl实例失败
          cbConnectError: function () {
            that.oWebControl = null;
            // alert('插件未启动，正在尝试启动，请稍候...')
            // that.$message.warning("插件未启动，正在尝试启动，请稍候...");
            // 程序未启动时执行error函数，采用wakeup来启动程序
            window.WebControl.JS_WakeUp("VideoWebPlugin://");
            initCount++;
            if (initCount < 3) {
              setTimeout(function () {
                that.initPlugin();
              }, 3000);
            } else {
              ElMessage({
                message: "插件启动失败，请检查插件是否安装！",
                type: "warning",
              });
              if (initCount == 3) {
                that.frontDownload(); //未安装安装包执行下载安装
                localStorage.setItem('plug_in', true)

              }
            }
            // console.log(oWebControl, "oWebControl");
          },
          cbConnectClose: function (bNormalClose) {
            // 异常断开：bNormalClose = false
            // JS_Disconnect正常断开：bNormalClose = true
            console.log(bNormalClose, "异常断开");
            that.oWebControl.JS_HideWnd(); // 先让窗口隐藏，规避可能的插件窗口滞后于浏览器消失问题
            that.oWebControl.JS_RequestInterface({
              funcName: "destroyWnd",
            }); // 销毁当前播放的视频
            that.oWebControl.JS_Disconnect(); // 断开与插件服务连接
            that.oWebControl = null;
            // that.oWebControl = null;

          },

        });
      }
    },
    // 初始化
    requestInterface(value) {
      oWebControl.JS_RequestInterface(JSON.parse(value)).then(function (oData) {
        // console.log(oData);
        // this.showCBInfo(JSON.stringify(oData ? oData.responseMsg : ""));
      });
    },
    //视频预览功能
    startPreview(data) {
      let that = this;
      // var cameraIndexCode = that.cameraIndexCodes;     //获取输入的监控点编号值，必填
      var streamMode = 0; //主子码流标识：0-主码流，1-子码流
      var transMode = 1; //传输协议：0-UDP，1-TCP
      var gpuMode = 0; //是否启用GPU硬解，0-不启用，1-启用
      var wndId = -1; //播放窗口序号（在2x2以上布局下可指定播放窗口）

      // cameraIndexCode = cameraIndexCode.replace(/(^\s*)/g, "");

      that.stopAllPreview();

      setTimeout(() => {
        let listArr = [];
        if (data && data.length > 0) {
          for (let i = 0; i < Math.min(data.length, 6); i++) {
            const cameraIndexCode = data[i].CAMERAID;
            listArr.push({
              cameraIndexCode: cameraIndexCode, // 监控点编号
              streamMode: streamMode, // 主子码流标识
              transMode: transMode, // 传输协议
              gpuMode: gpuMode, // 是否开启GPU硬解
              wndId: i + 1, // 可指定播放窗口，从1开始
            });
          }

          oWebControl
            .JS_RequestInterface({
              funcName: "startMultiPreviewByCameraIndexCode",
              argument: {
                list: listArr,
              },
            })
            .then(function (oData) {
              oWebControl.JS_Resize(that.swfWidth, that.swfHeight); // 初始化后resize一次，规避firefox下首次显示窗口后插件窗口未与DIV窗口重合问题
              // that.initBtnClicked()
            })
            .catch((err) => {
              console.log(err);
            });
        }
      }, 2000);
    },
    //停止全部预览
    stopAllPreview() {
      // debugger
      oWebControl
        .JS_RequestInterface({
          funcName: "stopAllPreview",
        })
        .catch((err) => {
          console.log(err);
        });
    },
    // 获取公钥
    getPubKey(callback) {
      oWebControl
        .JS_RequestInterface({
          funcName: "getRSAPubKey",
          argument: JSON.stringify({
            keyLength: 1024,
          }),
        })
        .then(function (oData) {
          // console.log(oData);
          if (oData.responseMsg.data) {
            pubKey = oData.responseMsg.data;
            callback();
          }
        });
    },
    // 设置窗口控制回调
    setCallbacks() {
      oWebControl.JS_SetWindowControlCallback({
        cbIntegrationCallBack: this.cbIntegrationCallBack(),
      });
    },
    // 显示接口返回的消息及插件回调信息
    showCBInfo(szInfo, type) {
      if (type === "error") {
        szInfo = "<div style='color: red;'>" + dateFormat(new Date(), "yyyy-MM-dd hh:mm:ss") + " " + szInfo + "</div>";
      } else {
        szInfo = "<div>" + dateFormat(new Date(), "yyyy-MM-dd hh:mm:ss") + " " + szInfo + "</div>";
      }
      $("#cbInfo").html(szInfo + $("#cbInfo").html());
    },

    initBtnClicked() {
      // debugger
      let that = this;
      let appkey = that.playerOptions.appkey; // 综合安防管理平台提供的appkey，必填
      let secret = that.playerOptions.secret; // 综合安防管理平台提供的secret，必填
      let ip = that.playerOptions.ip; //综合安防管理平台IP地址，必填
      let playMode = 0; //初始播放模式：0-预览，1-回放
      let port = that.playerOptions.port; //综合安防管理平台端口，若启用HTTPS协议，默认443
      let snapDir = "D:\\SnapDir"; //抓图存储路径
      let videoDir = "D:\\VideoDir"; //紧急录像或录像剪辑存储路径
      let layout = "1x4"; //playMode指定模式的布局
      let enableHTTPS = 1; //是否启用HTTPS协议与综合安防管理平台交互，这里总是填1
      // let encryptedFields = "secret"; //加密字段，默认加密领域为secret
      let showToolbar = 1; //是否显示工具栏，0-不显示，非0-显示
      let showSmart = 0; //是否显示智能信息（如配置移动侦测后画面上的线框），0-不显示，非0-显示
      let buttonIDs = "256,257,258"; //自定义工具条按钮
      oWebControl
        .JS_RequestInterface({
          funcName: "init",
          argument: JSON.stringify({
            appkey: appkey, //API网关提供的appkey
            secret: secret, //API网关提供的secret
            ip: ip, //API网关IP地址
            playMode: playMode, //播放模式（决定显示预览还是回放界面）
            port: port, //端口
            snapDir: snapDir, //抓图存储路径
            videoDir: videoDir, //紧急录像或录像剪辑存储路径
            layout: this.layout, //布局
            enableHTTPS: enableHTTPS, //是否启用HTTPS协议
            // encryptedFields: encryptedFields,          //加密字段
            showToolbar: showToolbar, //是否显示工具栏
            showSmart: showSmart, //是否显示智能信息
            buttonIDs: buttonIDs,
          }),
        })
        .then(function (oData) {
          // console.log(oData, "oDataoDataoDataoDataoDataoDataoDataoDataoDataoDataoData");
          oWebControl.JS_Resize(that.playWndWidths, that.playWndHeights); // 初始化后resize一次，规避firefox下首次显示窗口后插件窗口未与DIV窗口重合问题
          that.startPreview(that.playerOptions.cameraIndexList);
        });
    },

    playFn() {
      let cameraIndexCode = this.playerOptions.cameraIndexList;
      (""); //获取输入的监控点编号值，必填
      let streamMode = 0; //主子码流标识：0-主码流，1-子码流
      let transMode = 1; //传输协议：0-UDP，1-TCP
      let gpuMode = 0; //是否启用GPU硬解，0-不启用，1-启用
      let wndId = -1; //播放窗口序号（在2x2以上布局下可指定播放窗口）
      cameraIndexCode = cameraIndexCode.replace(/(^\s*)/g, "");
      cameraIndexCode = cameraIndexCode.replace(/(\s*$)/g, "");

      let params = {
        argument: {
          cameraIndexCode: cameraIndexCode, //监控点编号
          streamMode: streamMode, //主子码流标识
          transMode: transMode, //传输协议
          gpuMode: gpuMode, //是否开启GPU硬解
          wndId: wndId, //可指定播放窗口
        },

        funcName: "startPreview",
      };

      let param = JSON.stringify(params);

      //删除字符串中的回车换行
      param = param.replace(/(\s*)/g, "");
      // 执行预览
      this.requestInterface(param);
    },
    // 插件窗口销毁
    destoryWnd() {
      if (oWebControl != null) {
        oWebControl.JS_HideWnd(); // 先让窗口隐藏，规避可能的插件窗口滞后于浏览器消失问题
        oWebControl.JS_RequestInterface({
          funcName: "destroyWnd",
        }); // 销毁当前播放的视频
        oWebControl.JS_Disconnect(); // 断开与插件服务连接
      }
    },
    SetDocOffset() {
      if (oWebControl != null) {
        oWebControl.JS_Resize(this.swfWidth, this.swfHeight);
      }
    },
    // 格式化时间
    dateFormat(oDate, fmt) {
      let o = {
        "M+": oDate.getMonth() + 1, //月份
        "d+": oDate.getDate(), //日
        "h+": oDate.getHours(), //小时
        "m+": oDate.getMinutes(), //分
        "s+": oDate.getSeconds(), //秒
        "q+": Math.floor((oDate.getMonth() + 3) / 3), //季度
        S: oDate.getMilliseconds(), //毫秒
      };
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, (oDate.getFullYear() + "").substr(4 - RegExp.$1.length));
      }
      for (let k in o) {
        if (new RegExp("(" + k + ")").test(fmt)) {
          fmt = fmt.replace(RegExp.$1, RegExp.$1.length == 1 ? o[k] : ("00" + o[k]).substr(("" + o[k]).length));
        }
      }
      return fmt;
    },
  },
};
</script>

<style lang="scss" scoped>
.root-haikang-video {
  .playWnd {
    width: 100%;
    height: 100%;
  }
}

.playText_cls_top {
  display: flex;
  width: 100%;
  height: 100%;

  .playText_cls_midder {
    display: flex;
    justify-content: center;
    align-items: center;
    color: azure;
    width: 100%;
    height: 100%;
  }
}

.cammer_dialog_cls {
  position: absolute;
  left: 0;
  top: -126px;
  width: 100%;
  font-size: 22px;
  color: var(--table--bg);
  background-color:transparent;
  // opacity: var(--cammer-dialog-opacity);

}

.noCamera_cls {
  display: flex;
  justify-content: center;
  align-items: center;
  border: 2px solid #97eff1;
}
</style>
