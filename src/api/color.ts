// import request from '@zxy/zisemi-service';
import request from '@/utils/request';

export function queryList(params:any) {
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

export function updateMachineStateColor(params:any) {
  const data = request({
      url: '/machine/updateMachineStateColor',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}


