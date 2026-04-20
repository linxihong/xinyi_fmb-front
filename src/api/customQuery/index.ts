import request from '@/utils/request';

/**
 * 通用查询
 * @param { params } 参数列
 */
export async function queryList(params: object | undefined) {
    const data = await request({
      url: "/query/list",
      method: "post",
      data: params,
    });
    return data;
}

/**
 * 通用查询分页
 * @param { params } 参数列
 */
export async function queryListPage(params: object | undefined) {
    const data = await request({
        url: "/query/listByPage",
        method: "post",
        data: params,
    });
    return data;
}

/**
 * 保存
 * @param { params } 参数列
 */
export function saveCustomQuery(params: object | undefined) {
    const data = request({
        url: '/customQuery/saveQuery',
        method: 'post',
        data: params
    })
    return data
}
