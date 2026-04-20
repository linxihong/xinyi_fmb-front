// import request from '@zxy/zisemi-service';
import request from '@/utils/request';

export function queryCamera(params) {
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

export function getCameraList(params) {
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

export function createCamera(params) {
  return request({
    url: '/camera/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function editCamera(params) {
  return request({
    url: '/camera/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function deleteCamera(params) {
  return request({
    url: '/camera/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function modifyConfig(data) {
  return request({
    url: '/camera/modifyConfig',
    method: 'post',
    data: data,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}


export function exportApi(data) { // 导出下载接口
  return request({
    url: '/camera/download',
    method: 'post',
    data: data,
    responseType: 'blob',
    headers: {
      "Content-Type": "application/json;"
    }
  })
}


export function importDeviceApi(data) { // 导入下载接口
  return request({
    url: '/camera/upload',
    method: 'post',
    data: data,
    headers: {
      "Content-Type": "multipart/form-data"
    }
  })
}






