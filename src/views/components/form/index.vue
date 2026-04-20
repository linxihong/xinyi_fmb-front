<template>
  <div>
    <el-form :model="form" :rules="rules" ref="formRef">
      <div style="display: flex; justify-content: space-around; flex-wrap: wrap">
        <!-- 
           输入框配置项
           - placeholder 占位符
           - isDisabled 是否不可操作 默认false
           - isClearable 是否可清空输入框 默认false
           - isPassword 是否是密码输入 默认false
           - inpType 输入框类型
           - rows 多行输入行数
           - isShowWordLimit 是否展示字数统计 默认false
           - maxlength 最大输入字符数
      -->
        <el-form-item v-for="item in formItems" :key="item.prop" :label="item.label" :prop="item.prop" :style="{ width: item.width }" class="select_cls_dialog select_cls_dialog_max">
          <el-input v-if="item.type === 'input'" v-model="form[item.prop]" :disabled="item.isDisabled" />
          <!-- 
           下拉配置项
           - placeholder 占位符
           - isDisabled 是否不可操作 默认false
           - isClearable 是否可清空选择器 默认false
           - isMultiple 是否多选 默认false
           - multipleLimitNum 多选时设置最大选择数量 默认0
           - isFilterable 是否可搜索 默认false
      -->
          <el-select v-if="item.type === 'select'" v-model="form[item.prop]" placeholder="请选择" :style="{ width: item.width }" class="select_cls_dialog">
            <el-option v-for="option in item.option" :key="option.value" :label="option.label" :value="option.value" />
          </el-select>
          <!-- 
           级联选择器配置项
           - placeholder 占位符
           - isDisabled 是否不可操作 默认false
           - isClearable 是否可清空选择器 默认false
           - cascaderProps 配置选项详见elemenntui {}
      -->

          <el-cascader v-if="item.type === 'cascader'" :placeholder="'请选择' + item.label" v-model="form[item.prop]" { width: item.width }" :disabled="item.isDisabled" :options="item.option" :props="item.cascaderProps"></el-cascader>
          <!-- 
           单选配置项
           - isDisabled 是否不可操作 默认false
      -->
          <el-radio-group v-if="item.type === 'radio'" v-model="form[item.prop]" :disabled="item.isDisabled" :style="{ width: item.width }">
            <el-radio v-for="option in item.option" :key="option.value" :label="option.label">{{ option.value }}</el-radio>
          </el-radio-group>
          <!-- 
           多选配置项
           - isDisabled 是否不可操作 默认false
      -->
          <el-checkbox-group v-if="item.type === 'checkbox'" v-model="form[item.prop]" :disabled="item.isDisabled" :style="{ width: item.width }">
            <el-checkbox v-for="(item, index) in item.option" :label="item" :key="index">{{ item }}</el-checkbox>
          </el-checkbox-group>

          <!-- 
           时间选择器配置项
           - isDisabled 是否不可操作 默认false
           - isClearable 是否可清空选择器 默认false
           - timeFormat 时间格式
           - isRange 是否为时间范围 默认false
      -->
          <el-time-picker v-if="item.type === 'timePicker'" v-model="form[item.prop]" :style="{ width: item.width }" :placeholder="'请选择' + item.label" :disabled="item.isDisabled" :clearable="item.isClearable" :format="item.timeFormat" :is-range="item.isRange" range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间"> </el-time-picker>
          <!-- 
           日期选择器配置项
           - isDisabled 是否不可操作 默认false
           - isClearable 是否可清空选择器 默认false
           - dateFormat 日期格式
           - dateType 显示类型 year/month/date/dates/months/years week/datetime/datetimerange/ daterange/monthrange  daterange选择日期范围
      -->
          <el-date-picker v-if="item.type === 'datePicker'" v-model="form[item.prop]" :placeholder="'请选择' + item.label" :style="{ width: item.width }" :disabled="item.isDisabled" :clearable="item.isClearable" :format="item.dateFormat" :type="item.dateType" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"> </el-date-picker>

          <!-- 
           数字配置项
           - isDisabled 是否不可操作 默认false
      -->
          <el-input-number v-if="item.type === 'number'" v-model="form[item.prop]" :disabled="item.isDisabled" :style="{ width: item.width }" />
          <!-- 可以继续添加其他类型的表单项 -->
        </el-form-item>
      </div>
    </el-form>
    <div class="dialog_bottom_btn">
      <el-button @click="resetForm()">取消</el-button>
      <el-button type="primary" @click="submitForm()">确定</el-button>
    </div>
  </div>
</template>  
    
  <script setup>
import { ref, reactive } from "vue";
const props = defineProps({
  formItems: {
    type: Object,
    default: () => ({}),
  },
  ruleForm: {
    type: Object,
    default: () => {
      return {};
    },
  },
  rules: {
    type: Object,
    default: () => {
      return {};
    },
  },
});
const formRef = ref(null);
const form = reactive({});
const emit = defineEmits(["submitForm"]);

const submitForm = () => {
  emit("submitForm", form);
};
const resetForm = () => {
  emit("cancel", false);
};
</script>  
    
  <style scoped>
.dialog_bottom_btn {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
}
.select_cls_dialog_max {
  /* width: 220px; */
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>