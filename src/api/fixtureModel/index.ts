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
 * 工厂查询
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
 * 新建保存数据
 * @param { params } 参数列
 */
export function createDurableSpec(params: object | undefined) {
    const data = request({
        url: '/DurableSpec/createDurableSpec',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 复选删除
 * @param { params } 参数列
 */
export function deleteDurableSpec(params: object | undefined) {
    const data = request({
        url: '/DurableSpec/deleteDurableSpec',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 修改
 * @param { params } 参数列
 */
export function modifyDurableSpec(params: object | undefined) {
    const data = request({
        url: '/DurableSpec/modifyDurableSpec',
        method: 'post',
        data: params
    })
    return data
}