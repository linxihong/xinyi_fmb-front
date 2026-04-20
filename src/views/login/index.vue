<template>
  <div :class="app.colorStyle === 'light' ? 'login-container light-theme' : 'login-container'">
    <div class="login-wrap">
      <div class="login-title">
        <!-- <img src="@/assets/images/logo_2.svg" alt="" /> -->
        {{ $t('login.ProjectName') }}
      </div>
      <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" class="login-form" auto-complete="on"
        label-position="left">
        <el-form-item prop="account">
          <el-input ref="username" class="login-input" v-model="loginForm.account"
            :placeholder="$t('label.input') + $t('label.UserName')" name="username" type="text" tabindex="1"
            auto-complete="on" :prefix-icon="User" size="default" />
        </el-form-item>

        <el-form-item prop="pwd">
          <el-input ref="passwordRef" class="login-input" v-model="loginForm.pwd"
            :placeholder="$t('label.input') + $t('label.Password')" name="password" tabindex="2" auto-complete="on"
            :prefix-icon="Lock" @keyup.enter="handleLogin" show-password size="default" />
        </el-form-item>

        <div class="login-btn">
          <el-button size="default" type="primary" @click.prevent="handleLogin"
            :class="getButtonStyle(app.colorStyle, 'query')">{{ $t("login.login")
            }} </el-button>
        </div>
      </el-form>
      <a class="swtich_login"><span style="font-size: 12px;font-weight: bold;border-bottom: 2px solid #000000;"
          @click="goZhuYunLogin">{{ $t('label.SwitchBambooCloudAccountLogin') }} </span>&nbsp;&nbsp;</a>
    </div>
    <!--  切换语言  -->
    <div class="login-change-lang">
      <lang-select />
    </div>
  </div>
</template>

<script setup lang="ts">
import { getRSAPublic, loginApi } from "@/api/auth";
import { onMounted, reactive, ref, toRefs, watch, nextTick, getCurrentInstance } from "vue";
import { getLayout } from "@/api/fabLayout.js";
// 组件依赖,全局或局部
import { ElForm, ElInput } from "element-plus";
import { User, Lock } from "@element-plus/icons-vue";
import router from "@/router";
import LangSelect from "@/components/LangSelect/index.vue";

// 状态管理依赖
import useStore from "@/store";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 

// API依赖
import { useRoute, useRouter } from "vue-router";
import { JSEncrypt } from "jsencrypt";
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const route = useRoute();
const _router = useRouter();
const { user, app } = useStore();
const { proxy }: any = getCurrentInstance();

const loginFormRef = ref(ElForm);
const passwordRef = ref(ElInput);

const state = reactive({
  zhuyunStatus: false,
  redirect: "",
  loginForm: {
    account: "",
    pwd: "",
    sysId: "1",
    isOALogin: true
  },
  loginRules: {
    account: [{ required: true, trigger: "blur", message: t('label.input') + t('label.UserName'), }],
    pwd: [{ required: true, trigger: "blur", message: t('label.input') + t('label.Password'), }]
  },
  loading: false,
  rsa: "",
});

const { loginForm, loginRules, loading, rsa, zhuyunStatus } = toRefs(state);

// 监听
watch(
  route,
  () => {
    const query = route.query;
    if (query) {
      state.redirect = query.redirect as string;
    }
  },
  {
    immediate: true,
  }
);

// watch(
//   zhuyunStatus,
//   (val) => {
//     if(val){
//       let url =  window.location.host === '10.98.2.86:31380' ? true : false
//       window.location.href = `https://iamsit.xinyiglass.com${url ? ':33443':''}/idp/oauth2/authorize?redirect_uri=${window.location.origin}/zimcs/TransitionPage&client_id=IES&response_type=code`;  
//     }
//   },
//   {
//     immediate: true,
//   }
// );
watch(
  app,
  (val: any) => {
    // 密码错误的情况下
    if (val.password_status) {
      state.loginForm.pwd = ''
      val.password_status = false
    }
  },
  {
    deep: true
  }
)
onMounted(() => {
  window.onresize = () => { };
  getRSA();
  const urlObj = new URL(window.location.href);
  const params = new URLSearchParams(urlObj.search);
  const UrlName = params.get('entityId');
  if(!UrlName){
    goZhuYunLogin()
  }
});
function goZhuYunLogin() {
  let url = window.location.host === '10.98.2.86:31380' ? true : false;
  // 本地开发不需要跳转登录
  //window.location.href = `https://iam${url ? 'sit' : ''}.xinyiglass.com${url ? ':33443' : ''}/idp/oauth2/authorize?redirect_uri=${window.location.origin}/zimcs/TransitionPage&client_id=${url ? 'IES' : 'ies-oauth'}&response_type=code`;
  // window.location.href = 'https://iamsit.xinyiglass.com:33443/idp/oauth2/authorize?redirect_uri=http://10.99.2.129:31380/zimcs/TransitionPage&client_id=IES&response_type=code'
}
function getRSA() {
  getRSAPublic()
    .then((res: any) => {
      state.rsa = res.data;
    })
    .catch(() => { });
}
function validatePassword(rule: any, value: any, callback: any) {
  if (value.length < 6) {
    callback(new Error("密码不能少于6位"));
  } else {
    callback();
  }
}

/**
 *  登录处理
 */
function handleLogin() {
  loginFormRef.value.validate((valid: boolean) => {
    if (valid) {
      // state.loading = true;

      // 可以通过store请求，也可以直接请求
      let encrypt = new JSEncrypt(); // 新建JSEncrypt对象
      encrypt.setPublicKey(state.rsa);
      if (state.loginForm.pwd) {
        //  / 设置公钥
        let encrypted = encrypt.encrypt(state.loginForm.pwd); // 对密码进行加密

        if (encrypted) {
          state.loginForm.pwd = encrypted;
        }
        //@ts-ignore
        state.loginForm.isOALogin = state.zhuyunStatus;
        // 1、store请求
        user.login(state.loginForm).then((res) => {
          app.getAllMenu().then((res: any) => {
            // 获取所有菜单
            if (!res || res.length === 0) {
              proxy.$ElMessage.warning(app.language === 'zh-cn' ? "此用户无菜单权限" : 'This user does not have menu permissions');
              state.loginForm.pwd = "";
              // state.loading = false;
              return;
            }
            // 拿到数据 循环对比 满足某些条件
            let datas = res;
            if (datas.length > 0) {
              handleQuery()
            }
            // datas.forEach((element: any) => {
            //   if (element.children.length > 0) {
            //     handleQuery()
            //     // state.loading = false;
            //   }
            // });

            //   // let url = getUrl(res);
            //   // router.push(url);
            //   // state.loading = false;
          });
          app.getAllButton(getUrl(res)).then(() => {
            // 获取所有按钮权限
            //   router.push('/system/user');
          });
        });

        // 2、直接请求
        // loginApi(state.loginForm)
        //   .then((res:any)=>{
        //     proxy.$ElMessage.success('登录成功');
        //   })
        //   .catch(() => {});
      }
    } else {
      return false;
    }
  });
}
function handleQuery() {
  // let p = {
  //   queryName: "GetLayout",
  //   versionCode: "V0001",
  //   bindMap: {
  //     LAYOUTNAME: "",
  //   },
  // };
  getLayout().then((res) => {
    if (res.code === '0') {
      let dataList = res?.data || [];
      if (dataList.length > 0) {
        proxy.$ElMessage.success(app.language === 'zh-cn' ? "登录成功" : 'Login successful');
        // let layoutName = dataList[0]?.LAYOUTNAME || ''
        // let IDx = dataList[0]?.ID || ''
        // localStorage.setItem("layoutName", layoutName);
        // localStorage.setItem("layoutId", IDx);
        // debugger
        app.dashboard.visible = true
        router.push({ name: "fabLayoutDashboards" });
      }
    }


    // state.layoutList = list;
    // state.total = list.length;
    // showCurrentTime();
  });
}
function getUrl(arr: any): any {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].relObj.url) {
      return arr[i].relObj.url;
    } else {
      return getUrl(arr[i].children);
    }
  }
}
</script>

<style lang="scss">
.login-container {
  width: 100%;
  height: 100%;
  background-image: url("../../assets/images/xinyibg_img.jpg");
  background-size: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;

  .swicth_color {
    --el-switch-on-color: var(--swicth-bg-color);
    --el-switch-off-color: #575d6f;
  }

  .login-wrap {
    position: absolute;
    top: 27.5%;
    right: 12.5%;
    background: white;
    box-shadow: 0 2px 30px 0 rgba(47, 55, 68, 0.1);
    border-radius: 8px;
    height: 360px;
    width: 400px;
    padding: 40px 40px 40px 40px;
    box-sizing: border-box;

    .login-title {
      text-align: center;
      margin-bottom: 38px;
      color: var(--btn-login-title-color);
      font-weight: bolder;

      font-size: 27px img {
        width: 120px;
        margin: 0 auto;
      }
    }

    .login-btn {
      .el-button {
        width: 320px;
        height: 40px;
        margin-top: 5px;
        font-size: 16px;
      }

      .el-button:hover {
        background-color: var(--btn-seach-bg);
      }
    }

    .el-form-item {
      margin-bottom: 40px;
    }
  }

  .login-change-lang {
    position: absolute;
    right: 20px;
    top: 20px;
  }

  .login-form .el-input__inner {
    color: #333 !important;
  }

  .swtich_login {
    position: absolute;
    right: 22px;
    bottom: 27px;
    font-size: 12px;
  }
}

.light-theme {
  background-image: url("../../assets/images/login_bg.png") !important;
  /* 浅色主题背景图 */
  /* 如果需要，可以在这里覆盖其他样式 */
}
</style>
