import request from '@/utils/request';
/**
 * 查询
 * @param { params } 参数列
 */
export function listByInfo(params: object | undefined) {
    const data = request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 点击左框中的产品编号，获取对应的所有物料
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
 * 复选删除子件
 * @param { params } 参数列
 */
export function removeBOMInfo(params: object | undefined) {
    const data = request({
        url: '/BOM/removeBOMInfo',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 物料修改
 * @param { params } 参数列
 */
export function modifyBOMInfo(params: object | undefined) {
    const data = request({
        url: '/BOM/modifyBOMInfo',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 获取树结构数据
 * @param { params } 参数列
 */
// export function getBOMTree(params: object | undefined) {
//     const data = request({
//         url: '/BOM/unfoldBOMTree',
//         method: 'post',
//         data: params
//     })
//     return data
// }
export function getBOMTree(params: object | undefined) {
    const data = request({
        url: '/BOM/unfoldBOMTreePlus',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 新建保存数据
 * @param { params } 参数列
 */
export function createBOMInfo(params: object | undefined) {
    const data = request({
        url: '/BOM/createBOMInfo',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 工厂建模 获取树结构数据
 * @param { params } 参数列
 */
export function getAreaTree() {
    const data = request({
        url: '/Area/unfoldAreaTree',
        method: 'post',
        data: {}
    })
    return data
}
/**
 * 新建保存数据
 * @param { params } 参数列
 */
export function createAreaInfo(params: object | undefined) {
    const data = request({
        url: '/Area/createArea',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 复选删除
 * @param { params } 参数列
 */
export function removeAreaInfo(params: object | undefined) {
    const data = request({
        url: '/Area/removeArea',
        method: 'post',
        data: params
    })
    return data
}
