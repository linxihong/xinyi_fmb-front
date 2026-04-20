/* eslint-disable no-irregular-whitespace */
// import request from '@zxy/zisemi-service';
import request from '@/utils/request';

export function queryParameter(params) {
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

export function getParameterList(params) {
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
export function getListByPage(params) {
  const data = request({
      url: '/query/listByPage',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}

export function createParameter(params) {
  return request({
    url: '/parameter/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function editParameter(params) {
  return request({
    url: '/parameter/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function deleteParameter(params) {
  return request({
    url: '/parameter/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function CameraAndParameterList(params) {
  return request({
    url: '/machine/cameraAndParameterList',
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
export function getIotSingleMachineParameterValue(params) {
  return request({
    url: '/layout/getIotSingleMachineParameterValue',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function getInProductionOrderRequest(params) {
  return request({
    url: '/InProduction/getInProductionOrder',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
export function getParameterByLayoutCode(params) {
  const data = request({
      url: '/parameter/getParameterByLayoutCode',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}
export function sendIotParameterData() {
  return request({
    url: `/layout/sendIotParameterData`,
    method: 'get',
  })
}


export function exportApi(data) { // 导出下载接口
  return request({
    url: '/parameter/download',
    method: 'post',
    data: data,
    responseType: 'blob',
    headers: {
      "Content-Type": "application/json;"
    },
  })
}


export function getQuotaParameter(params) {
  const data = request({
      url: '/parameter/getQuotaParameter',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}

export function countStoreSpace(params) {
  const data = request({
      url: `layout/countStoreSpace${ params ? `?zoneName=${params}` : ''}`,
      method: 'get',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}
export function getLPCData(params) {
  const data = request({
      url: `/layout/getLPCData${ params ? `?machineName=${params.machineName}&layerId=${params.layerId}` : ''}`,
      method: 'get',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}



export function getGlassInracksData(params) {
  const data = request({
      url: `/layout/getGlassInracksData`,
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}

export function getgetLkBoxInfo(params) {
  const data = request({
      url: `/layout/getLkBoxInfo`,
      method: 'get',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}







