// import request from '@zxy/zisemi-service';
import request from '@/utils/request';

export function queryCommon(params) {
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

export function getCommonList(params) {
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

export function createTransportJob(params) {
  return request({
    url: '/transportJob/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function editTransportJob(params) {
  return request({
    url: '/transportJob/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function deleteTransportJob(params) {
  return request({
    url: '/transportJob/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
export function cancelTransportJob(params) {
  return request({
    url: '/transportJob/cancel',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}


export function terminateTransportJob(params) {
  return request({
    url: '/transportJob/terminate',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function changedestTransportJob(params) {
  return request({
    url: '/transportJob/changedest',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
export function changePriority(params) {
  return request({
    url: '/transportJob/changePriority',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}
