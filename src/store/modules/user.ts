import { defineStore } from "pinia";
import { UserState } from "./types";

// import { localStorage } from '@/utils/storage';
import { loginApi, logoutApi } from "@/api/auth";

import { resetRouter } from "@/router";
import { LoginForm } from "@/api/auth/types";

const useUserStore = defineStore({
  id: "user",
  state: (): UserState => ({
    ut: localStorage.getItem("ut") || "",
    FACTORYNAME: "F-PCB",
  }),
  actions: {
    async RESET_STATE() {
      this.$reset();
    },
    /**
     * 登录
     */
    login(data: LoginForm) {
      const { account, pwd, sysId,isOALogin } = data;
      return new Promise((resolve, reject) => {
        loginApi({
          account: account.trim(),
          pwd,
          sysId,
          isOALogin,
        })
          .then((res) => {
            const accessToken = res?.data || '';
            if(accessToken){
              localStorage.setItem("ut", accessToken.ut);
              localStorage.setItem("name", accessToken.name);
              localStorage.setItem("account", accessToken.account);
              this.ut = accessToken.ut;
              resolve(accessToken);
            }
            
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    logout() {
      return new Promise((resolve, reject) => {
        logoutApi()
          .then(() => {
            localStorage.removeItem("ut");
            this.RESET_STATE();
            resetRouter();
            resolve(null);
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
  },
});

export default useUserStore;
