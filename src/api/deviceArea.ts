import request from '@/utils/request';

/**
 * 获取厂区ID
 * @param { params } 参数列
 */
export async function queryFabIds() {
    const data = await request({
        url: '/area/queryFabIds',
        method: 'get',
    })
    return data
}

/**
 * 获取分厂区ID
 * @param { params } 参数列
 */
export function queryFactoryIds(params: string | undefined) {
    const data = request({
        url: `/area/queryFactoryIds${ params ? `/${params}` : ''}`,
        method: 'get',
    })
    return data
}

/**
 * 获取AREAID
 * @param { params } 参数列
 */
export async function queryAreaIds(params: string) {
    const data = await request({
        url: `/area/queryAreaIds${ params ? `/${params}` : ''}`,
        method: 'get',
    })
    return data
}

/**
 * 获取厂区列表
 * @param { params } 参数列
 */
export function queryAreaList(params: object | undefined) {
    const data = request({
        url: '/area/queryAreaList',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 删除厂区
 * @param { params } 参数列
 */
export function deleteArea(params: object | undefined) {
    const data = request({
        url: '/area/deleteArea',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 增加厂区
 * @param { params } 参数列
 */
export function createArea(params: object | undefined) {
    const data = request({
        url: '/area/createArea',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 更新厂区
 * @param { params } 参数列
 */
export function updateArea(params: object | undefined) {
    const data = request({
        url: '/area/updateArea',
        method: 'post',
        data: params
    })
    return data
}