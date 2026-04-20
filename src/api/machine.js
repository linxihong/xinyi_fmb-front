// import request from '@zxy/zisemi-service';
import request from '@/utils/request';

export function queryMachine(params) {
  const data = request({
      url: '/query/list',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}

export function getMachineList(params) {
  const data = request({
      url: '/query/list',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}

export function createMachine(params) {
  return request({
    url: '/machine/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function editMachine(params) {
  return request({
    url: '/machine/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function deleteMachine(params) {
  return request({
    url: '/machine/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
export function createUnit  (params) {
  return request({
    url: '/unit/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
export function modifyUnit(params) {
  return request({
    url: '/unit/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
export function deleteUnit(params) {
  return request({
    url: '/unit/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function storageInfo(params) {
  return request({
    url: '/machine/storageInfo',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}


export function unitCreate(params) {
  return request({
    url: '/unit/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
export function unitModify(params) {
  return request({
    url: '/unit/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
export function unitDelete(params) {
  return request({
    url: '/unit/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}


export function sendInventoryDataToMes(params) {
  return request({
    url: '/machine/sendInventoryDataToMes',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}


export function getGlassInfoByUnitName(params) {
  return request({
    url: '/unit/getGlassInfoByUnitName',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
export function sendIotMachineData() {
  return request({
    url: '/layout/sendIotMachineData',
    method: 'get',
  })
}


export function exportApi(data) { // 导出下载接口
  return request({
    url: '/list/export',
    method: 'post',
    data: data,
    responseType: 'blob',
    timeout: 120000
  })
}




