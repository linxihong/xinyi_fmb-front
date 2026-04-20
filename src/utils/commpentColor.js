/**
 * 动态改变组件颜色
 */
export function getComponentsColor(data) {
  let text = {
    'RUN': '#008000',
    'DOWN': '#ff0000',
    'PM': '#0000ff',
    'IDLE': '#ffff00',
    'PAUSE': '#ba7131'
  }
  return text[data] || '#91D8C2'
}