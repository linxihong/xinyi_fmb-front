<template>
    <div>
    </div>
</template>
<script>
import { getQueryParameterValueFromURL } from '@/utils/getFormUrl'; // 确保路径正确 
import { getLayout } from "@/api/fabLayout.js";
import { allMenuApi, allButtonApi } from "@/api/auth";
import { localStorage } from '@/utils/storage';
import { ElMessageBox } from "element-plus";
import router from "@/router";
import useStore from "@/store";
import axios from "axios";
export default {
    name: "TransitionPage",
    components: {
        // drawTrajectory,
    },
    data() {
        return {

        };
    },
    computed: {

    },
    watch: {

    },
    mounted() {
        // this.loginStatus()
    },
    created() {
        this.loginStatus()
    },
    methods: {
        async loginStatus() {
            // 获取当前页面的完整 URL
            const currentURL = window.location.href;
            const parameterValue = getQueryParameterValueFromURL(currentURL, 'code');
            if (parameterValue) {
                await axios
                    .get(`/api/oaUser/login?code=${parameterValue}`, {
                        parameterValue,
                    })
                    .then((res) => {
                        if (res && Object.keys(res.data.data).length > 0) {
                            const accessToken = res.data.data;
                            window.localStorage.setItem("ut", accessToken.ut);
                            window.localStorage.setItem("name", accessToken.name);
                            window.localStorage.setItem("account", accessToken.account);
                            this.getMeunsFun()
                        } else {
                            if (res.data.code === '-1') {
                                ElMessageBox.confirm(res.data.msg, useStore().app.language === "zh-cn" ? '提示' : 'Tips', {
                                    confirmButtonText: useStore().app.language === "zh-cn" ? '确定' : 'save',
                                    cancelButtonText: useStore().app.language === "zh-cn" ? '取消' : 'cancel',
                                    type: "warning",
                                }).then(() => {
                                    window.location.href = "https://bim.xinyiglass.com/apphub";
                                }).catch((error) => {
                                    window.location.href = "https://bim.xinyiglass.com/apphub";
                                });
                            }
                        }
                    });
            }

        },
        getMeunsFun() {
            return new Promise(async (resolve, reject) => {
                allMenuApi({
                    platform: 1
                })
                    .then(res => {
                        localStorage.set('menus', res.data);
                        useStore().app.routes = localStorage.get('menus')
                        useStore().app.userName = window.localStorage.getItem('name');
                        this.getAllButton(this.getUrl(res.data));

                        resolve(res.data);
                    })
                    .catch(error => {
                        reject(error);
                    });
            });

        },
        getUrl(arr) {
            for (let i = 0; i < arr.length; i++) {
                if (arr[i].relObj.url) {
                    return arr[i].relObj.url;
                } else {
                    return this.getUrl(arr[i].children);
                }
            }
        },
        getAllButton(path) {// 获取所有菜单
            let routes = localStorage.get('menus');
            let id = this.getPathId(routes, path);
            return new Promise((resolve, reject) => {
                allButtonApi({
                    dataId: id
                })
                    .then(res => {
                        useStore().app.buttons = res.data;
                         console.log(useStore().app.buttons, 'useStore().app.buttons');

                        this.getOtherList()
                        resolve(res.data);
                    })
                    .catch(error => {
                        reject(error);
                    });
            });
        },
        getPathId(routes, path) {
            for (let i = 0; i < routes.length; i++) {
                let item = routes[i];
                if (path === item.relObj.url) {
                    return item.relObj.dataId;
                } else {
                    if (item.children && item.children.length > 0) {
                        return this.getPathId(item.children, path)
                    }
                }
            }

        },
        async getOtherList() {
            // let p = {
            //     queryName: "GetLayout",
            //     versionCode: "V0001",
            //     bindMap: {
            //         LAYOUTNAME: "",
            //     },
            // };
            await getLayout().then((res) => {
                let dataList = res?.data || [];
                if (dataList.length > 0) {
                    // let layoutName = dataList[0]?.LAYOUTNAME || ''
                    // let IDx = dataList[0]?.ID || ''
                    // window.localStorage.setItem("layoutName", layoutName);
                    // window.localStorage.setItem("layoutId", IDx);
                    router.push({ name: "fabLayoutDashboards" });
                }
            });

        }
    },
};
</script>