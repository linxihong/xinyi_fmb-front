import request from '@/utils/request';

/**
 * 123获取治具注册列表
 * @param { params } 参数列
 */
export async function queryFixtureRegisterList(params: object | undefined) {
    const data = await request({
        url: '/query/listByPage',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 123新增治具注册
 * @param { params } 参数列
 */
export function createFixtureRegister(params: object | undefined) {
    const data = request({
        url: '/durable/createDurableFGCodeAttribute',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 123修改治具注册
 * @param { params } 参数列
 */
export function updateFixtureRegister(params: object | undefined) {
    const data = request({
        url: '/durable/modifyDurableFGCodeAttribute',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 123删除治具注册
 * @param { params } 参数列
 */
export function deleteFixtureRegister(params: object | undefined) {
    const data = request({
        url: '/durable/deleteDurableFGCodeAttribute',
        method: 'post',
        data: params
    })
    return data
}


/**
 * 123获取治具规格型号下拉框数据
 * @param { params } 参数列
 */
export async function GetAllFixtureRegisterTypeList(params: object | undefined) {
    const data = await request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}

