<template>
  <div v-if="props.formItemList.length > 0" class="dialog-search">
    <el-row class="search-container" justify="space-between" align="middle">
      <el-form ref="ruleForm" :inline="true" :model="searchMap" class="demo-form-inline" label-position="left"
        :style="getStyleMaginFun()">
        <el-row :gutter="20" class="form-row">
          <el-col :span="item.span" v-for="(item, index) in props.formItemList" :key="index">
            <el-form-item v-show="index < 0 || hideMap" :label="getLanguageType(item.label)"
              :style="{ 'width': item.width + 'px', 'paddingLeft': item.padding + 'px' }">

              <el-select v-if="item.type == 'selectFun'" clearable filterable v-model="searchMap[item.param]"  @change="onDeviceBindChangeI"
                :placeholder="$t('label.PleaseSelect')">
                <el-option v-for="selectItem in item.data" :key="selectItem.value"
                  :label="getLanguageSlecetype(item.label, selectItem.label)" :value="selectItem.value" />
              </el-select>

              <el-select v-if="item.type == 'SelectProductLine'" clearable filterable v-model="searchMap[item.param]"  @change="ChangeProductLine"
                :placeholder="$t('label.PleaseSelect')">
                <el-option v-for="selectItem in item.data" :key="selectItem.value"
                  :label="getLanguageSlecetype(item.label, selectItem.label)" :value="selectItem.value" />
              </el-select>

              <el-select v-if="item.type == 'selectFunII'" clearable filterable v-model="searchMap[item.param]"  @change="onDeviceBindChangeII"
                :placeholder="$t('label.PleaseSelect')">
                <el-option v-for="selectItem in item.data" :key="selectItem.value"
                  :label="getLanguageSlecetype(item.label, selectItem.label)" :value="selectItem.value" />
              </el-select>

              <el-select v-if="item.type == 'selectFunWork'" clearable filterable v-model="searchMap[item.param]"  @change="onDeviceBindChangeWork"
                :placeholder="$t('label.PleaseSelect')">
                <el-option v-for="selectItem in item.data" :key="selectItem.value"
                  :label="getLanguageSlecetype(item.label, selectItem.label)" :value="selectItem.value" />
              </el-select>

              <el-select v-if="item.type == 'select'" clearable filterable v-model="searchMap[item.param]"  @change="onDeviceBindChange"
                :placeholder="$t('label.PleaseSelect')">
                <el-option v-for="selectItem in item.data" :key="selectItem.value"
                  :label="getLanguageSlecetype(item.label, selectItem.label)" :value="selectItem.value" />
              </el-select>
              <el-input v-if="item.type == 'input'" v-model="searchMap[item.param]" :label="item.label"
                :placeholder="$t('label.input') + getLanguageType(item.label)" />
              <el-date-picker v-if="item.type == 'year'" v-model="searchMap[item.param]" :value="item.value" type="year"
                format="yyyy" value-format="yyyy" placeholder="请选择时间" />
              <!-- <el-date-picker v-if="item.type == 'date'" v-model="searchMap[item.param]" :value="item.value" type="date" value-format="yyyy-MM-dd" format="yyyy-MM-dd" placeholder="请选择时间" /> -->
              <el-date-picker v-if="item.type == 'date'" v-model="searchMap[item.param]" type="datetime"
                format="YYYY-MM-DD HH:mm:ss" date-format="YYYY-MM-DD" time-format="HH:mm:ss"
                style="width: 208px !important" />

                <el-date-picker
                  v-model="searchMap[item.param]"
                   v-if="item.type == 'daterange'"
                   format="YYYY-MM-DD HH:mm:ss" date-format="YYYY-MM-DD" time-format="HH:mm:ss"
                   style="width: 208px !important" 
                  type="daterange"
                  :align="right"
                  unlink-panels
                  :shortcuts="shortcuts"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期">
                </el-date-picker>  
              <!-- <el-date-picker v-if="item.type == 'datetime'" v-model="searchMap[item.param]" :value="item.value" type="datetime" format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss" placeholder="请选择时间" /> -->
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div v-if="props.formItemList.length > 0" class="search-buttons">
        <div v-for="(button, index) in searchbarButtons" :key="index">
           
          <el-button :type="button.buttonType" size="small" v-has-perm="button.perms" @click="handleClick(button)"
            class="btn-queryCls"> <i :class="button.iconClass"></i>{{ getLanguageType(button.text)
            }} </el-button>
        </div>
      </div>
    </el-row>
  </div>
</template>

<script setup>
import _ from 'lodash';
import { reactive, ref, onMounted, toRefs, toRaw, computed, watch } from "vue";
import { useI18n } from 'vue-i18n'
import { formatDate } from "@/utils";
let props = defineProps(["formItemList", 'app', 'searchbarButtons']);
let emit = defineEmits(["search", "selectionChange",'selectChange','selectChangeI','onDeviceBindChangeWork','ChangeProductLine']);
let searchMap = ref({});
import useStore from "@/store";
let hideMap = ref(true);
let separator = ref("~");
const debouncedSubmitForm = ref(null);
const debouncedAnotherAction = ref(null);
const { t } = useI18n()


const shortcuts = [
  {
    text: '最近一周',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setDate(start.getDate() - 7)
      return [formatDate(start), formatDate(end)]
    }
  },
  {
    text: '最近一个月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setMonth(start.getMonth() - 1)
      return [formatDate(start), formatDate(end)]
    }
  },
  {
    text: '最近三个月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setMonth(start.getMonth() - 3)
      return [formatDate(start), formatDate(end)]
    }
  },
  {
    text: '最近半年',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setMonth(start.getMonth() - 6)
      return [formatDate(start), formatDate(end)]
    }
  }
]


let searchMapBtnText = computed(() => {
  return hideMap.value ? "隐藏" : "显示";
});
onMounted(() => {
  setTimeout(function () {
    searchMap.value = initSearchMap(props.formItemList, false);
  }, 500);
  debouncedSubmitForm.value = _.debounce(onSubmit, 300); // 300 毫秒是延迟时间  
  debouncedAnotherAction.value = _.debounce(resetForm, 300); // 300 毫秒是延迟时间  
  // console.log("searchMap.value:",searchMap.value.destUnitName)
 // weekFun();
});

function getTime(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0'); // 月份从0开始，需要加1，并确保两位数
  const day = String(d.getDate()).padStart(2, '0'); // 确保两位数
  return `${year}-${month}-${day}`;
}

const handleClick = (data) => {
  if (data.type === 'search') {
    debouncedSubmitForm.value();
  } else {
    
    debouncedAnotherAction.value();
  }
};
function getStyleMaginFun() {
  return {
    width: '80%',
    flex: 1,
    margin: props.app?.colorStyle === 'light' ? '15px 8px 8px 8px' : '8px'
  }

}

// 最近一周
function weekFun(){
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 7);
  searchMap.value['startTime'] = [getTime(start), getTime(end)];
 
}

function initSearchMap(data, isreset) { 
  const initFormInline = {};
  
  for (const obj of data) {
    if (!isreset ) {
      if(obj.type == 'daterange'){
        initFormInline[obj.param] = searchMap.value['startTime'] 
      }else{
        initFormInline[obj.param] = obj.value;
      }
      
    } else {
      initFormInline[obj.param] = "";
    }
  }
  return initFormInline;
}
function getLanguageType(data) {
  return t(`label.${data}`) || data

}
function onDeviceBindChange(value){
  onSubmit()
  
}

function onDeviceBindChangeI(value) {

  searchMap.value.subproductlinecode = ''
  searchMap.value.SECTION = ''
   emit("selectChange", value);
}

function onDeviceBindChangeII(value) {
  var obj = {}
  obj.productlinecode = searchMap.value.productline
  obj.subproductlinecode = value
  searchMap.value.SECTION = ''
  emit("selectChangeI", obj);
}

function ChangeProductLine(value){
  console.log("wetete",searchMap.value)
  var obj = {}
  searchMap.value.subproductlinecode = ''
  emit("ChangeProductLine", value);
}

function onDeviceBindChangeWork(value){
  console.log('sdfsdfs',searchMap.value)
  searchMap.value.productline = ''
  searchMap.value.subproductlinecode = ''
  var obj = {}
  obj.workshop = value
  obj.productlinecode = searchMap.value.productline
  obj.subproductlinecode = searchMap.value.subproductlinecode
  
  emit("onDeviceBindChangeWork", obj);
}
function getLanguageSlecetype(data, res) {
  if (['OriginDevice', 'TerminalEquipment', 'TaskId', 'vehicleID', 'DepartureEquipment', 'DestinationDevice', 'CurrentDeviceCode', 'CarID', 'DaughterProductionLine'].includes(data)) {
    return
  }
  // console.log(props.app.language === 'zh-cn' ? '未知' : 'N/A','props.app.language');

  let textSelectObj = {
    '已预约': 'HaveAlreadyReserved',
    '未预约': 'NoAppointment',
    '搬送中': 'Transfering',
    '完成': 'complete',
    '等待中': 'waiting',
    '排队中': 'Bequeuing',
    'T型料架': 'T_Rack',
    '搬送完成': 'COMPLETED',
    '安装完成': 'INSTALLED',
    '等待搬出': 'WaitingToMoveOut',
    '等待搬入': 'WaitingToMoveIn',
    '冻结': 'Frozen',
    '非冻结': 'nonfreezing',
    '指标参数': 'IndexParameter',
    '设备参数': 'EquipmentParameter'
  }

  return textSelectObj[res] ? t(`label.${textSelectObj[res]}`) : typeStatus(res);
}
function typeStatus(data) {
  if (data === '未知') {
    return props.app.language === 'zh-cn' ? '未知' : 'NA'
  }
  return data

}
function doSearch() {
  emit("search", searchMap);
}
function onSubmit() {
  // debugger
  doSearch();
}
function resetForm() {
  searchMap.value = initSearchMap(props.formItemList, true);
  doSearch();
}
function getStyle(data) {
  // if (data.type === "date") {
  //   return {
  //     width: "208px",
  //   };
  // }
  return { width: "288px" };
}
// function showSearchMap() {
//   hideMap.value = !hideMap.value;
// }

//选择参数变化监测

watch(() => searchMap.value, (newValue, oldValue) => {
  handleSelectChange(newValue)
}, { deep: true });
watch(() => useStore().buttons, (newButtons) => {
  // 假设你有一个方法来重新渲染或更新按钮列表
  refreshButtonList(newButtons);
});
function handleSelectChange(value) {
  emit("selectionChange", value);
}

function clearSelectValue(value) {
  searchMap.value.forEach(item => {

  });
}

// 将方法暴露给父组件
defineExpose({
  weekFun
});
</script>

<style lang="less" scoped>
.btn-queryCls {
  background-image: var(--button-bg-gradient);
  box-shadow: var(--button-bg-shadow);
  border-radius: var(--button-border-radius);
  margin: 0 5px 0 0;
}

.btn-queryCls:hover {
  background-image: var(--button-bg-hover-gradient);
  box-shadow: var(--button-bg-hover-shadow);
  border-radius: var(--button-border-radius);
}

.btn-cancels {
  background-color: var(--btn-cancel-bg);
  color: var(--btn-cancel-text-color);
  // background: var(--button-bg-gradient);
  // background-image: var(--button-cancel-bg-gradien);
  border: var(--btn-cancel-border);
  box-shadow: var(--button-cancel-shadow);
  border-radius: var(--button-border-radius);
}

.btn-cancels :hover {
  color: var(--button-hover-color) !important;
}

:deep(.el-input, .el-select, .el-date-editor) {
  width: 100% !important;
  color: wheat !important;
}

:deep(.el-form-item) {
  width: 100%;
}
:deep(.el-date-table td.in-range .el-date-table-cell)
{
  //background-color：#051d41 !important  ;
  background-color: #051d41 !important;
}

.search-container {
  display: flex;
  align-items: center;
  height: var(--search-container-height);
  margin-top: var(--search-container-margin-top)
    /* 垂直居中 */
}

.demo-form-inline {
  flex: 1;
  /* 让表单占据剩余空间 */
  padding: 0 0 0 13px;
}

.search-buttons {
  display: flex;
  justify-content: end;
  margin: var(--search-buttons-magin)
}

.form-row {
  display: flex;
  flex-wrap: wrap;
  /* 如果需要换行 */
}

.dialog-search {
  margin: var(--dialog-search-margin);
  height: var(--dialog-search-height);
  background: var(--dialog-search-bg);
  box-shadow: var(--dialog-search-box-shadow)
}

:deep(.el-date-editor .el-range-input) {
  
  color: white !important;
}
.el-date-editor .el-range-input{
  color:white !important;
}

</style>
