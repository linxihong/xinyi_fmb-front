import axios from "axios";
// import { Workbook } from "exceljs";
// import { exportDataGrid } from 'devextreme/excel_exporter';
// import saveAs from 'file-saver';


export const ratio = 37.7952;
// https://blog.csdn.net/rentian1/article/details/78202215
export const fontConvert = [
  {
    label: "初号",
    value: "56",
  },
  {
    label: "小初",
    value: "48",
  },
  {
    label: "一号",
    value: "35",
  },
  {
    label: "小一",
    value: "32",
  },
  {
    label: "二号",
    value: "29",
  },
  {
    label: "小二",
    value: "24",
  },
  {
    label: "三号",
    value: "22",
  },
  {
    label: "小三",
    value: "21",
  },
  {
    label: "四号",
    value: "19",
  },
  {
    label: "小四",
    value: "16",
  },
  {
    label: "五号",
    value: "14",
  },
  {
    label: "小五",
    value: "12",
  },
  {
    label: "六号",
    value: "10",
  },
  {
    label: "小六",
    value: "8",
  },
  {
    label: "七号",
    value: "7",
  },
  {
    label: "八号",
    value: "6",
  },
];
//mm转换为PX
export function mmToPx(value: any, digits?: number) {
  if (digits) {
    return Number(((value / 10) * ratio).toFixed(digits));
  } else {
  }
  return Number(((value / 10) * ratio).toFixed(0));
}
//px转换为mm
export function pxToMm(value: any, digits?: number) {
  if (digits) {
    return Number(((value / ratio) * 10).toFixed(digits));
  } else {
    return Number(((value / ratio) * 10).toFixed(0));
  }
}

// 定义常量变量
export const types = [
  {
    value: 0,
    label: "常量",
  },
  {
    value: 1,
    label: "变量",
  },
];

// 深拷贝
export function deepCopy(obj: any = {}) {
  let newobj: any = null;
  if (typeof obj === "object" && obj !== null) {
    newobj = obj instanceof Array ? [] : {};
    for (var i in obj) {
      newobj[i] = deepCopy(obj[i]);
    }
  } else newobj = obj;
  return newobj;
}

// 处理时间格式 yyyy-MM-dd hh:mm:ss
export function formatDate(myTime: any) {
  var date = new Date(myTime);
  let Y = date.getFullYear() + "-";
  let M = (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "-";
  let D = date.getDate() + " ";
  let h = date.getHours() + ":";
  let m = (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":";
  let s = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
  var str = Y + M + D + h + m + s;
  return str;
}

// 处理时间格式 yyyyMMddhhmmss
export function formatDate2(myTime: any) {
  var date = new Date(myTime);
  let Y = date.getFullYear() + "";
  let M = (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "";
  let D = date.getDate() + "";
  let h = date.getHours() + "";
  let m = (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + "";
  let s = (date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds()) + "";
  var str = Y + M + D + h + m + s;
  return str;
}
//处理时间格式 yyyyMMddhhmmss.ms
export function formatDate3(myTime: any) {
  var now = new Date(myTime);
  const year = now.getFullYear();
  let month = padZero(now.getMonth() + 1);
  let day = padZero(now.getDate());
  let hours = padZero(now.getHours());
  let minutes = padZero(now.getMinutes());
  let seconds = padZero(now.getSeconds());
  let milliseconds = padZero(now.getMilliseconds(), 3);
  //var str = year + month + day + hours + minutes + seconds + milliseconds;
  var str = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
  return str;
}
//处理时间格式 yyyy-MM-dd
export function formatDate4(myTime: any) {
  var date = new Date(myTime);
  let Y = date.getFullYear() + "-";
  let M = (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "-";
  let D = date.getDate() + " ";
  // let h = date.getHours() + ":";
  // let m = (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) + ":";
  // let s = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
  var str = Y + M + D;
  return str;
}

export function padZero(value: any, length = 2) {
  return String(value).padStart(length, '0');
}
// 导出文件
export function downLoadFile(params: object, url: string) {
  const URL = `${import.meta.env.VITE_APP_BASE_URL}${url}`;
  axios
    .get(URL, {
      params,
      responseType: "blob",
      headers: { ut: localStorage.getItem("ut") },
    })
    .then((res) => {
      let blob = new Blob([res.data]);
      let url = window.URL.createObjectURL(blob); // 创建 url 并指向 blob
      let a = document.createElement("a");
      a.href = url;
      a.download = `${formatDate(new Date())}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url); // 释放该 url
    });
}

// 导入文件
export function upLoadFile(file: any, url: string) {
  const URL = `${import.meta.env.VITE_APP_BASE_URL}${url}`;
  let formData = new FormData();
  formData.append("file", new Blob([file]));
  const str = new Blob([JSON.stringify({ create_user: localStorage.getItem("name") })], {
    type: "application/json",
  });
  formData.append("param", str);
  return axios({
    url: URL,
    method: "post",
    data: formData,
    headers: {
      contentType: "multipart/form-data",
      ut: localStorage.getItem("ut"),
    },
  });
}

// 导出文件
export function downLoadFile2(params: object, url: string) {
  const URL = `${import.meta.env.VITE_APP_BASE_URL}${url}`;
  axios.post(URL, params, { responseType: "blob", headers: { ut: localStorage.getItem("ut") } }).then((res) => {
    let blob = new Blob([res.data]);
    let url = window.URL.createObjectURL(blob); // 创建 url 并指向 blob
    let a = document.createElement("a");
    a.href = url;
    a.download = `${formatDate(new Date())}.xlsx`;
    a.click();
    window.URL.revokeObjectURL(url); // 释放该 url
  });
}

// export function exportGrid_DataGrid(e: any, fileName: string) {

//   if (e.format === 'xlsx') {

//     const workbook = new Workbook();
//     const worksheet = workbook.addWorksheet('Main sheet');
//     exportDataGrid({
//       component: e.component,
//       worksheet: worksheet,
//       customizeCell: function (options: { excelCell: { font: { name: string; size: number; }; alignment: { horizontal: string; }; }; }) {
//         options.excelCell.font = { name: 'Arial', size: 12 };
//         options.excelCell.alignment = { horizontal: 'left' };
//       }
//     }).then(function () {
//       workbook.xlsx.writeBuffer()
//         .then(function (buffer: any) {
//           saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName);
//         });
//     });
//   }
// }
