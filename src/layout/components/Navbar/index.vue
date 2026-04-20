<template>
  <div class="navbar" :style="containerStyle()">
    <div class="navbar-left">
      <!-- width: 463px; height: 64px -->
      <!-- <span class="appTitle">ziFMB</span>
      <div class="top-left-logo">
        <img src="@/assets/images/XYG.png" style="width: 75px" alt="" />
      </div> -->
      <!-- <div class="top-left-split" v-if="menuMode === 'horizontal'">
        <svg-icon icon-class="top_left" style="color: #4b525b" width="230px" height="40px"></svg-icon>
      </div> -->
      <!--菜单上下结构时显示-->
      <div class="top-left-menu" v-if="menuMode === 'horizontal'">
        <img src="@/assets/images/顶部标识@2x.png" class="img_class" alt="" />
        <!--        <Sidebar />-->
        <Menu />
      </div>
    </div>
    <div class="navbar-right">
      <FabLayoutTool />

      <Time />
      <svg-icon icon-class="separator" width="12px" height="28px" style="transform: scaleY(3); margin: 5px"></svg-icon>
      <el-tooltip class="box-item" effect="dark" :content="$t('label.DeviceAlarm')" placement="bottom">
        <Alarm />
      </el-tooltip>
      <lang-select style="margin-right: 5px" />&nbsp;&nbsp;
      <!-- <el-dropdown @command="handleCommand">
        <span class="el-dropdown-link">
          <svg width="19" height="25" viewBox="0 0 33 30" :fill="app.colorStyle === 'light' ? '#1c82e8' : '#00CFBE'"
            xmlns="http://www.w3.org/2000/svg" style="margin: 5px 10px 0 0; cursor: pointer">
            <path
              d="M12.3 28.385L6.59999 22.685C6.39102 22.4748 6.27373 22.1904 6.27373 21.894C6.27373 21.5976 6.39102 21.3132 6.59999 21.103L12.138 15.565C12.3493 15.3655 12.63 15.2562 12.9205 15.2602C13.2111 15.2643 13.4886 15.3814 13.6942 15.5868C13.8998 15.7921 14.0173 16.0695 14.0218 16.3601C14.0262 16.6506 13.9172 16.9315 13.718 17.143L10.018 20.843H20.846C22.7112 20.8427 24.4999 20.1017 25.8188 18.7828C27.1377 17.4639 27.8787 15.6752 27.879 13.81C27.879 13.5135 27.9968 13.2291 28.2064 13.0194C28.4161 12.8098 28.7005 12.692 28.997 12.692C29.2935 12.692 29.5779 12.8098 29.7875 13.0194C29.9972 13.2291 30.115 13.5135 30.115 13.81C30.115 16.2674 29.1389 18.6242 27.4015 20.362C25.664 22.0999 23.3074 23.0765 20.85 23.077H10.15L13.882 26.809C14.081 27.0208 14.1896 27.3018 14.1848 27.5923C14.18 27.8829 14.0622 28.1601 13.8563 28.3652C13.6504 28.5703 13.3727 28.6871 13.0822 28.6908C12.7916 28.6945 12.511 28.5848 12.3 28.385V28.385ZM2.43799 15.885C2.43786 14.6685 2.67735 13.4638 3.14281 12.3399C3.60826 11.2159 4.29054 10.1947 5.1507 9.33442C6.01087 8.47416 7.03206 7.79176 8.15596 7.32619C9.27986 6.86062 10.4845 6.62099 11.701 6.62099H22.401L18.672 2.89199C18.4726 2.68059 18.3635 2.39982 18.3677 2.10926C18.372 1.8187 18.4893 1.54124 18.6948 1.33577C18.9002 1.13029 19.1777 1.01298 19.4683 1.00873C19.7588 1.00447 20.0396 1.11362 20.251 1.31299L25.951 7.01299C26.159 7.22372 26.2758 7.50787 26.276 7.80399C26.2767 7.95076 26.2483 8.09622 26.1926 8.23198C26.1368 8.36774 26.0547 8.49112 25.951 8.59499L20.413 14.133C20.2027 14.3391 19.9196 14.4539 19.6252 14.4525C19.3307 14.4511 19.0487 14.3336 18.8404 14.1256C18.6321 13.9175 18.5142 13.6357 18.5125 13.3412C18.5107 13.0468 18.6252 12.7635 18.831 12.553L22.531 8.85299H11.701C9.83651 8.85379 8.04866 9.59501 6.73055 10.9137C5.41245 12.2323 4.67199 14.0205 4.67199 15.885C4.67199 16.1812 4.5543 16.4654 4.34483 16.6748C4.13535 16.8843 3.85124 17.002 3.55499 17.002C3.25874 17.002 2.97463 16.8843 2.76515 16.6748C2.55567 16.4654 2.43799 16.1812 2.43799 15.885V15.885Z"
              :fill="app.colorStyle === 'light' ? '#1c82e8' : '#00CFBE'"></path>
          </svg>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item v-for="(item, index) of themesLabel" :key="index" :command="item.value">
              <span>{{ getLanguageType(item.label) }}</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown> -->
      <!-- 布局选择 -->
      <!-- <el-dropdown
        popper-class="mode-select-popper"
        class="mode-select"
        @command="changeMenuMode"
      >
        <svg-icon icon-class="mode" width="22px" height="22px"/>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="(item,index) of naviModes"
              :key="index"
              :command="item.value"
            >
              <svg-icon
                :icon-class="menuMode === item.value?item.icon+'-select':item.icon+'-default'"
                :width="'20px'"
                :height="'20px'"
              ></svg-icon>
              <span>{{item.label}}</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown> -->
      <el-dropdown popper-class="navbar-user" @command="changeSysOpe">
        <div class="navbar-use-show">
          <svg-icon icon-class="head_pic" :width="'24px'" :height="'24px'"></svg-icon>
          <span class="userName">{{ name === '管理员' ? $t('label.Administrator') : name }}</span>
        </div>

        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="sop">
              <svg-icon icon-class="sys_sop" width="16px" height="16px"></svg-icon>
              <span>{{ $t('label.OperationManual') }}</span>
            </el-dropdown-item>
            <!-- <el-dropdown-item command="pwdDrawer">
              <svg-icon icon-class="modify_pwd" width="16px" height="16px"></svg-icon>
              <span>{{ $t('label.ChangePassword') }}</span>
            </el-dropdown-item> -->
            <el-dropdown-item command="logout">
              <svg-icon icon-class="logout" width="16px" height="16px"></svg-icon>
              <span>{{ $t('label.quit') }}</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <!--  修改密码的抽屉  -->

    <el-dialog v-model="pwdVisible" :title="$t('label.ChangePassword')" width="47%" @close="pwdVisible = false"
      @opened="pwdOpend" :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content: space-around">
          <el-form-item :label="$t('label.ChangePassword')" prop="pwd">
            <el-input show-password v-model="formData.pwd" :placeholder="$t('label.input') + $t('label.Password')"
              class="Navbar_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.ConfirmPassword')" prop="pwdConfirm">
            <el-input show-password v-model="formData.pwdConfirm"
              :placeholder="$t('label.input') + $t('label.ConfirmPassword')" class="Navbar_select_cls_dialog" />
          </el-form-item>
        </div>
      </el-form>

      <template #footer>
        <el-button @click="diaologcal" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="submitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>


    <el-dialog v-model="dialogVisibleDel.visible" :title="dialogVisibleDel.title" width="440" :top="dialogTop"
      :left="dialogLeft" :before-close="handleClose">
      <template #header>
        <div style="display: flex;align-items: center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" style="width: 20px;height: 20px;">
            <path fill="#F3A200 "
              d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896m0 192a58.432 58.432 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.432 58.432 0 0 0 512 256m0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4">
            </path>
          </svg>
          <span class="dialog_tip_cls">{{
            $t('label.Tips') }}</span>
        </div>
      </template>
      <div class="dialog_content_cls"> {{ app.language === 'zh-cn' ? '确定注销并退出系统吗？' : 'Are you sure to log out and exit the system?'}}</div>
      <template #footer>
        <div class="dialog-footer" style=" display: flex;justify-content: flex-end;margin-right: 20px;">
          <el-button @click="handleClose" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
            }}</el-button>
          <el-button type="primary" :class="app.colorStyle === 'light' ? 'dialog-btn-query' : 'ExitConfirmButton'"
            @click="submitFormDel">
            {{ $t('label.save') }}
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, reactive, ref, toRefs } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ElForm, ElMessageBox } from "element-plus";
import useStore from "@/store";
import Menu from "./Menu.vue";
import { useI18n } from 'vue-i18n'
// 组件依赖
import LangSelect from "@/components/LangSelect/index.vue";
import { changePssword, getRSAPublic } from "@/api/auth";
import { JSEncrypt } from "jsencrypt";
import Time from "@/layout/components/Navbar/Time.vue";
import FabLayoutTool from "@/layout/components/Navbar/FabLayoutTool.vue";
import Alarm from "@/layout/components/Navbar/Alarm.vue";
// 引入clearLocalStorageExcept函数  
import { clearLocalStorageExcept } from '../../../utils/localStorageUtil';
import bus from "@/utils/mitt";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
const { app, tagsView } = useStore();
const { t } = useI18n()
const router = useRouter();
const menuMode = computed(() => app.menuMode);
const formDataRef = ref(ElForm);

const theme = ref("dark");
const { proxy }: any = getCurrentInstance();
const state = reactive({
  dialogTop: "250px", // 距离顶部100像素
  dialogLeft: "200px",
  naviModes: [
    {
      value: "horizontal",
      label: "上下布局",
      icon: "top-bottom",
    },
    {
      value: "vertical",
      label: "左右布局",
      icon: "left-right",
    },
  ],
  themesLabel: [
    {
      value: "light",
      label:"LightColor",
    },
    {
      value: "dark",
      label:"DarkColor",
    },
  ],

  name: "" as any,
  pwdVisible: false,
  dialogVisibleDel: {
    title: "提示",
    visible: false,
  },
  formData: {
    pwd: "",
    pwdConfirm: "",
  },
  rules: {
    pwd: [{ required: true, message: "请输入密码", trigger: "blur" }],
    pwdConfirm: [
      { required: true, message: "请确认密码", trigger: "blur" },
      { validator: validatePassword, trigger: "blur" },
    ],
  },
  rsa: "",
});

const { naviModes, name, pwdVisible, formData, rules, rsa, dialogTop, dialogLeft, themesLabel, dialogVisibleDel } = toRefs(state);
onMounted(() => {
  state.name = localStorage.getItem("name") ? localStorage.getItem("name") : "";
  // /根据自己需要来监听对应的key
  window.addEventListener("setItemEvent", function (e) {
    if (e.key === "ThemeColor") {
      theme.value = e.newValue;
      app.colorStyle = theme.value;
    }
  });
});
const containerStyle = () => {
  return {
    margin: app.colorStyle === "dark" ? '5px 0 0 0' : '',
    height: app.colorStyle === "light" ? "40px" : "40px",
    backgroundColor: app.colorStyle === "light" ? '#eff0fd' : '#040404'
  };
};
const handleCommand = (type: string) => {
  //获取根元素并设置属性
  document.documentElement.setAttribute("data-theme", "dark" );
  // theme.value = type == "dark" ? "dark" : "light";
  app.colorStyle = 'dark';
  localStorage.setItem("ThemeColor", 'dark');
};
function getLanguageType(data) {
  return t(`label.${data}`) || data

}
function diaologcal() {
  state.pwdVisible = false
  bus.emit("kanno", state.pwdVisible);
}
function changeMenuMode(item: any) {
  app.changeMenuMode(item);
}
function changeSysOpe(item: any) {
  switch (item) {
    case "sop":
      downloadFile();
      break;
    case "pwdDrawer":
      state.pwdVisible = true;
      bus.emit("kanno", state.pwdVisible);
      break;
    case "logout":
      logout();
      break;
  }
}
// 下载
function downloadFile() {
  // const fileUrl = "https://cdn.bxwx.co/all/878309/74716/%E5%87%A1%E4%BA%BA%E4%BF%AE%E4%BB%99%E4%BC%A0%E5%85%A8%E6%96%87@71bxwx.com.txt"; // 文件的URL地址
  // const link = document.createElement("a");
  // link.href = fileUrl;
  // link.setAttribute("download", "图片");
  // link.click();
}
function validatePassword(rule: any, value: any, callback: any) {
  if (value != state.formData.pwd) {
    callback(new Error("密码输入不一致"));
  } else {
    callback();
  }
}
function pwdOpend() {
  state.formData = {
    pwd: "",
    pwdConfirm: "",
  };
  getRSAPublic()
    .then((res: any) => {
      state.rsa = res.data;
    })
    .catch(() => { });
}
function submitForm() {
  formDataRef.value.validate((valid: boolean) => {
    if (valid) {
      let encrypt = new JSEncrypt(); // 新建JSEncrypt对象
      encrypt.setPublicKey(state.rsa); // 设置公钥
      let encrypted = encrypt.encrypt(state.formData.pwd); // 对密码进行加密
      //@ts-ignore
      state.formData.pwd = encrypted;
      let params = {
        data: {
          pwd: state.formData.pwd,
        },
      };
      changePssword(params).then((res: any) => {
        proxy.$ElMessage.success(app.language === 'zh-cn' ? "修改密码成功" : 'Password changed successfully');
        state.pwdVisible = false;
      });
    } else {
      return false;
    }
  });
}
function logout() {
  state.dialogVisibleDel = {
    title: app.language === 'zh-cn' ? "提示" : 'Tips',
    visible: true,
  };
  bus.emit("kanno", state.dialogVisibleDel.visible);
  // let messageStr = app.language === 'zh-cn' ? '确定注销并退出系统吗？' : 'Are you sure to log out and exit the system?'
  // ElMessageBox.confirm(messageStr, t('label.Tips'), {
  //   confirmButtonText: t('label.save'),
  //   cancelButtonText: t('label.cancel'),
  //   type: "warning",
  //   cancelButtonClass: app.colorStyle === 'light' ? 'btnCancel_delete' : '',
  //   confirmButtonClass: app.colorStyle === 'light' ? 'btnConfirm_delete' : 'ExitConfirmButton',
  // }).then(() => {
  //   tagsView.delAllViews();
  //   // localStorage.clear();
  //   // 假设我们要保留的项的键名是 'itemToKeep'
  //   const itemToKeep = ['plug_in', 'language', 'ThemeColor']
  //   // 调用函数，删除除了plug_in之外的所有localStorage项  
  //   clearLocalStorageExcept(itemToKeep);
  //   // let url =  window.location.host === '10.98.2.86:31380' ? true : false
  //   // window.location.href = `https://iam${url ? 'sit' : ''}.xinyiglass.com${url ? ':33443':''}/idp/profile/OAUTH2/Redirect/GLO?redirctToUrl=${window.location.origin}/zimcs/login&redirectToLogin=true&entityId=${url ? 'IES': 'ies-oauth'}`;
  //   // localStorage.clear();
  //   router.push(`/login`);

  // });
}
function handleClose(){
  state.dialogVisibleDel.visible = false
  bus.emit("kanno", state.dialogVisibleDel.visible);
}

function submitFormDel(){
    // 假设我们要保留的项的键名是 'itemToKeep'
    const itemToKeep = ['plug_in', 'language', 'ThemeColor']
    // 调用函数，删除除了plug_in之外的所有localStorage项  
    clearLocalStorageExcept(itemToKeep);
    // 10.99.2.129
    let url =  window.location.host === '10.98.2.86:31380' ? true : false
    //window.location.href = `https://iam${url ? 'sit' : ''}.xinyiglass.com${url ? ':33443':''}/idp/profile/OAUTH2/Redirect/GLO?redirctToUrl=${window.location.origin}/zimcs/login&redirectToLogin=true&entityId=${url ? 'IES': 'ies-oauth'}`;

    window.location.href = 'https://iamsit.xinyiglass.com:33443/idp/oauth2/authorize?redirect_uri=http://10.99.2.129:31380/zimcs/TransitionPage&client_id=IES&response_type=code'
    // localStorage.clear();
    // localStorage.clear();
    router.push(`/login`);
}
</script>

<style lang="scss">
// 改变弹框按钮 颜色
.ExitConfirmButton {
  background: red;
  color: #fff !important;
}

.Navbar_select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
}

.navbar {
  width: 100%;
  padding: 0 15px;
  background: var(--bg1) !important;
  box-shadow: 0 2px 10px 0 rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: fixed;
  top: var(--top);
  left: 0;
  z-index: 1010;

  .appTitle {
    color: #fff;
    font-size: 22px;
  }

  .navbar-use-show {
    display: flex;
    align-items: center;
    cursor: pointer;

    .userName {
      margin-left: 7px;
      color: var(--txt-color) !important;
    }
  }

  @media screen and (min-width: 1000px) and (max-width: 1242px) {
    .userName {
      font-size: 7px;
      width: 39px;
    }
  }

  @media screen and (min-width: 1300px) and (max-width: 1366px) {
    .userName {
      font-size: 11px;
      width: 39px;
    }
  }

  .hamburger-container {
    cursor: pointer;
  }

  .navbar-left {
    // background-color: var(--bg1) !important;
    // z-index: 9999 ;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex: 7;

    .top-left-logo {
      margin-left: 16px;
      font-weight: bold;
      font-size: 20px;
    }

    .top-left-split {
      position: fixed;
    }

    .top-left-menu {
      display: flex;
      // flex: 1;
      margin-left: 12px;
      justify-content: center;
      align-items: center;
    }
  }

  .navbar-right {
    display: flex;
    align-items: center;
    justify-content: end;
    // width: 600px;
    flex: 3;
    height: 100%;

    .mode-select {
      cursor: pointer;
      margin: 0 10px;
    }
  }
}
</style>
<style lang="scss">
.navbar-user {
  .el-dropdown-menu {
    padding: 8px 0;

    .el-dropdown-menu__item {
      margin-bottom: 4px;

      svg {
        margin-right: 4px;
      }
    }
  }
}

.mode-select-popper {
  .el-dropdown-menu {
    padding: 8px 0;

    .el-dropdown-menu__item {
      margin-bottom: 4px;

      svg {
        margin-right: 4px;
      }
    }
  }
}

.img_class {
  width: 463px;
  height: 64px;
  // object-fit: cover;
}

@media screen and (min-width: 1000px) and (max-width: 1400px) {
  .img_class {
    width: 153px;
    height: 64px;
  }
}

@media screen and (min-width: 1920px) {
  .img_class {
    width: 483px;
    height: 64px;
  }
}

.dialog-btn-cancel,
.btnCancel_delete {
  background-image: linear-gradient(180deg, #FFFFFF 0%, #E0E6F2 100%);
  border: 1px solid #D0D4DF;
  box-shadow: inset 0 -2px 0 0 #D0D4DF;
  border-radius: 4px;
  color: var(--btnCancel-color) !important;
}

.dialog-btn-query,
.btnConfirm_delete {
  background-image: linear-gradient(180deg, #3399FF 0%, #0067CC 100%);
  box-shadow: inset 0 -2px 0 0 #00488F;
  border-radius: 4px;
}

.dialog_content_cls {
  text-align: center;
  color: var(--dialog-content-cls);
  font-size: 14px;
}

.dialog_tip_cls {
  font-size: 14px;
  color: var(--table--bg);
  text-align: left;
  line-height: 24px;
  margin-left: 5px;
  font-weight: bold;
}
</style>
