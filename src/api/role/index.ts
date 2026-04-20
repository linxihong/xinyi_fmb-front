import request from '@/utils/request';

/**
 * 用户列表
 * @param queryParams
 */
export function getRoleList(queryParams: any) {
  return request({
    url: '/role/pageList',
    method: 'post',
    data: queryParams,
  });
}
/**
* 用户新增
* */
export function addRole(data: any) {
  return request({
    url: '/role/add',
    method: 'post',
    data: data,
  });
}
/**
 * 用户编辑
 * */
export function updateRole(data: any) {
  return request({
    url: '/role/update',
    method: 'post',
    data: data,
  });
}

/**
 * 启用
 */
export function enableRole(data: any) {
  return request({
    url: '/role/enable',
    method: 'post',
    data: data,
  });
}
/**
 * 禁用
 */
export function disableRole(data: any) {
  return request({
    url: '/role/disable',
    method: 'post',
    data: data,
  });
}
/**
* 角色关联菜单
*/
export function getRoleMenu(data: any) {
  return request({
    url: '/role/menu/tree',
    method: 'post',
    data: data,
  });
}
/*保存角色关联的菜单*/
export function saveRoleMenu(data: any) {
  return request({
    url: '/role/menu/save',
    method: 'post',
    data: data,
  });
}
