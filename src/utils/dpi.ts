export function getDpi() {
  let dpi = 72;
  const inch = document.createElement("div");
  inch.style.width = "1in"; // 将div的尺寸设置为1英寸后，它会自动根据设备的分辨率进行缩放
  document.body.appendChild(inch);
  dpi = inch.offsetWidth;
  document.body.removeChild(inch);
  return dpi;
}