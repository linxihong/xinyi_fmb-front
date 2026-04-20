import request from "@/utils/request";

/**
 * 3333333333333获取检验项目列表
 * @param { params } 参数列
 */
export async function queryInspectionItemList(params: object | undefined) {
  const data = await request({
    url: "/query/listByPage",
    method: "post",
    data: params,
  });
  return data;
}

/**
 * 333333333保存检验项目
 * @param { params } 参数列
 */
export function saveInspectionItem(params: object | undefined) {
  const data = request({
    url: "/inspectItem/saveInspectItem",
    method: "post",
    data: params,
  });

  return data;
}

/**
 * 3333333333333删除工艺参数
 * @param { params } 参数列
 */
export function deleteInspectItem(params: object | undefined) {
  const data = request({
    url: "/inspectItem/deleteInspectItem",
    method: "post",
    data: params,
  });
  return data;
}

/**
 * 333333333333获取项目类别列表
 * @param { params } 参数列
 */
export async function queryProjectCategoryList(params: object | undefined) {
  const data = await request({
    url: "/query/list",
    method: "post",
    data: params,
  });
  return data;
}

/**
 * 333333333333获取检验归属列表
 * @param { params } 参数列
 */
export async function queryInspectTypeList(params: object | undefined) {
    const data = await request({
      url: "/query/list",
      method: "post",
      data: params,
    });
    return data;
  }
