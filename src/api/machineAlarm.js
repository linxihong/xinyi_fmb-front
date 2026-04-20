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

export function createMachineAlarm(params) {
  return request({
    url: '/machineAlarm/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function editMachineAlarm(params) {
  return request({
    url: '/machineAlarm/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function deleteMachineAlarm(params) {
  return request({
    url: '/machineAlarm/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}



