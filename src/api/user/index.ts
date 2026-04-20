import request from '@/utils/request';

/**
 * 用户列表
 * @param queryParams
 */
export function getUserList(queryParams: any) {
  return request({
    url: '/user/pageList',
    method: 'post',
    data: queryParams,
  });
}
/**
* 用户新增
* */
export function addUser(data: any) {
  return request({
    url: '/user/add',
    method: 'post',
    data: data,
  });
}
/**
 * 用户编辑
 * */
export function updateUser(data: any) {
  return request({
    url: '/user/update',
    method: 'post',
    data: data,
  });
}

/**
 * 启用
 */
export function enableUser(data: any) {
  return request({
    url: '/user/enable',
    method: 'post',
    data: data,
  });
}
/**
 * 禁用
 */
export function disableUser(data: any) {
  return request({
    url: '/user/disable',
    method: 'post',
    data: data,
  });
}
/**
 * 用户关联的角色
 * */
export function getUserRoleList(data: any) {
  return request({
    url: '/user/role/list',
    method: 'post',
    data: data,
  });
}

/**
 * 保存用户关联的角色
 */
export function saveUserRole(data: any) {
  return request({
    url: '/user/role/save',
    method: 'post',
    data: data,
  });
}

export function setLayoutCheck(data: any) {
  return request({
    url: '/layout/setLayoutCheck',
    method: 'post',
    data: data,
  });
}
// /layout/setLayoutCheck
export function getCurrentLayout(data: any) {
  return request({
    url: `/layout/getCurrentLayout?account=${data}`,
    method: 'get',
    data: data,
  });
}
