import request from '@/utils/request';

/**
 * 获取常量表信息
 * @param { params } 参数列
 */
export async function listByPage(params: object | undefined) {
    const data = await request({
        url: '/query/listByPage',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 新建常量表信息
 * @param { params } 参数列
 */
export async function createConstantDef(params: object | undefined) {
    const data = await request({
        url: '/ConstantDef/createConstantDef',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 复选删除常量表信息
 * @param { params } 参数列
 */
export async function removeConstantDef(params: object | undefined) {
    const data = await request({
        url: '/ConstantDef/removeConstantDef',
        method: 'post',
        data: params
    })
    return data
}
/**
 * 修改常量表信息
 * @param { params } 参数列
 */
export async function modifyConstantDef(params: object | undefined) {
    const data = await request({
        url: '/ConstantDef/modifyConstantDef',
        method: 'post',
        data: params
    })
    return data
}