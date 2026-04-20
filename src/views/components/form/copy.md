<!-- 
<template>
    <div>
      <el-form
        :model="ruleForm"
        :rules="rules"
        :label-position="fromConfig.lebPosition"
        ref="ruleForm"
        :label-width="fromConfig.lebWidth"
        :size="fromConfig.lebSize"
        class="demo-ruleForm"
      >
        <el-form-item
          v-for="(item, index) in fromTermPage"
          :key="index"
          :label="item.label"
          :prop="item.prop"
        >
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
          <el-input
            v-if="item.type === 'input'"
            :placeholder="'请输入' + item.label"
            v-model="ruleForm[item.prop]"
            :style="{ width: item.width }"
            :disabled="item.isDisabled"
            :clearable="item.isClearable"
            :show-password="item.isPassword"
            :type="item.inpType"
            :rows="item.rows"
            :show-word-limit="item.isShowWordLimit"
            :maxlength="item.maxlength"
          >
          </el-input>
          <!-- 
           选择器配置项
           - placeholder 占位符
           - isDisabled 是否不可操作 默认false
           - isClearable 是否可清空选择器 默认false
           - isMultiple 是否多选 默认false
           - multipleLimitNum 多选时设置最大选择数量 默认0
           - isFilterable 是否可搜索 默认false
      -->
  
          <el-select
            v-if="item.type === 'select'"
            :placeholder="'请选择' + item.label"
            v-model="ruleForm[item.prop]"
            :style="{ width: item.width }"
            :disabled="item.isDisabled"
            :multiple="item.isMultiple"
            :filterable="item.isFilterable"
          >
            <el-option
              v-for="option in item.option"
              :key="option.id"
              :label="option.value"
              :value="option.id"
            ></el-option>
          </el-select>
  
          <!-- 
           级联选择器配置项
           - placeholder 占位符
           - isDisabled 是否不可操作 默认false
           - isClearable 是否可清空选择器 默认false
           - cascaderProps 配置选项详见elemenntui {}
      -->
  
          <el-cascader
            v-if="item.type === 'cascader'"
            :placeholder="'请选择' + item.label"
            v-model="ruleForm[item.prop]"
            :style="{ width: item.width }"
            :disabled="item.isDisabled"
            :options="item.option"
            :props="item.cascaderProps"
          ></el-cascader>
  
          <!-- 
           单选配置项
           - isDisabled 是否不可操作 默认false
      -->
          <el-radio-group
            v-if="item.type === 'radio'"
            v-model="ruleForm[item.prop]"
            :disabled="item.isDisabled"
          >
            <el-radio v-for="option in item.option" :key="option.id" :label="option.id">{{
              option.value
            }}</el-radio>
          </el-radio-group>
  
          <!-- 
           多选配置项
           - isDisabled 是否不可操作 默认false
      -->
          <el-checkbox-group
            v-if="item.type === 'checkbox'"
            v-model="ruleForm[item.prop]"
            :disabled="item.isDisabled"
          >
            <el-checkbox v-for="(item, index) in item.option" :label="item" :key="index">{{
              item
            }}</el-checkbox>
          </el-checkbox-group>
          <!-- 
           时间选择器配置项
           - isDisabled 是否不可操作 默认false
           - isClearable 是否可清空选择器 默认false
           - timeFormat 时间格式
           - isRange 是否为时间范围 默认false
      -->
          <el-time-picker
            v-if="item.type === 'timePicker'"
            v-model="ruleForm[item.prop]"
            :style="{ width: item.width }"
            :placeholder="'请选择' + item.label"
            :disabled="item.isDisabled"
            :clearable="item.isClearable"
            :format="item.timeFormat"
            :is-range="item.isRange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
          >
          </el-time-picker>
  
          <!-- 
           日期选择器配置项
           - isDisabled 是否不可操作 默认false
           - isClearable 是否可清空选择器 默认false
           - dateFormat 日期格式
           - dateType 显示类型 year/month/date/dates/months/years week/datetime/datetimerange/ daterange/monthrange  daterange选择日期范围
      -->
          <el-date-picker
            v-if="item.type === 'datePicker'"
            v-model="ruleForm[item.prop]"
            :placeholder="'请选择' + item.label"
            :style="{ width: item.width }"
            :disabled="item.isDisabled"
            :clearable="item.isClearable"
            :format="item.dateFormat"
            :type="item.dateType"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          >
          </el-date-picker>
        </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')">确定</el-button>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
          </el-form-item>
      </el-form>
    </div>
  </template>
  
  <script>
  export default {
    name: 'myForm',
    props: {
      // 表单属性配置项
      fromConfig: {
        type: Object,
        default: () => {
          return {
            // label位置   right/left/top
            lebPosition: 'right',
            // label位置宽度 px
            lebWidth: '100px',
            // 表单尺寸 medium / small / mini
            lebSize: 'small'
          }
        }
      },
      // 表单字段
      ruleForm: {
        type: Object,
        default: () => {
          return {}
        }
      },
      // 表单各类配置项
      fromTermPage: {
        type: Array,
        default: () => {
          return []
        }
      },
      // 表单校验项
      rules: {
        type: Object,
        default: () => {
          return {}
        }
      }
    },
    data() {
      return {}
    },
    created() {},
    methods: {
      // 表单提交
      submitForm(formName) {
        this.$refs.ruleForm.validate((valid) => {
          if (valid) {
            this.$emit('submitForm', this.ruleForm)
          } else {
            console.log('error submit!!')
            return false
          }
        })
      },
      resetForm(formName) {
        this.$refs[formName].resetFields()
      }
    }
  }
  </script>
  
  <style>
  </style>
  

  <myForm :fromConfig="fromConfig" :fromTermPage="fromTermPage" :rules="rules" :ruleForm="ruleForm" @submitForm="submitForm" > 
</myForm> -->

// 引入子组件
import myForm from '@/components/myForm.vue'

  components: {
    //声明子组件
    myForm
  },
  data() {
    return {
      fromConfig: {
        lebPosition: 'right',
        lebWidth: '80px',
        lebSize: 'small'
      },
      fromTermPage: [
        {label:"名称",prop:"name" ,type:"input",width:"80%",isClearable:true},
        {label:"选择",prop:"select" ,type:"select",width:"80%",option:[{id:1,value:"选项1"},{id:2,value:"选项2"}],isFilterable:true},
        {label:"级联选择",prop:"cascader" ,type:"cascader",width:"80%",isClearable:true,option:[],cascaderProps:{}},
        {label:"单选",prop:"radio" ,type:"radio",option:[{id:1,value:"单选1"},{id:2,value:"单选2"}]},
        {label:"多选",prop:"checkbox" ,type:"checkbox",option:["单选1","单选2","单选3"]},
        {label:"时间选择",prop:"timePicker", type:"timePicker",format:'HH:mm:ss',width:"80%"},
        {label:"日期选择",prop:"datePicker", type:"datePicker",dateFormat:'yyyy-MM-dd',width:"80%"},
        {label:"备注",prop:"notes" ,type:"input",width:"80%",isClearable:true,inpType:"textarea",rows:3},
      ],

      ruleForm:{
        name: '',
        select:"",
        cascader:"",
        radio:'',
        checkbox:[],
        timePicker:'',
        datePicker:'',
        notes:''
      },
      rules: {
        name: [
          { required: true, message: '请输入名称', trigger: 'blur' },
        ],
        select: [
          { required: true, message: '请选择', trigger: 'blur' },
        ],
        cascader:[
          { required: true, message: '请选择', trigger: 'blur' },
        ],
      }
    }
  },
  methods: {
    // 表单提交
    submitForm(data){
        console.log(data)

    }
  }
