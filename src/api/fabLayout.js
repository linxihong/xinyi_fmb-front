// import request from '@zxy/zisemi-service';
import request from '@/utils/request';

// svg保存
export function SaveSvgS(datas) {
  return request({
    url: '/auth/fabLayout/save',
    method: 'post',
    data: datas,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

//获取布局详情
export function getFabLayoutData(ids) {
  return request({
    url: '/auth/fabLayout/get/' + ids,
    method: 'get',
  })
}

//获取所有post信息
export function getAllEqportLists() {
  return request({
    url: '/auth/equipment/getEquipmentByKind/PORT',
    method: 'get',
  })
}


//根据设备类型(kind)获取设备信息(id,name)
export function getEquipmentByKind(kind) {
  return request({
    url: '/auth/equipment/getEquipmentByKind/simplify/' + kind,
    method: 'get',
  })
}

//查询设备信息
export function getStatesform(names) {
  return request({
    url: '/auth/equipment/detailByName/' + names,
    method: 'get',
  })
}


//查询工厂布局建模实时监控
export function getMonitorStates(ids) {
  return request({
    url: '/auth/fabLayout/monitor/' + ids,
    method: 'get',
  })
}

export function createFabLayout(params) {
  return request({
    url: '/layout/create',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function editFabLayout(params) {
  return request({
    url: '/layout/modify',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function deleteFabLayout(params) {
  return request({
    url: '/layout/delete',
    method: 'post',
    data: params,
    headers: {
      "Content-Type": "application/json;"
    }
  })
}

export function getFabLayoutList(params) {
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

export function modifyList(params) {
  const data = request({
      url: '/parameter/modifyList',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}
export function deleteCode(params) {
  const data = request({
      url: '/parameter/deleteCode',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}


export function getLayoutList(kind) {
  return request({
    url: `/layout/getLayoutList?layoutName=${kind?kind : ''}`,
    method: 'get',
  })
}

export function release(params) {
  const data = request({
      url: '/layout/release',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}

export function modifyParamLayoutCode(params) {
  const data = request({
      url: '/parameter/modifyParamLayoutCode',
      method: 'post',
      data: params,
      headers: {
        "Content-Type": "application/json;"
      }
  })
  return data
}

export function getLayout(kind) {
  return request({
    url: `/layout/getLayout`,
    method: 'get',
  })
}



export function getGlassInracksData(kind) {
  return request({
    url: `/layout/getGlassInracksData`,
    method: 'get',
  })
}

export function getgetLkBoxInfo(kind) {
  return request({
    url: `/layout/getLkBoxInfo`,
    method: 'get',
  })
}