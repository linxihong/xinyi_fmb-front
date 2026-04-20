<!-- <svg class="waves" width="200" height="1400" viewBox="0 0 200 1400"> -->
<!-- <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" :transform="'scale(' + scaleFactorX + ',' + scaleFactorY + ')'">
<rect width="100" :height="getHeight" :fill="getSize2" fill-opacity="0.1" stroke-opacity="1.0" :stroke="getSize2" />
<svg viewBox="0 0 100 800" width="100" height="800">
  <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"/>
</svg>
<svg class="parallax" viewBox="0 0 120 12000" width="120" height="12000" >
  <use xlink:href="#gentle-wave" x="88" y="0" fill="rgba(255,255,255,0.7" width="40" height="80"/>
  <use xlink:href="#gentle-wave" x="88" y="3" fill="rgba(255,255,255,0.5)" width="40" height="80"/>
  <use xlink:href="#gentle-wave" x="88" y="5" fill="rgba(255,255,255,0.3)" width="40" height="80"/>
  <use xlink:href="#gentle-wave" x="88" y="7" fill="#fff" />
</svg>
</g> -->
<!-- </svg> -->


 <!-- 第一版 -->
<!-- <svg class="waves" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
<defs>
<path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
</defs>
<g class="parallax">
<use xlink:href="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.7" />
<use xlink:href="#gentle-wave" x="48" y="3" fill="rgba(255,255,255,0.5)" />
<use xlink:href="#gentle-wave" x="48" y="5" fill="rgba(255,255,255,0.3)" />
<use xlink:href="#gentle-wave" x="48" y="7" fill="#fff" />
</g>
</svg> -->


<!-- 第一版 样式 -->

<!-- /* Animation */

.parallax > use {
  animation: move-forever 25s cubic-bezier(.55,.5,.45,.5)     infinite;
}
.parallax > use:nth-child(1) {
  animation-delay: -2s;
  animation-duration: 7s;
}
.parallax > use:nth-child(2) {
  animation-delay: -3s;
  animation-duration: 10s;
}
.parallax > use:nth-child(3) {
  animation-delay: -4s;
  animation-duration: 13s;
}
.parallax > use:nth-child(4) {
  animation-delay: -5s;
  animation-duration: 20s;
}
@keyframes move-forever {
  0% {
   transform: translate3d(-90px,0,0);
  }
  100% { 
    transform: translate3d(85px,0,0);
  }
}
/*Shrinking for mobile*/
@media (max-width: 768px) {
  .waves {
    height:40px;
    min-height:40px;
  }
  .content {
    height:30vh;
  }
  h1 {
    font-size:24px;
  }
} -->



<!-- // 使用 Promise.all 同时调用两个请求
Promise.all([
  CameraAndParameterList(p), // 调用相机列表的 API
  getIotSingleMachineParameterValue(p), // 调用参数列表的 API
])
  .then(([cameraResponse, parameterResponse]) => {
    // 当两个请求都成功完成时，这里会被调用
    // cameraResponse 和 parameterResponse 分别是两个请求的响应
    console.log("Camera List:", cameraResponse);
    console.log("Parameter List:", parameterResponse);
    // let res = [...]

})
  .catch((error) => {
    // 如果任何一个请求失败，这里会被调用
    console.error("Error occurred:", error);
  }); -->

























<!-- 第二版 -->
<!-- <div class="wrapper">
  <h3>animated svg</h3>
  <div>
    <div class="wave-svg-shape">
      <svg class="wave-svg" xmlns="http://www.w3.org/2000/svg" id="738255fe-a9fa-4a5e-963a-8e97f59370ad" data-name="3-waves" viewBox="0 0 600 215.43"><title>wave shape</title><path class="871c1787-a7ef-4a54-ad03-3cd50e05767a" d="M639,986.07c-17-1-27.33-.33-40.5,2.67s-24.58,11.84-40.46,15c-13.56,2.69-31.27,2.9-46.2,1.35-17.7-1.83-35-9.06-35-9.06S456,987.07,439,986.07s-27.33-.33-40.5,2.67-24.58,11.84-40.46,15c-13.56,2.69-31.27,2.9-46.2,1.35-17.7-1.83-35-9.06-35-9.06S256,987.07,239,986.07s-27.33-.33-40.5,2.67-24.58,11.84-40.46,15c-13.56,2.69-31.27,2.9-46.2,1.35-17.7-1.83-35-9.06-35-9.06v205.06h600V996S656,987.07,639,986.07Z" transform="translate(-76 -985)"></path></svg>
    </div>
  </div>
</div>
 -->

<!-- 第二版 样式 -->
<!-- body > .wrapper {
  margin: 50px auto;
  vertical-align: top;
  text-align: center;
}
h3 {
  margin-bottom: 50px;
}
body > .wrapper > div {
  width: 100px;
  height: 100px;
  overflow: hidden;
  display: block;
  margin: 0 auto;
  position: relative;
}
.wave-svg-shape {
  position: absolute;
  top: 0;
  left: 0;
  width: 300px;
  height: 100%;
  overflow: hidden;
  transform: translateX(-100px);
  animation: fillUpSvg 10s ease-in-out infinite;
}
.wave-svg-shape .wave-svg {
  width: 100%;
  height: auto;
  overflow: hidden;
  float: left;
  fill: #00A1DF;
  margin: 0;
  animation: waveSvgAnim 1s linear infinite;
}
@keyframes fillUpSvg {
0% {
  transform: translateY(calc(100px/2)) scaleY(0);
}
50% {
  transform: translateY(0) scaleY(1);
}
100% {
  transform: translateY(calc(100px/2)) scaleY(0);
}
}
@keyframes waveSvgAnim {
0% {
  transform: translateX(calc(-100px * 2));
}
100% {
  transform: translateX(100px * 2);
}
} -->