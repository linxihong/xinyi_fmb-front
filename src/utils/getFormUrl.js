export function getQueryParameterValueFromURL(url, parameterName) {
    // 使用正则表达式匹配 URL 中的查询参数部分
    const parameterMatch = url.match(/\?(.*)/);
    if (!parameterMatch) {
        return null;
    }
    const queryString = parameterMatch[1];
    // 将查询参数字符串解析为对象
    const params = {};
    queryString.split('&').forEach(pair => {
        const [key, value] = pair.split('=');
        params[key] = decodeURIComponent(value);
    });
    // 返回特定参数的值
    return params[parameterName] || null;
}
