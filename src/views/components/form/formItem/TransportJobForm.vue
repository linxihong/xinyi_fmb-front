<template>  
  <el-form :ref="formRef" :model="internalFormData" :rules="rules" label-position="top">  
    <div style="display: flex; justify-content: space-between; flex-wrap: wrap">  
      <el-form-item  
        v-for="item in formItems"  
        :key="item.prop"  
        :label="item.label"  
        :prop="item.prop"  
      >  
        <component  
          :is="item.type"  
          v-model="internalFormData[item.modelPath]"  
          :options="item.options"  
          :placeholder="item.placeholder"  
          :disabled="item.disabled"  
          @change="item.onChange ? item.onChange($event) : null"  
          class="transportJobManagement_select_cls_dialog"  
          :size="item.size || 'small'"  
          v-bind="$attrs[item.type]"  
        />  
      </el-form-item>  
    </div>  
  </el-form>  
  
  <!-- <template #footer>  
    <el-button @click="cancel">{{ $t('label.Cancel') }}</el-button>  
    <el-button type="primary" @click="submitForm">{{ $t('label.save') }}</el-button>  
  </template>   -->
</template>  
  
<script>  
export default {  
  name: 'TransportJobForm',  
  props: {  
    formData: Object,  
    rules: Object,  
    formItems: Array,  
    formRef: String,  
    // 可以根据需要添加其他props  
  },  
  data() {  
    return {  
      internalFormData: { ...this.formData }, // 复制传入的数据  
    };  
  },  
  methods: {  
    cancel() {  
      this.$emit('cancel');  
    },  
    submitForm() {  
      this.$refs[this.formRef].validate((valid) => {  
        if (valid) {  
          this.$emit('submit', this.internalFormData);  
        } else {  
          console.log('error submit!!');  
          return false;  
        }  
      });  
    },  
    // 其他可能的方法...  
  },  
  watch: {  
    formData: {  
      deep: true,  
      handler(newVal) {  
        this.internalFormData = { ...newVal };  
      },  
    },  
  },  
};  
</script>  
  
<style scoped>  
/* 样式部分 */  
</style>