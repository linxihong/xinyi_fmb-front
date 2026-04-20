<template>
    <div class="es-containers">
        <div class="es-tools">
            <!-- <el-button type="primary">组合</el-button>
            <el-button type="primary">拆分</el-button> -->
        </div>
        <div class="es-editor es-container" @mousedown="onEditorMouseDown">
            <!-- <GridRect> -->
            <!-- <Area ref="areaRef" @move="onAreaMove" @up="onAreaUp" > -->
            <!-- <Drager v-for="item, index in data.componentList" v-bind="item" :snapToGrid="snapToGrid" :gridX="gridX"
                :gridY="gridY" @change="onChange($event, item)" @drag-start="onDragstart(index)" @drag-end="onDragEnd"
                @drag="onDrag" @click.stop @mousedown.stopop style="color: red;border: 5px solid greenyellow;z-index: 9999;" boundary>
                <component :is="item.component!">{{ item.text }}</component>
            </Drager> -->
            <Area ref="areaRef" @move="onAreaMove" @up="onAreaUp" />
            <div v-show="markLine.left" class="es-markline-left" :style="{ left: markLine.left + 'px' }"></div>
            <div v-show="markLine.top" class="es-markline-top" :style="{ top: markLine.top + 'px' }"></div>
            

        </div>
        <div class="es-rightList">
            333
            <!-- <el-button type="primary">组合</el-button>
            <el-button type="primary">拆分</el-button> -->
        </div>
    </div>
</template>

<script setup lang='ts'>
import { ref, reactive } from 'vue'
import GridRect from './components/index.vue'
// import Drager, { DragData } from 'es-drager'
import Area from './components/Area.vue'
import { ComponentType } from '@/components/types'

interface EditorState {
    componentList: ComponentType[]
}

const data = ref<EditorState>({
    componentList: [
        {
            component: 'div',
            text: 'div1',
            width: 100,
            height: 100,
            left: 100,
            top: 100
        },
        {
            component: 'div',
            text: 'div2',
            width: 100,
            height: 100,
            top: 200,
            left: 300
        },
        {
            component: 'div',
            text: 'div3',
            width: 100,
            height: 100,
            top: 300,
            left: 400
        }
    ]
})
const markLine = reactive({
    left: null,
    top: null
})

const lines = ref({ x: [], y: [] })
const snapToGrid = ref(true)
const gridX = ref(20)
const gridY = ref(20)
const areaRef = ref()
const currentIndex = ref(-1)
// 每次拖拽移动的距离
const areaSelected = ref(false)
const extraDragData = ref({
    prevLeft: 0,
    prevTop: 0
})
/**
 * 计算辅助线的位置
 */
function calcLines() {
    const lines: any = { x: [], y: [] }
    // 当前拖拽元素大小
    const { width, height } = data.value.componentList[currentIndex.value!] as any

    // 循环遍历画布所有元素，将除当前拖拽元素外所有其它元素生成辅助线的位置保存，每个元素x和y都会有5种
    data.value.componentList.forEach((block, i: number) => {
        if (currentIndex.value! === i) return
        const { top: ATop, left: ALeft, width: AWidth, height: AHeight } = block as any

        lines.x.push({ showLeft: ALeft, left: ALeft })
        lines.x.push({ showLeft: ALeft + AWidth, left: ALeft + AWidth })
        lines.x.push({ showLeft: ALeft + AWidth / 2, left: ALeft + AWidth / 2 - width / 2 })
        lines.x.push({ showLeft: ALeft + AWidth, left: ALeft + AWidth - width })
        lines.x.push({ showLeft: ALeft, left: ALeft - width })

        lines.y.push({ showTop: ATop, top: ATop })
        lines.y.push({ showTop: ATop, top: ATop - height })
        lines.y.push({ showTop: ATop + AHeight / 2, top: ATop + AHeight / 2 - height / 2 })
        lines.y.push({ showTop: ATop + AHeight, top: ATop + AHeight })
        lines.y.push({ showTop: ATop + AHeight, top: ATop + AHeight - height })
    })

    return lines
}
function onDragEnd() {
    markLine.top = null
    markLine.left = null
}
function onDragstart(index: number) {
    currentIndex.value = index
    lines.value = calcLines()
    if (!areaSelected.value) { // 如果是区域选中状态
        // 将上一次移动元素变为非选
        data.value.componentList.forEach((item: ComponentType) => item.selected = false)
    }

    const current = data.value.componentList[index]
    // 选中当前元素
    current.selected = true
    // 记录按下的数据，为了计算多个选中时移动的距离
    extraDragData.value.prevLeft = current.left!
    extraDragData.value.prevTop = current.top!

    currentIndex.value = index
}

function onDrag(dragData: DragData) {
    markLine.top = null
    markLine.left = null
    for (let i = 0; i < lines.value.y.length; i++) {
        const { top, showTop } = lines.value.y[i]

        if (Math.abs(top - dragData.top) < 5) {
            markLine.top = showTop
            break
        }
    }

    for (let i = 0; i < lines.value.x.length; i++) {
        const { left, showLeft } = lines.value.x[i]

        if (Math.abs(left - dragData.left) < 5) {
            markLine.left = showLeft
            break
        }

    }
    const disX = dragData.left - extraDragData.value.prevLeft
    const disY = dragData.top - extraDragData.value.prevTop


    // 如果选中了多个
    data.value.componentList.forEach((item: ComponentType, index: number) => {
        if (item.selected && currentIndex.value !== index) {
            item.left! += disX
            item.top! += disY
        }
    })

    extraDragData.value.prevLeft = dragData.left
    extraDragData.value.prevTop = dragData.top
}
function onChange(dragData: DragData, item: ComponentType) {
    Object.keys(dragData).forEach((key) => {
        item[key as keyof DragData] = dragData[key as keyof DragData]
    })
}
// 松开区域选择
function onAreaUp() {
    areaSelected.value = data.value.componentList.some((item: ComponentType) => item.selected)

    // 如果区域有选中元素
    if (areaSelected.value) {
        setTimeout(() => {
            document.addEventListener('click', () => {
                areaSelected.value = false
            }, { once: true })
        })
    }
}
// 编辑器鼠标按下事件
function onEditorMouseDown(e: MouseEvent) {
    let flag = false
    data.value.componentList.forEach((item: ComponentType) => {
        // 如果有选中的元素，取消选中
        if (item.selected) {
            item.selected = false
            flag = true
        }
    })
    if (!flag) {
        areaRef.value.onMouseDown(e)
    }
}

function onAreaMove(areaData: DragData) {
    for (let i = 0; i < data.value.componentList.length; i++) {
        const item = data.value.componentList[i] as Required<ComponentType>
        // 包含left
        const containLeft = areaData.left < item.left && areaData.left + areaData.width > item.left + item.width
        // 包含top
        const containTop = areaData.top < item.top && areaData.top + areaData.height > item.top + item.height
        if (containLeft && containTop) {
            item.selected = true
        } else {
            item.selected = false
        }
    }
}
</script>

<style>
/* .es-container {
    position: relative;
    width: 1000px;
    height:500px;
} */
</style>
<style lang='scss' scoped>
.es-containers {
    display: flex;
    justify-content: space-between;
    width: 100%;
    height: 100%;
}

.es-container {
    border: 1px solid #ccc;
    background:
        -webkit-linear-gradient(top, transparent calc(var(--es-grid-height) - 1px), #ccc var(--es-grid-height)),
        -webkit-linear-gradient(left, transparent calc(var(--es-grid-width) - 1px), #ccc var(--es-grid-width));
    background-size: var(--es-grid-width) var(--es-grid-height);
    width: 800px;
    height: 100%;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);

    [class^=es-markline] {
        position: absolute;
        z-index: 9999;
        // width: 15px;
        background-color: #00cfbe;
    }

    .es-markline-left {
        height: 100%;
        width: 1px;
        top: 0;
    }

    .es-markline-top {
        width: 100%;
        height: 1px;
        left: 0;
    }
}

.es-tools {
    justify-content: flex-start;
    width: 200px;
    height: 100%;
    background-color: rebeccapurple;

}

.es-editor {
    width: 1490px;
    height: 100%;
    background-color: #ccc;
}

.es-rightList {
    width: 200px;
    height: 100%;
    background-color: greenyellow;
}
</style>