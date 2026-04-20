// 获取cookie
export function getCookie(name: any) {
  var cookies = document.cookie.split(";");
  for (var i = 0; i < cookies.length; i++) {
    var cookie = cookies[i].split("=");
    if (cookie[0] === name) {
      return cookie[1];
    }
  }
  return "";
}


import { VNode, defineAsyncComponent, getCurrentInstance, h, nextTick, render, watch } from "vue";

export const ZiConstant = {
  URL: "/zi/",
  COMMON: "zi",
  HOST: "host",
  ACCOUNT: "account",
  CURRENTUSER: "currentUser",
  USERCODE: "userCode",
  USERNAME: "userName",
  DATA: "data",
  TOKEN: "token",
  RETURNURL: "returnUrl",
  LANGUAGE: "language",
  LOGIN: "login",
  ZIDB: "zi-db",
  BATCH_UPDATE_COUNT: 50,
  supplyNetUrl: 'http://10.252.98.20:7201'
};

export function isEmpty(s: any): boolean {
  if (s === null || s === undefined) {
    return true;
  }

  if (typeof s === "string") {
    s = s.trim();
    return s.length === 0;
  } else if (typeof s === "number") {
    return s === 0;
  }

  if (s instanceof Array) {
    const array: any[] = <any[]>s;
    return array.length === 0;
  }

  return false;
}

export function isNotEmpty(s: any): boolean {
  return !isEmpty(s);
}

export function setLoginInfo(res: any) {
  if (isNotEmpty(res)) {
    localStorage.setItem(ZiConstant.CURRENTUSER, JSON.stringify(res));

    if (isNotEmpty(res.token)) {
      localStorage.setItem(ZiConstant.TOKEN, res.token);
    }

    if (isNotEmpty(res.name)) {
      localStorage.setItem(ZiConstant.USERNAME, res.name);
    }
  }
}

export function getCurrentUser(): any {
  // //let ret : any = { 'Content-Type': 'application/json;charset=utf-8' }
  // let currentUser: any = localStorage.getItem(ZiConstant.CURRENTUSER);
  // if (isEmpty(currentUser)) {
  //   currentUser = Cookies.get(ZiConstant.CURRENTUSER);
  // }

  // if (isNotEmpty(currentUser)) {
  //   try {
  //     const result: any = JSON.parse(<string>currentUser);
  //     const token: string | null = localStorage.getItem(ZiConstant.TOKEN);
  //     if (isNotEmpty(token)) {
  //       result.token = token;
  //     }

  //     let userName: any = localStorage.getItem(ZiConstant.USERNAME);
  //     let ret = { account: result.account, token: result.token };
  //     if (isNotEmpty(userName)) {
  //       Object.assign(ret, { userName: encodeURIComponent(userName) });
  //     }

  //     return ret;
  //   } catch {
  //     return undefined;
  //   }
  // }

  // return undefined;
}

export function menuItemImagePath(item: any) {
  let images = item.image?.split('/');
  let image = images[images.length - 1].split('.');
  let path = '';
  if (item.selected) {
    path = '../assets/images/' + image[0] + '_selected.png';
  }
  else {
    path = '../assets/images/' + image[0] + '.png';
  }
  return new URL(path, import.meta.url);
}

export function request(data: any) {

  let params = {
    url: '/zi',
    method: 'post',
    data: data
  };

  // return new Promise((resolve, reject) => {
  //   axios(Object.assign(params, { headers: getCurrentUser() }))
  //     .then((res: any) => {
  //       resolve(res);
  //     })
  //     .catch((err) => {
  //       reject(err);
  //     });
  // });
}

export function translateFormatter(row: any, column: any, cellValue: any, index: any) {

  let format = '';
  if (isEmpty(cellValue)) {
    return '';
  }

  let current = getCurrentInstance();
  if (current) {
    format = current.appContext.config.globalProperties?.$t(cellValue);
  }
  return format;
}

export function statusFormatter(row: any, column: any, cellValue: any, index: any) {

  let format = '';
  if (isEmpty(cellValue)) {
    return '';
  }

  let current = getCurrentInstance();
  if (current) {
    if (cellValue == 1 || cellValue == '1') {
      return current.appContext.config.globalProperties?.$t('has-enabled');
    }
    else if (cellValue == 0 || cellValue == '0') {
      return current.appContext.config.globalProperties?.$t('has-disabled');
    }
  }

  return format;
}

export function timeFormatter(row: any, column: any, cellValue: any, index: any) {

  if (isEmpty(cellValue)) {
    return '';
  }

  let format = 'YYYY-mm-dd HH:MM:SS'
  let date = new Date(cellValue);
  const dataItem = {
    'Y+': date.getFullYear().toString(),
    'm+': (date.getMonth() + 1).toString(),
    'd+': date.getDate().toString(),
    'H+': date.getHours().toString(),
    'M+': date.getMinutes().toString(),
    'S+': date.getSeconds().toString(),
  };
  Object.keys(dataItem).forEach((item) => {
    const ret = new RegExp(`(${item})`).exec(format);
    if (ret) {
      format = format.replace(ret[1], ret[1].length === 1 ? dataItem[item] : dataItem[item].padStart(ret[1].length, '0'));
    }
  });
  return format;
}

export function getTableMaxHeight(...theArgs: any[]) {

  let total = 0;
  for (const arg of theArgs) {

    if (isNotEmpty(arg)) {
      switch (typeof arg) {
        case 'object':
          total += parseFloat(window.getComputedStyle(arg).getPropertyValue('height'));
          break;
        case 'number':
          total += arg;
          break;
      }
    }
  }

  // 110 是顶部区域占用的大概高度 应该根据实际情况及时调整
  // 24是footer的大致高度
  // return document.body.clientHeight - total - 85 - 24;
  return document.body.clientHeight - total - 20 -60 - 44 - 24;
}

// 老版本 1
export function formatDate(date: Date) {
  if (isNotEmpty(date)) {
    let year = date.getFullYear();
    let month = (date.getMonth() + 1).toString().padStart(2, '0');
    let day = date.getDate().toString().padStart(2, '0');
    let hour = date.getHours().toString().padStart(2, '0');
    let min = date.getMinutes().toString().padStart(2, '0');
    let sec = date.getSeconds().toString().padStart(2, '0');
    return `${year}${month}${day} ${hour}:${min}:${sec}`;
  }
  else {
    return '';
  }
}

// 老版本 2
export function formatDate2(date: Date) {
  // yyyyMMddHHmm
  if (isNotEmpty(date)) {
    let year = date.getFullYear();
    let month = (date.getMonth() + 1).toString().padStart(2, '0');
    let day = date.getDate().toString().padStart(2, '0');
    let hour = date.getHours().toString().padStart(2, '0');
    let min = date.getMinutes().toString().padStart(2, '0');
    return `${year}${month}${day}${hour}${min}`;
  }
  else {
    return '';
  }
}

// 新版本
export function formatDateV2(date: any, fmt: any) {

  let obj: any = date;
  if (typeof (date) == 'string') {
    obj = new Date(date);
  }

  // 1、获取年份
  if (/(y+)/.test(fmt)) {
    fmt = fmt.replace(RegExp.$1, (obj.getFullYear() + "").substr(4 - RegExp.$1.length));
  }

  // 2、获取天数
  let o = {
    "M+": obj.getMonth() + 1,
    "d+": obj.getDate(),
    "h+": obj.getHours(),
    "m+": obj.getMinutes(),
    "s+": obj.getSeconds()
  };

  for (let k in o) {
    if (new RegExp(`(${k})`).test(fmt)) {
      let str = o[k] + "";
      fmt = fmt.replace(RegExp.$1, RegExp.$1.length === 1 ? str : padLeftZero(str));
    }
  }

  return fmt;
}

//用户访问页面时间格式化
export function formatDateV1(dateString: any) {
  let date = new Date(dateString);
  let year = date.getFullYear();
  let month = String(date.getMonth() + 1).padStart(2, '0');
  let day = String(date.getDate()).padStart(2, '0');
  let hours = String(date.getHours()).padStart(2, '0');
  let minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}${month}${day}${hours}${minutes}`;
}

function padLeftZero(str: any) {
  return ("00" + str).substr(str.length);
}

export function fileDownLoad(response: any) {

  let fileName = response.fileName;
  let a: HTMLElement = document.createElement('a');
  document.body.appendChild(a);

  const host: string = import.meta.env.VITE_APP_HOST;
  a.setAttribute('href', host + '/apsUpload/' + fileName);
  a.setAttribute('download', fileName);
  a.click();
}

// 获取页面权限
// server并未实现逻辑，会返回空
// 只是为了记录下用户打开了哪个页面
export function getPageAuthes(pageId: string) {
  let params = {
    method: 'common-aps-get-page-authes',
    params: { 'pageId': pageId }
  }

  // request(params).then((res: any) => {
  // }).catch((error) => {
  //   console.log('getPageAuthes', error);
  // });
}

export function onDxDataGridContentReady(e: any, conponentName: string) {
  // setTimeout(() => {
  //   let items = document.getElementsByClassName('dx-datagrid-nodata');
  //   if (items.length > 0) {
  //     for (let i = 0; i < items.length; i++) {
  //       let noDataItem: Element = items[i];

  //       let a = createCustomComponent(conponentName, defineAsyncComponent(() => import('@/views/common/noData.vue')));
  //       render(h(a), noDataItem);
  //     }
  //   }
  // }, 500);
}

// 复制单元格数据 DataGrid
export function onCopyCellDbClick(event: any) {

  //获取被双击的单元格内容
  const content = event['text'];
  copyText(content);
}

// 复制单元格数据 Pivot
export function onCopyPivotCellDbClick(event: any) {

  const content = event['cell']['text'];
  copyText(content);
}

function copyText(content: any) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(content);
  } else {
    const textarea = document.createElement('textarea');
    textarea.value = content;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

export function exportGrid_DataGrid(e: any, fileName: string) {

  // if (e.format === 'xlsx') {

  //   const workbook = new Workbook();
  //   const worksheet = workbook.addWorksheet('Main sheet');
  //   exportDataGrid({
  //     component: e.component,
  //     worksheet: worksheet,
  //     customizeCell: function (options) {
  //       options.excelCell.font = { name: 'Arial', size: 12 };
  //       options.excelCell.alignment = { horizontal: 'left' };
  //     }
  //   }).then(function () {
  //     workbook.xlsx.writeBuffer()
  //       .then(function (buffer: any) {
  //         saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName);
  //       });
  //   });
  // }
}

export function exportGrid_PivotGrid(e: any, fileName: string) {
  // const workbook = new Workbook();
  // const worksheet = workbook.addWorksheet('Data');

  // exportPivotGrid({
  //   component: e.component,
  //   worksheet,
  // }).then(() => {
  //   workbook.xlsx.writeBuffer().then((buffer) => {
  //     saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName);
  //   });
  // });
}

export function getFormat(item: any) {
  if (item.data_type === 'DATE') {
    return "yyyyMMdd HH:mm:ss";
  }

  return '';
}

export function getDataType(type: any) {
  // oracle H2
  if (type == 'DATE' || type == 'TIMESTAMP') {
    return 'datetime';
  }
  else if (type == 'NUMBER' || type == 'INTEGER') {
    return 'number';
  }
  else {
    return 'string';
  }
}
export function formatDateToTimestamp(dateStr: any) {
 // 将输入的日期字符串转换为Date对象  
 const date = new Date(dateStr);  
  
 // 格式化日期为YYYYMMDDHHMMSS格式，但因为我们想要的是00:00:00，所以直接硬编码时间部分  
 const formattedDate =   
   date.getFullYear().toString().padStart(4, '0') +  
   (date.getMonth() + 1).toString().padStart(2, '0') + // 注意月份是从0开始的  
   date.getDate().toString().padStart(2, '0') +  
   '000000'; // 硬编码的时间部分  
 
 return formattedDate;  
}

export async function checkUserAccess(user: any, router: any) {
  // 实时检查权限性能较差，暂时关闭
  return { authResult: true };

  // let params = {
  //   method: 'auth-guard-user-menu-check',
  //   params: { userAccount: user, path: router },
  //   // showLoading 这个参数仅仅是在UI使用 是否显示loading
  //   showLoading: false,
  // }

  // return new Promise((resolve, reject) => {
  //   request(params).then((res: any) => {
  //     resolve(res);
  //   }).catch((err) => {
  //     reject(err);
  //   });
  // });
}

// 返回值VNode.el 会在渲染完成后才有值，调用时的返回值空的，一般可以通过nextTick实现
// 通过VNode.el可以获取HTMLElment，来删除loading组件
// export function showLoading(parentNode?: any): VNode {
//   // 如果没有传递父节点，以页面的根为父节点
//   if (isEmpty(parentNode)) {
//     parentNode = document.documentElement;
//   }

//   let vnode: VNode = h(createCustomComponent('loading', defineAsyncComponent(() => import('@/views/common/loading.vue'))));
//   render(vnode, parentNode);
//   return vnode;
// }