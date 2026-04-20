import request from '@/utils/request';


/**
 * 获取成品参数列表
 * @param { params } 参数列
 */
export async function queryFinishedProduceList(params: object | undefined) {
    const data = await request({
        url: '/query/listByPage',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 删除成品参数
 * @param { params } 参数列
 */
export function deleteFinishedProducePara(params: object | undefined) {
    const data = request({
        url: '/productSpec/deleteProductSpec',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 保存成品参数
 * @param { params } 参数列
 */
export function saveFinishedProducePara(params: object | undefined) {
    const data = request({
        url: '/productSpec/saveProductSpec',
        method: 'post',
        data: params
    })

    return data
}

/**
 * 获取成品信息产品类型下拉框数据
 * @param { params } 参数列
 */
export async function queryProductionTypeList(params: object | undefined) {
    const data = await request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 获取成品信息生产类型下拉框数据
 * @param { params } 参数列
 */
export async function queryProduceTypeList(params: object | undefined) {
    const data = await request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 获取成品信息单位类型下拉框数据
 * @param { params } 参数列
 */
export async function queryUnitTypeList(params: object | undefined) {
    const data = await request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 获取成品信息标签模板类型下拉框数据
 * @param { params } 参数列
 */
export async function queryLotTypeList(params: object | undefined) {
    const data = await request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 获取成品信息工艺流程类型下拉框数据
 * @param { params } 参数列
 */
export async function queryProcessFlowTypeList(params: object | undefined) {
    const data = await request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}

