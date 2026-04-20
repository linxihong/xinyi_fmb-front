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

export function createCarrier(params) {
  return request({
    url: '/carrier/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function editCarrier(params) {
  return request({
    url: '/carrier/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function deleteCarrier(params) {
  return request({
    url: '/carrier/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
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