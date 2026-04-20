<template>
    <div class="tooltip">
        <div class="tooltip_row"  v-for="(item) in content" :key="item.id">
            <div class="tooltip_col_left"> {{ item.label }}</div> 
            <div class="tooltip_col_right"> {{ item.value }}</div>
            <!-- <el-row type="flex" gutter="20" v-for="(item) in content" :key="item.id">
                <el-col span="3">
                    <el-row justify="start" >
                        {{ item.label }}
                    </el-row>
                </el-col>
                <el-col span="12">
                    <el-row justify="end">
                        {{ item.value }}
                    </el-row>
                </el-col>
            </el-row> -->
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted, reactive, toRefs, nextTick } from 'vue';

const content: any = ref(null);

defineExpose({ refresh })

function refresh(params: any[]) {
    content.value = params;
}
</script>

<style scoped>
.tooltip {
    background-color: #ffffff;
    color: #000;
    text-align: center;
    border-radius: 6px;
    padding: 10px;
    width: 100%;
    box-shadow: 3px 3px 3px rgba(0, 0, 0, .07);
    border-left: 1px solid rgba(0, 0, 0, .07);
    border-top: 1px solid rgba(0, 0, 0, .07);
    font-size: 12pt;
}
.tooltip_row{
    display: flex;
    justify-content: space-around;
    margin: 5px;
}
.tooltip_col_left{
    display: flex;
    flex: 3;
    justify-content: flex-start;
}
.tooltip_col_right{
    display: flex;
    flex: 7;
    justify-content: flex-end;
}
</style>