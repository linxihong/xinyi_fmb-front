<template>
  <!-- PageTableOperate :showButtons="true" :buttons="buttons" :column="column" @upload-success="handleUploadSuccess" @upload-error="handleUploadError" @update-list="handleUpdateList" /> -->
  <div class="page-table-operate">
    <!-- <div class="page-table-operate--left-text" v-if="app.colorStyle === 'light'" :style="{'width':operateWidth}">
      <div class="page-table-operate-text">
      <el-icon style="color: #8999AB;">
        <Calendar />
      </el-icon>&nbsp;&nbsp;<span> {{ showhideFun }}</span>
    </div>
    </div> -->
       
    <div class="page-table-operateBtns" :style="{ display: showButtons ? 'flex' : 'none' }">
      <div v-for="(button, index) in buttons" :key="index">
        <!-- <el-upload class="single-uploader" :show-file-list="false" list-type="picture-card"
          :before-upload="handleBeforeUpload" :http-request="uploadFile">
          <img v-if="imgUrl" :src="imgUrl" class="single" />
          <el-icon v-else class="single-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload> -->
        <!-- Upload Button -->
      
        <el-upload v-if="button.type === 'upload'" ref="uploadRef" class="upload-demo" style="margin-right: 10px;"
          action="#" :http-request="beforeAvatarUpload" :before-upload="handleBeforeUpload" :file-list="button.fileList"
          limit='1' :show-file-list="false" list-type="text" :on-preview="openFile" :on-change="handlechange"
          :on-error="onErrorFile" :on-success="onSuccessFile">
          <el-button :type="button.buttonType"><el-icon>
              <Download />
            </el-icon>{{ getLanguageType(button.text) }}</el-button>
        </el-upload>
        <el-button v-else-if="button.type === 'Download'" :type="button.buttonType" @click="button.onClick"
          class="btn-queryCls" style="margin-right: 10pX;">{{ getLanguageType(button.text) }}
        </el-button>
        <el-button v-else-if="button.type === 'Export'" :type="button.buttonType" @click="button.onClick"
          class="btn-queryCls" style="margin-right: 5px;">
          <el-icon>
            <Upload />
          </el-icon>{{ getLanguageType(button.text) }}
        </el-button>
        <!-- 刷新 Button -->
        <el-button style="margin-left: 5px;" v-else-if="button.type === 'standard'" :type="button.buttonType"
          @click="button.onClick" class="btn-queryCls"> <i :class="button.iconClass"></i>{{ getLanguageType(button.text)
          }} </el-button>
        <el-button style="margin:0 0 0 8px" v-else-if="button.type === 'openUser'" :type="button.buttonType"
          v-has-perm="button.perms" @click="button.onClick" class="btn-queryCls"> <i :class="button.iconClass"></i>{{
            getLanguageType(button.text)
          }} </el-button>
        <el-button style="margin:0 8px 0 8px" v-else-if="button.type === 'openRole'" :type="button.buttonType"
          v-has-perm="button.perms" @click="button.onClick" class="btn-queryCls"> <i :class="button.iconClass"></i>{{
            getLanguageType(button.text)
          }} </el-button>
        <el-button v-else-if="button.type === 'add'" :type="button.buttonType" @click="button.onClick"
          v-has-perm="button.perms" class="btn-queryCls" style="margin-left: 8px;">
          <el-icon>
            <Plus />
          </el-icon>{{ getLanguageType(button.text) }}
        </el-button>
        <el-button v-else-if="button.type === 'Synchronization'" :type="button.buttonType" @click="button.onClick"
          class="btn-queryCls">
          <el-icon>
            <Sort />
          </el-icon>{{ getLanguageType(button.text) }}
        </el-button>
        <!-- <el-button v-else-if="button.type === 'excelFile'" :type="button.buttonType" @click="button.onClick"
          class="btn-queryCls">
          <el-icon>
            <Upload />
          </el-icon>{{ getLanguageType(button.text) }}
        </el-button>
        -->
        <!-- Switch Button -->
        <div v-else-if="button.type === 'switch'" class="list_swithBtn">
          <span>{{ $t('label.AutoRefresh') }}</span>
          <el-switch v-model="gridLineShow" class="ml-2"
            :class="app.colorStyle === 'light' ? 'swicth_color_class_light' : 'swicth_color_class_dark'"
            @change="button.change" />
        </div>
        <!-- Settings Popover -->
        <el-popover v-else-if="button.type === 'settings'" :persistent="false" placement="right"
          popper-class="config-table-wrap" trigger="click">
          <template #reference>
            <el-button class="operateBtns-setting btn-cancels">
              <el-icon>
                <Setting />
              </el-icon>
            </el-button>
          </template>
          <ConfigTable :list="column" @updateList="handleUpdateList" />
        </el-popover>
      </div>
    </div>
  </div>
</template>

<script>
import { ElUpload, ElButton, ElSwitch, ElPopover, ElIcon, ElMessage } from "element-plus";
import { Plus, Setting } from "@element-plus/icons-vue";
import router from "@/router";
// import { useI18n } from 'vue-i18n'
export default {
  components: {
    ElUpload,
    ElButton,
    ElSwitch,
    ElPopover,
    ElIcon,
    Plus,
    Setting,
  },
  props: {
    showButtons: {
      type: Boolean,
      default: true,
    },
    gridLineShows: {
      type: Boolean,
      default: false,
    },
    buttons: {
      type: Array,
      default: () => [],
    },
    column: {
      type: Array,
      default: () => [],
    },
    app: {
      type: Object,
      default: () => { },
    },
    operateWidth: {
      type: String,
      default: '',
    },
    // router: {
    //   type: Object,
    //   default: () => { },
    // }
  },
  data() {
    return {
      gridLineShow: this.gridLineShows,
      fileList: []
    };
  },

  methods: {
    handleUploadSuccess(response) {
      this.$emit("upload-success", response);
    },
    handleBeforeUpload(file, fileList) {
      const isExcel = file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
        file.type === 'application/vnd.ms-excel';
      if (!isExcel) {
        ElMessage({
          message: '上传文件只能是 Excel 格式!',
          type: "warning",
        });

        return false;
      }

      // this.$emit("before-upload", file, this.fileList);
    },
    beforeAvatarUpload(file) {
      // console.log(file, '000000');
      this.$emit("http-request", file, this.fileList);

    },
    handlechange(file, fileList) {
      if (fileList.length > 1) {
        fileList.splice(0, 1)
      }
      this.fileList = fileList

    },
    handleUploadError(error) {
      this.$emit("upload-error", error);
    },
    onSuccessFile(response) {
      console.log(response, 'response');

    },
    handleUpdateList(newList) {
      this.$emit("update-list", newList);
    },
    getLanguageType(data) {
      return this.$t(`label.${data}`) || data

    },
  },
  computed: {
    showhideFun: {
      get() {
        return router.currentRoute._value.meta.title
      },
    },
  },
};
</script>

<style scoped lang="scss">
.btn-queryCls {
  background-image: var(--button-bg-gradient);
  box-shadow: var(--button-bg-shadow);
  border-radius: var(--button-border-radius);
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

.swicth_color_class_dark {
  --el-switch-on-color: #00cfbe;
  --el-switch-off-color: #575d6f;
}

.swicth_color_class_light {
  --el-switch-on-color: #0067cc;
  --el-switch-off-color: #c8c9cc;
}

.page-table-operate {
  display: flex;
  height: var(--page-table-operate-height);
  justify-content: var(--page-table-operate-flex) !important;

  .page-table-operate--left-text {
    justify-content: start;
    display: flex;
    align-items: center;
    width: 86%;
    height: 28px;
    background: #f3f7fb;
    box-shadow: inset 0 1px 3px 0 rgba(0, 0, 0, 0.20);
    // margin: 7px 0 7px 0;

    // margin: 6px;
    /* margin: 20px 0; */
    .page-table-operate-text {
      margin-left: 5px;
      display: flex;
      align-items: center;
      // font-family: MicrosoftYaHei-Bold;
      font-weight: bold;
      font-size: 14px;
      color: #181818;
    }

  }

}

.page-table-operateBtns {
  display: flex;
  align-items: center;

  div {
    // margin: 0 2px 0 2px ;
  }
}

.operateBtns-setting {
  display: flex;
  align-items: center;
  margin-left: 9px;
}
</style>
