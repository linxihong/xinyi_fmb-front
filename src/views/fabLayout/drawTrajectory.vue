
<template>
  <div class="container">
    <el-dialog v-model="drawTrajectoryVisible.visible" title="路线" width="47%" :before-close="handleDrawTrajectory" class="div_dialog2" style="position: absolute; top: 350px; left: 50%; height: 780px; transform: translate(-50%, -50%)">
      <canvas ref="myCanvas"></canvas>
      <!-- <div class="blinking-arrow">&rarr;</div> -->
    </el-dialog>
  </div>
</template>

<script>
import { ref, nextTick } from "vue";
export default {
  emits: ["handleClose"],
  props: ["drawTrajectoryVisible"],
  name: "CanvasAnimation",
  data() {
    return {
      arrowColor: "red", // 箭头的颜色
      arrowBlinking: false, // 控制箭头是否闪烁的布尔值
      arrowBlinkInterval: null, // 用于存储setInterval的返回值，以便可以清除它
      ctx: null,
      startImage: new Image(),
      endImage: new Image(),
      backgroundImage: new Image(),
      redCircleImage: new Image(),
      redCirclePath: [], // 新增的轨迹点数组
      obstacles: [
        { x: 100, y: 0, size: 15 },
        { x: 50, y: 50, size: 10 },
        { x: 100, y: 100, size: 10 },
        { x: 180, y: 100, size: 15 },
        { x: 150, y: 150, size: 10 },
        { x: 170, y: 210, size: 15 },
        { x: 250, y: 210, size: 15 },
        { x: 250, y: 260, size: 15 },
        { x: 380, y: 260, size: 15 },
      ],
      redCircleVisible: true,
      redCircle: {
        x: 50,
        y: 10,
        speed: 0.6,
        direction: "right",
        visible: true,
      },
      animationRunning: true,
      status: "down",
    };
  },
  mounted() {
    this.startArrowBlinking();
  },
  // 如果需要，可以在beforeDestroy生命周期钩子中停止闪烁
  beforeDestroy() {
    this.stopArrowBlinking();
  },
  watch: {
    drawTrajectoryVisible: {
      handler: function (newVal, oldVal) {
        if (newVal.visible) {
          nextTick(() => {
            this.handleCreateCanvas();
            this.animationRunning = newVal.visible;
          });
        }
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    toggleArrowColor() {
      // 切换箭头颜色
      this.arrowColor = this.arrowColor === "red" ? "transparent" : "red";
    },
    startArrowBlinking() {
      // 停止之前可能存在的闪烁间隔
      if (this.arrowBlinkInterval) {
        clearInterval(this.arrowBlinkInterval);
        this.arrowBlinkInterval = null;
      }

      // 开始新的闪烁间隔
      this.arrowBlinkInterval = setInterval(() => {
        this.toggleArrowColor();
      }, 500); // 每500毫秒切换一次颜色
    },
    stopArrowBlinking() {
      // 停止闪烁
      if (this.arrowBlinkInterval) {
        clearInterval(this.arrowBlinkInterval);
        this.arrowBlinkInterval = null;
        // 可能还需要将箭头颜色重置为初始颜色
        this.arrowColor = "red";
        this.drawArrow(); // 绘制重置后的箭头
      }
    },
    drawArrow(ctx, direction) {
      var canvasWidth = this.canvas.width;
      var canvasHeight = this.canvas.height;
      var arrowLineWidth = 4; // 直线的线宽
      var arrowHeadWidth = 20; // 箭头头部的宽度
      var arrowHeadHeight = 15; // 箭头头部的高度（这里使用高度而不是大小，因为大小可能不直观）
      var startX, startY, endY;
      // 绘制直线（垂直线）
      if (direction === "up") {
        startX = 30; // 箭头从画布中间开始
        startY = canvasHeight / 2 + 50; // 箭头起始y坐标
        endY = canvasHeight / 2 - 100; // 箭头结束y坐标
      } else {
        // debugger
        // 默认是 'down'
        startX = 30;
        startY = 100;
        endY = 300;
      }
      // 绘制垂直线
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(startX, endY);
      ctx.lineWidth = arrowLineWidth;
      ctx.strokeStyle = this.arrowColor;
      ctx.stroke();

      // 绘制箭头头部
      var leftX = startX - arrowHeadWidth / 2; // 左侧顶点x坐标
      var rightX = startX + arrowHeadWidth / 2; // 右侧顶点x坐标
      const topY = endY - (direction === "up" ? -arrowHeadHeight : arrowHeadHeight);

      ctx.beginPath();
      ctx.moveTo(startX, endY); // 从直线终点开始
      ctx.lineTo(leftX, topY); // 左侧顶点
      ctx.lineTo(rightX, topY); // 右侧顶点
      ctx.closePath();
      ctx.fillStyle = this.arrowColor;
      ctx.fill(); // 填充箭头头部，使其变大
      // }
    },
    handleCreateCanvas() {
      this.canvas = this.$refs.myCanvas;
      this.ctx = this.canvas.getContext("2d");
      this.canvas.width = 400;
      this.canvas.height = 400;

      this.backgroundImage.src = "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fc-ssl.duitang.com%2Fuploads%2Fitem%2F202001%2F06%2F20200106101121_iJHav.jpeg&refer=http%3A%2F%2Fc-ssl.duitang.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1726302925&t=26fe3edc2cbda2b90788024df7366e91"; // 根据你的项目结构调整路径
      this.backgroundImage.onload = this.startAnimation;

      // ... 其他代码
      this.redCircleImage.src = "https://images.mfcad.com/tuzhi/2020/07/01/1593591512612.PNG@%21thumb"; // 替换为你的图片路径
      this.backgroundImage.onload = () => {
        if (this.redCircleImage.complete) {
          this.startAnimation();
        } else {
          this.redCircleImage.onload = this.startAnimation;
        }
      };

      this.startImage.src = "https://img2.baidu.com/it/u=2051575017,563773061&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500"; // 起点图片路径
      this.endImage.src = "https://bpic.51yuansu.com/pic2/cover/00/31/47/5810b7e673bb6_260.jpg"; // 终点图片路径
      if (this.backgroundImage.complete && this.startImage.complete && this.endImage.complete) {
        this.startAnimation();
      } else {
        this.backgroundImage.onload = () => {
          if (this.startImage.complete && this.endImage.complete) {
            this.startAnimation();
          }
        };
        this.startImage.onload = () => {
          if (this.backgroundImage.complete && this.endImage.complete) {
            this.startAnimation();
          }
        };
        this.endImage.onload = () => {
          if (this.backgroundImage.complete && this.startImage.complete) {
            this.startAnimation();
          }
        };
      }
    },
    drawRedCircle() {
      if (this.redCircleVisible) {
        this.ctx.beginPath();
        this.ctx.drawImage(this.redCircleImage, this.redCircle.x, this.redCircle.y, 30, 60); // 假设图片大小为20x20
        this.ctx.fill();
      }
    },
    updateRedCirclePosition() {
      if (this.status === "up") {
        // 从右下角向左上角移动
        if (this.redCircle.direction === "right") {
          this.redCircle.x -= this.redCircle.speed; // 向左移动
          if (this.redCircle.x <= 50) {
            // 假设50是起始x坐标
            this.redCircle.x = 50;
            this.redCircle.direction = "up"; // 改为向上移动
          }
        } else if (this.redCircle.direction === "up") {
          this.redCircle.y -= this.redCircle.speed; // 向上移动
          if (this.redCircle.y <= 10) {
            // 假设10是起始y坐标
            // 到达左上角
            this.redCircle.x = this.canvas.width - 30; // 重置x坐标到右下角x坐标
            this.redCircle.y = this.canvas.height - 50; // 重置y坐标到右下角y坐标
            this.redCircle.direction = "right"; // 重置方向
            // 清除之前的轨迹点（如果需要）
            this.redCirclePath = [];
            console.log("红色点已到达左上角，重新开始！");
          }
        }
      } else {
        // 从左上角向右下角移动
        if (this.redCircle.direction === "right") {
          this.redCircle.x += this.redCircle.speed; // 向右移动
          if (this.redCircle.x >= this.canvas.width - 30) {
            this.redCircle.x = this.canvas.width - 30;
            this.redCircle.direction = "down"; // 改为向下移动
          }
        } else if (this.redCircle.direction === "down") {
          this.redCircle.y += this.redCircle.speed; // 向下移动
          if (this.redCircle.y >= this.canvas.height - 50) {
            // 到达右下角
            this.redCircle.x = 50; // 重置x坐标到起始位置
            this.redCircle.y = 10; // 重置y坐标到起始位置
            this.redCircle.direction = "right"; // 重置方向
            // 清除之前的轨迹点（如果需要）
            this.redCirclePath = [];
            console.log("红色点已到达右下角，重新开始！");
          }
        }
      }

      // 碰撞检测逻辑
      for (var i = 0; i < this.obstacles.length; i++) {
        var obstacle = this.obstacles[i];
        if (this.redCircle.x < obstacle.x + obstacle.size && this.redCircle.x + 10 > obstacle.x && this.redCircle.y < obstacle.y + obstacle.size && this.redCircle.y + 10 > obstacle.y) {
          // 这里可以根据实际情况修改碰撞后的行为，例如随机改变方向
          if (this.redCircle.direction === "right") {
            this.redCircle.direction = "down";
          } else if (this.redCircle.direction === "down") {
            this.redCircle.direction = "right";
          }
        }
      }
      // 更新轨迹点
      this.redCirclePath.push({ x: this.redCircle.x, y: this.redCircle.y });
    },
    draw() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.drawImage(this.backgroundImage, 0, 0, this.canvas.width, this.canvas.height);
      // 根据 status 决定图片位置和轨迹点
      if (this.status === "up") {
        /// 箭头向上，起点在右下角，终点在左上角
        // 状态为 false，箭头向上
        this.ctx.drawImage(this.startImage, 0, 0, 40, 40); // 起点图片左上角
        this.ctx.drawImage(this.endImage, this.canvas.width - 40, this.canvas.height - 40, 40, 40);

        // 绘制轨迹线（从右下角到当前位置，但这里需要反向遍历路径）
        if (this.redCirclePath.length > 1) {
          this.ctx.beginPath();
          // 注意：由于我们是从右下角开始，我们需要从路径的最后一个点开始绘制
          this.ctx.moveTo(this.redCirclePath[this.redCirclePath.length - 1].x, this.redCirclePath[this.redCirclePath.length - 1].y);
          for (let i = this.redCirclePath.length - 2; i >= 0; i--) {
            this.ctx.lineTo(this.redCirclePath[i].x, this.redCirclePath[i].y);
          }
          this.ctx.strokeStyle = "black";
          this.ctx.lineWidth = 3;
          this.ctx.stroke();
        }
      } else {
        // 箭头向下，起点在左上角，终点在右下角
        // 状态为 true，箭头向下
        this.ctx.drawImage(this.startImage, 0, 0, 40, 40); // 起点图片左上角
        this.ctx.drawImage(this.endImage, this.canvas.width - 40, this.canvas.height - 40, 40, 40);

        // 绘制轨迹线（从左上角到当前位置）
        if (this.redCirclePath.length > 1) {
          this.ctx.beginPath();
          this.ctx.moveTo(this.redCirclePath[0].x, this.redCirclePath[0].y); // 起点设为轨迹线的第一个点
          for (let i = 1; i < this.redCirclePath.length; i++) {
            this.ctx.lineTo(this.redCirclePath[i].x, this.redCirclePath[i].y);
          }
          this.ctx.strokeStyle = "black";
          this.ctx.lineWidth = 3;
          this.ctx.stroke();
        }
      }
      // 绘制红色小球
      this.drawRedCircle();
      // 绘制箭头
      this.drawArrow(this.ctx, this.status);
      // 更新小球位置
      this.updateRedCirclePosition();
    },
    animate() {
      if (this.animationRunning) {
        // this.startArrowBlinking();
        //   if (this.someCondition) {
        //   this.startArrowBlinking();
        // } else {
        //   this.stopArrowBlinking();
        // }
        this.draw();
        requestAnimationFrame(this.animate);
      }
    },
    startAnimation() {
      this.animate();
    },

    handleDrawTrajectory() {
      this.resetCanvas();
      this.drawTrajectoryVisible.visible = false;
      this.$emit("handleClose", false);
    },
    resetCanvas() {
      // 清除canvas上的所有内容
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // 重置红色小球的位置和其他状态
      this.redCircle = {
        x: 50,
        y: 10,
        speed: 0.6,
        direction: "right",
        visible: true,
      };

      // 清空轨迹点数组
      this.redCirclePath = [];

      // 停止动画（如果需要）
      this.animationRunning = false;
    },
  },
};
</script>
