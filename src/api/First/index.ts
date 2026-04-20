import request from '@/utils/request';
/**
 * 主界面分页查询
 * @param { params } 参数列
 */
export function listByPage(params: object | undefined) {
  const data = request({
    url: '/query/listByPage',
    method: 'post',
    data: params
  })
  return data
}
/**
 * 删除
 * @param { params } 参数列
 */
export function removeFirstInsReq(params: object | undefined) {
  const data = request({
    url: '/FirstInspectRequest/removeFirstInsReq',
    method: 'post',
    data: params
  })
  return data
}
/**
 * 修改
 * @param queryParams
 */
export function modifyFirstInsReq(queryParams: any) {
  return request({
    url: '/FirstInspectRequest/modifyFirstInsReq',
    method: 'post',
    data: queryParams,
  });
}
/**
 * 修改 获取对应单号下的所有信息
 * @param queryParams
 */
export function modifyFirstInsReqDetail(queryParams: any) {
  return request({
    url: '/FirstInspectRequest/getFirstInsReqDetail',
    method: 'post',
    data: queryParams,
  });
}
/**
 * 加载新建界面，自动生成检验单编号
 * @param queryParams
 */
export function generateFirstInsReq(queryParams: any) {
  return request({
    url: '/FirstInspectRequest/generateFirstInsReq',
    method: 'post',
    data: queryParams,
  });
}
/**
 * 输入工单信息，补全其他表头信息
 * @param queryParams
 */
export function listByGong(queryParams: any) {
  return request({
    url: '/query/list',
    method: 'post',
    data: queryParams,
  });
}

/**
 * 新建信息提交
 * @param queryParams
 */
// export function createFirstInsReq(queryParams: any) {
//   return request({
//     url: '/FirstInspectRequest/createFirstInsReq',
//     method: 'post',
//     data: queryParams,
//   });
// }
export function createFirstInsReq(queryParams: any) {
  return request({
    url: '/FirstInspectRequest/createFirstInsReqPlus',
    method: 'post',
    data: queryParams,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}
/**
 * 主界面确认
 * @param queryParams
 */
export function confirmFirstInsReq(queryParams: any) {
  return request({
    url: '/FirstInspectRequest/confirmFirstInsReq',
    method: 'post',
    data: queryParams,
  });
}





