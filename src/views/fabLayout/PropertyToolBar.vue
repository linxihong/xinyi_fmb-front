<template>
  <div type="card" class="components-fab-property-layout">
    <el-collapse v-model="activeNamesx">
      <el-collapse-item :title="$t('label.Attributesetting')" name="1" :disabled="true">
        <!-- <el-collapse v-model="activeNames"> -->
        <!-- <el-collapse-item title="数据" name="2"> -->
        <div style="padding: 10px" v-if="selectSvgInfo != ''">
          <el-form label-position="left" label-width="70px">
            <el-form-item :label="$t('label.areaType')">
              <p>{{ selectSvgInfo.typeName }}</p>
            </el-form-item>
            <el-form-item :label="$t('label.OwnDevice')"
              v-if="selectSvgInfo.type != 'ParamValue' && selectSvgInfo.type !== 'JobOrder' && selectSvgInfo.type !== 'ParamBg' && selectSvgInfo.type !== 'IndexParameter'">
              <el-select filterable v-model="selectSvgInfo.svgStateID" placeholder="Select"
                @change="onDeviceBindChange">
                <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('label.Linebody')" v-if="selectSvgInfo.type == 'JobOrder'">
              <el-select filterable ref="newText2" v-model="selectSvgInfo.LineBody"
                :placeholder="$t('label.PleaseSelect') + $t('label.Linebody')">
                <el-option v-for="item in transModerList" :key="item.value" :label="item.label" :value="item.value">
                  <span style="float: left">{{ item.label }}</span>
                  <span style="float: right">{{ item.type }} </span>
                </el-option>
              </el-select>
            </el-form-item>

            <el-form-item label="标题" v-if="selectSvgInfo.type == 'JobOrder'">
              <el-input v-model="selectSvgInfo.JobOrderName" placeholder="请输入标题"/>
            </el-form-item>
          </el-form>
          <!-- <el-form-item :label="$t('label.ParameterName')" v-if="selectSvgInfo.typeName == 'ParamValue'">
          <el-select filterable ref="newText" v-model="selectSvgInfo.svgStateID" :placeholder="$t('label.ParameterName')">
            <el-option v-for="item in parameterList" :key="item.value" :label="item.label" :value="item.value">
              <span style="float: left">{{ item.label }}</span>
              <span style="float: right">{{ item.type }} </span>
            </el-option>
          </el-select>
        </el-form-item> -->
        </div>
      </el-collapse-item>
    </el-collapse>
    <!-- <el-collapse-item title="外观" name="1"> -->
    <div style="padding: 10px">
      <el-form label-position="left" label-width="70px">
        <el-badge v-if="selectSvgInfo.svgPositionX" :value="Math.floor(selectSvgInfo.svgPositionX || 0)" class="item"
          :max="getSwitchColor === 'light' ? 16300 : 65000" type="primary"></el-badge>
        <el-form-item :label="$t('label.X_axis')">
          <el-input-number v-model="selectSvgInfo.svgPositionX" controls-position="right" :min="0" :precision="0"
            :max="getSwitchColor === 'light' ? 16300 : 65000" placeholder="0"></el-input-number>
        </el-form-item>
        <el-badge v-if="selectSvgInfo.svgPositionY" :value="Math.floor(selectSvgInfo.svgPositionY || 0)" class="item"
          :max="getSwitchColor === 'light' ? 9750 : 13000" type="primary"></el-badge>
        <el-form-item :label="$t('label.Y_axis')">
          <el-input-number v-model="selectSvgInfo.svgPositionY" controls-position="right" :min="0" :precision="0"
            :max="getSwitchColor === 'light' ? 9750 : 13000" placeholder="0"></el-input-number>
        </el-form-item>
        <el-form-item :label="$t('label.breadth')">
          <el-input-number v-model="selectSvgInfo.width" controls-position="right" :min="1" :max="10000"
            placeholder="0"></el-input-number>
        </el-form-item>
        <el-form-item :label="$t('label.Altitude')">
          <el-input-number v-model="selectSvgInfo.height" controls-position="right" :min="1" :max="10000"
            placeholder="0"></el-input-number>
        </el-form-item>
        <el-form-item :label="$t('label.rotate')">
          <el-slider v-model="selectSvgInfo.angle" :min="0" :max="360" :step="45" />
        </el-form-item>
        <el-form-item :label="$t('label.text')" v-if="selectSvgInfo.type == 'LabelSvg'">
          <el-input v-model="selectSvgInfo.svgText" clearable :placeholder="$t('label.PleaseEnterText')" />
        </el-form-item>
      </el-form>
      <div style="margin-top: 5px;" v-if="selectSvgInfo.type == 'ParamValue'">
       <span style="color: #fff;font-size: 12px"> 运行参数选中项：</span>
        <el-table :data="getTableDataList" border style="width: 100%">
          <el-table-column prop="ALIASNAME" label="ALIASNAME" width="100" />
          <el-table-column prop="PARAMUNITCODE" label="PARAMUNITCODE" width="130" />
        </el-table>
      </div>
      <!-- <div style="display: flex; justify-content: space-between;margin: 10px;">
        <div @click="leftIocn">left</div>
        <div>top</div>
        <div>right</div>
      </div> -->
    </div>
  </div>
</template>
<script>

import { getFabLayoutList } from "@/api/fabLayout.js";
import { getParameterList } from "@/api/parameter";
import useStore from "@/store";
// import bus from "@/utils/mitt";
export default {
  emits: ["onDeviceBindEmit"],
  data() {
    return {
      activeNames: ["2", "1"],
      activeNamesx: ["1"],
      selectedValue: "",
      machineList: [],
      parameterList: [],
      transModerList: [],
      tableData: []
    };
  },
  created() {
    // this.tableData = 
    //  bus.off('kanno')
  },
  mounted() {
    // bus.on("kanno", (val) => {
    //   if (val) {
    //     this.activeNamesx = "3";
    //   }
    // });
    this.getMachineList();
    this.getTransModerList();
    // this.getParameters();
  },
  methods: {
    leftIocn() {
      // const gAnyList = document.querySelectorAll("g");
      // console.log(gAnyList,'gAnyListgAnyListgAnyListgAnyList');
      // console.log(this.svgLists,'0000000');
      // this.svgLists[0].svgPositionX = 0
      // this.svgLists[1].svgPositionX = 0

    },
    getTransModerList() {
      let p = {
        queryName: "GetLineNameList",
        versionCode: "V0001",
        bindMap: {
          "ENUMVALUE": ""
        },
      };
      getParameterList(p).then((res) => {
        this.transModerList = res.data.map((item) => {
          return { label: item.DESCRIPTION, value: item.ENUMVALUE };
        });
      });

    },
    getMachineList() {
      let p = {
        queryName: this.selectSvgInfo.type === "Stocker" ? "GetStorageMachineList" : "GetMachineNameList",
        versionCode: "V0001",
        bindMap: {},
      };
      const _this = this;
      getFabLayoutList(p).then((res) => {
        _this.machineList = res.data.map((item) => {
          return { label: item.ALIASNAME, value: item.MACHINENAME };
        });
      });
    },
    // getParameters(data) {
    //   let p = {
    //     queryName: "GetParameterList",
    //     versionCode: "V0001",
    //     bindMap: {
    //       MACHINENAME: data || "",
    //     },
    //   };

    //   getParameterList(p).then((res) => {
    //     let dataList = res?.data || [];
    //     let p = dataList.filter((item) => item.USEFLAG == "Y");

    //     this.parameterList = p.map((item) => {
    //       return { label: item.ALIASNAME, value: item.POINTCODE, type: item.PARAMETERTYPE };
    //     });
    //   });
    // },
    onDeviceBindChange(value) {
      this.$emit("onDeviceBindEmit", this.svgInfo);
    },
    // onTransModerChange(value) {
    //   this.$emit('onLineBodyEmit', this.svgInfo)
    //   // this.getParameters(value);
    // },
  },
  beforeUnmount() {
    // bus.off("kanno");
  },
  props: ["svgInfo"],
  computed: {
    selectSvgInfo() {
      return this.svgInfo;
    },
    getSwitchColor: {
      get() {
        return useStore().app.colorStyle;
      },
    },
    getTableDataList(){
      return this.selectSvgInfo.parameterlist
    }
  },
  watch: {
    "selectSvgInfo.svgStateID"(newVal) { },
    "selectSvgInfo.type"(newVal) {
      if (newVal) {
        this.getMachineList();
      }
    },
  },
};
</script>

<style lang="scss">
.components-fab-property-layout .el-form-item__label {
  color: #ffffff;
  height: 32px;
  display: flex;
  align-items: center;
}

.components-fab-property-layout .el-form-item__content {
  color: #ffffff;
}

.components-fab-property-layout .el-input-number--small {
  width: 100%;
}

.components-fab-property-layout .el-form-item {
  height: 32px;
}

.components-fab-property-layout .el-select__wrapper {
  background-color: transparent;
}

.components-fab-property-layout .el-input__wrapper {
  background-color: transparent;
  background: rgba(87, 93, 111, 0) !important;
  border: 1px solid rgba(87, 93, 111, 0.5) !important;
  box-shadow: none !important;
}

.components-fab-property-layout .el-input__wrapper>input {
  color: var(--txt-color) !important;
}

.components-fab-property-layout .el-form-item__content>input {
  background: rgba(87, 93, 111, 0) !important;
  border: 1px solid rgba(87, 93, 111, 0.5) !important;
  width: 100% !important;
}

.components-fab-property-layout .el-collapse-item .el-collapse-item__arrow {
  display: none
}
</style>
<style lang="scss" scoped>
:deep(.el-input__wrapper) {
  width: 100px;
}

:deep(.el-form-item__content p) {
  margin: 5px 0 5px 0;
  color: var(--txt-color);
}

:deep(.el-form-item) {
  margin-bottom: 0px;
}

:deep(.el-form-item__content) {
  line-height: 24px;
}

.Palette-tit {
  margin-left: 50%;
  transform: translateX(-50%);
  font-weight: 700;
  font-size: 20px;
}

// :deep(.el-collapse-item__header) {
//   padding-left: 10px;
//   font-size: 18px;
//   background-color: rgb(241, 244, 249);
// }
:deep(.el-collapse-item__content) {
  padding-bottom: 0;
}

:deep(.el-collapse-item__header) {
  height: 32px;
  font-weight: 700;
}

:deep(.el-collapse-item__content .el-collapse-item .el-collapse-item__header) {
  padding-bottom: 0;
  padding-left: 0px;
  font-size: 12px;
  font-weight: normal !important;
}

:deep(.el-collapse-item.is-disabled .el-collapse-item__header) {
  background-color: var(--crtead-components-color) !important;
}

:deep(.el-collapse-item__header::before) {
  height: 10px;
  width: 2px;
  background: var(--table--bg);
  content: "";
  margin-right: 10px;
}

:deep(.el-collapse-item__content .el-collapse-item .el-collapse-item__header::before) {
  height: 10px;
  width: 2px;
  background: transparent;
  content: "";
  margin-right: 10px;
}
</style>
<style lang="less">
.el-badge__content--primary {
  background-color: #00cfbe;
}

.components-fab-property-layout {
  .ant-tabs-bar {
    margin-bottom: 0 !important;
  }

  .ant-form-item-label {
    width: 100px !important;
    flex-shrink: 0;
  }

  .ant-input-number,
  input {
    // width: 160px;
    border-radius: 4px;
    border-color: #ddd;
  }

  .ant-form-item-control {
    line-height: 24px !important;

    p {
      margin-bottom: 0 !important;
    }
  }

  .ant-form-item {
    display: flex;
    align-items: center;
    flex-flow: nowrap;
    position: relative;
    margin-bottom: 0;
    padding: 8px 0;

    &:after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 15px;
      right: 15px;
      bottom: 0;
      height: 1px;
      background: #f2f2f2;
    }

    &:last-child::after {
      content: unset;
    }
  }
}
</style>
<style scoped lang="less">
.btn-sure {
  width: 260px;
  margin: 20px;
}

.bg-code {
  background: #444;
  color: #fff;
  width: calc(100% - 20px);
  margin: 20px 10px;
  border-radius: 4px;
  padding: 10px;
}

:deep(.el-input-number .el-input__inner) {
  text-align: left !important;
}
</style>
