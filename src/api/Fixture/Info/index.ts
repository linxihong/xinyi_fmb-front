import request from '@/utils/request';

/**
 * 123获取治具信息列表
 * @param { params } 参数列
 */
export async function queryFixtureInfoList(params: object | undefined) {
    const data = await request({
        url: '/query/listByPage',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 123新增治具信息
 * @param { params } 参数列
 */
export function createFixtureInfo(params: object | undefined) {
    const data = request({
        url: '/durable/createDurable',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 123修改治具信息
 * @param { params } 参数列
 */
export function updateFixtureInfo(params: object | undefined) {
    const data = request({
        url: '/durable/modifyDurable',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 123删除治具信息
 * @param { params } 参数列
 */
export function deleteFixtureInfo(params: object | undefined) {
    const data = request({
        url: '/durable/deleteDurable',
        method: 'post',
        data: params
    })
    return data
}


/**
 * 123获取治具规格型号下拉框数据
 * @param { params } 参数列
 */
export async function GetAllFixtureInfoType(params: object | undefined) {
    const data = await request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}


/**
 * 123获取治具信息剩余次数数据
 * @param { params } 参数列
 */
export async function GetFixtureInfoTime(params: object | undefined) {
    const data = await request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}

