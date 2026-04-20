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
 * 获取设备建模列表
 * @param { params } 参数列
 */
export async function queryequipmentModelingList(params: object | undefined) {
    const data = await request({
        url: '/query/listByPage',
        method: 'post',
        data: params
    })
    return data
}


/**
 * 创建设备建模
 * @param { params } 参数列
 */
export function createEuipmentModeling(params: object | undefined) {
    const data = request({
        url: '/machine/createMachine',
        method: 'post',
        data: params
    })

    return data
}

/**
 * 修改设备建模
 * @param { params } 参数列
 */
export function modifyEuipmentModeling(params: object | undefined) {
    const data = request({
        url: '/machine/modifyMachine',
        method: 'post',
        data: params
    })

    return data
}


/**
 * 删除设备建模
 * @param { params } 参数列
 */
export function deleteEuipmentModeling(params: object | undefined) {
    const data = request({
        url: '/machine/deleteMachine',
        method: 'post',
        data: params
    })

    return data
}

