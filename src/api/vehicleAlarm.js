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

export function createVehicleAlarm(params) {
  return request({
    url: '/vehicleAlarm/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function editVehicleAlarm(params) {
  return request({
    url: '/vehicleAlarm/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function deleteVehicleAlarm(params) {
  return request({
    url: '/vehicleAlarm/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}



