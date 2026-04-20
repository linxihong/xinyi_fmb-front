import request from '@/utils/request';


/**
 * 获取枚举主表信息
 * @param { params } 参数列
 */
export async function queryEnumMainList(params: object | undefined) {
    const data = await request({
        url: '/query/listByPage',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 获取枚举类型下拉框数据
 * @param { params } 参数列
 */
export async function queryUsingTypeList(params: object | undefined) {
    const data = await request({
        url: '/query/list',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 保存枚举详情参数
 * @param { params } 参数列
 */
export function saveEnumValueList(params: object | undefined) {
    const data = request({
        url: '/enum/saveEnumValue',
        method: 'post',
        data: params
    })

    return data
}

/**
 * 删除枚举详情参数
 * @param { params } 参数列
 */
export function deleteEnumValueList(params: object | undefined) {
    const data = request({
        url: '/enum/deleteEnumValue',
        method: 'post',
        data: params
    })
    return data
}


/**
 * 删除枚举参数
 * @param { params } 参数列
 */
export function deleteEnumList(params: object | undefined) {
    const data = request({
        url: '/enum/deleteEnum',
        method: 'post',
        data: params
    })
    return data
}

/**
 * 保存枚举详情参数
 * @param { params } 参数列
 */
export function saveEnumList(params: object | undefined) {
    const data = request({
        url: '/enum/saveEnum',
        method: 'post',
        data: params
    })

    return data
}


