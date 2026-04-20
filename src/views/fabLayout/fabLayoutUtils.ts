// 该函数是针对那些需要锁定宽高比的组件使用
export function getScale(current: any, defaultValue: any) {

  if (current == undefined || defaultValue == undefined) {
    return DEFAULT_FACTOR;
  }

  return DEFAULT_FACTOR * (current / defaultValue);
}

// svg元素宽高与像素的兑换关系  此关系受到viewbox 与 canvas的宽高比
//  svgViewBox: '0 0 16300 9750',//视口位置
//  canvasWidthValue: 3260,//画板宽度
//  canvasHigthValue: 1950,//画板高度
const DEFAULT_FACTOR = 5;

