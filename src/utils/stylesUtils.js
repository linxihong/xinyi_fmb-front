// stylesUtils.js  
export function getContainerStyle(router) {
    return routeTopMapFun(router)
}
export function getVehicleStyle(router) {
    let map = {
        // '/vehicle/vehicleManagement': '21px 4px',
        // // '/fabLayout/fabLayoutList':'21px 4px',
        // '/transportJob/transportJobManagement': '29px 4px',
        // '/machine/machineManagement':'21px 4px',
        // '/machine/parametermanagement' :'21px 4px',
        // '/machine/cameraManagement' : '21px 4px',
        // '/machine/storageManagement' : '21px 4px',
        // '/machine/portManagement' : '21px 4px',
        // '/machine/shelfManagement' : '21px 4px',
        // default: '21px 4px' // 默认值  
    }
    return {
        padding: map.default
    }; 
}


function hasUuidInPath(path) {
    // 正则表达式解释：  
    // ^ - 字符串开始  
    // \/fabLayout\/editFabLayout\/ - 匹配基础路径（包括斜杠）  
    // ([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}) - 匹配UUID（捕获组）  
    // $ - 字符串结束  
    const regex = /^\/fabLayout\/editFabLayout\/([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
    const match = path.match(regex);

    // 如果找到匹配项，则返回true；否则返回false  
    return match !== null;
}
function routeTopMapFun(data) {
    if (hasUuidInPath(data)) {
        return {
            top: '7%'
        };
    }
     // 定义一个映射对象，用于存储不同路径对应的顶部位置  
     const routeTopMap = {
        // '/system/role': '9%',
        // '/fabLayout/fabLayoutList': '9%',
        // '/transportJob/transportJobManagement': '8%',
        // '/query/transportJobFailHistory': '5%',
        // '/query/transportJobHistory':'5%',
        // '/vehicle/vehicleManagement': '55px',
        // '/carrier/carrierManagement': '5%',
        // '/machine/machineManagement': '5%',
        // '/machine/parametermanagement': '5%',
        // '/machine/cameraManagement': '5%',
        // '/query/logHistory': '5%',
        // '/transportJob/inquiryOfAutomaticTransportationRequest': '5%',
        '/fabLayout/createFabLayout': '6%',
        // '/fabLayout/editFabLayout' : '7%', 
        default: '6%'
    };

    // 使用逻辑或操作符来尝试从映射中获取值，如果失败则返回默认值  
    return {
        top: routeTopMap[data] || routeTopMap.default
    };
}