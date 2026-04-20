<template>
  <div>
    <!-- 弹框组件 -->
    <el-dialog v-model="dialogVisible.visible" :title="dialogVisible.title" :width="storageLocationWidFun()"
      :before-close="handleCloseDialog" :style="storagePositiongHeiFun()">
      <div class="el-dialog-div">
        <div class="el-dialog-top">
          <div class="el-dialog-top-left">
            <div>{{ $t('label.WarehouseInformation') }}</div>   <!---仓库信息-->
            <div>{{ $t('label.NameofThetemporaryStorageBin') }} : {{ CoordinateData.machineNameCn || "" }}</div>
            <div>{{ $t('label.TemporaryStorageBinCode') }} : {{ getmachineNameFun }}</div>
            <div>{{ $t('label.EmptyStorageLocation') }} : {{ getNumTotel(CoordinateData) }}</div>
            <div>{{ $t('label.TherepositoryHasbeenOccupiedProcedure') }} : {{ CoordinateData?.occupiedQuantity || 0 }}
            </div>
            <div>{{ $t('label.TotalPoolLocation') }} : {{ CoordinateData?.total || 0 }}</div>
          </div>
          <div class="el-dialog-top-btn">
            <el-button type="primary" @click="getSomeData"
              :class="app.colorStyle === 'light' ? 'dialog-btn-query' : ''"><el-icon>
                盘库
              </el-icon> 
            </el-button>
            <el-button type="primary" @click="refreshDialog"
              :class="app.colorStyle === 'light' ? 'dialog-btn-query' : ''"><el-icon>
                <Refresh />
              </el-icon>{{ $t('label.Refresh') }}</el-button>
             
          </div>
        </div>
        <div class="el-dialog-top4">
          <div class="el-dialog-top4-l">
            <div class="el-dialog-top4-l-b">
              <div class="img_list_l" :style="['en'].includes(app.language) ? 'width:581px' : 'width:421px'">
                <div class="img_list_l_text_1">{{ $t('label.legend') }}</div>
                <div class="img_list_l_lmg" :style="['en',].includes(app.language) ? 'width:153px' : 'width:89px'">
                  <div class="img_list_l_lmg_l"><img src="../../assets/images/nullNoDisable.png" alt="" /></div>
                  <div class="img_list_l_lmg_r" :style="['en',].includes(app.language) ? 'width:150px' : 'width:37px'">
                    {{
                      truncateString($t('label.EmptyStorageLocation'), 20) }}</div>
                </div>
                <div class="img_list_l_text" :style="['en'].includes(app.language) ? 'width:173px' : 'width:133px'">
                  <div class="img_list_l_lmg_l" :style="['en',].includes(app.language) ? 'margin-left: 30px;' : ''"><img
                      src="../../assets/images/nullDisable.png" alt="" /></div>
                  <div class="img_list_l_lmg_r" :style="['en',].includes(app.language) ? 'width:303px' : 'width:137px'">
                    {{
                      truncateString($t('label.TherepositoryHasbeenOccupiedProcedureFullShelf'), 20) }}</div>
                </div>
                <div class="img_list_l_text" :style="['en'].includes(app.language) ? 'width:303px' : 'width:133px'">
                  <div class="img_list_l_lmg_l"> <img
                      :style="['en',].includes(app.language) ? 'margin-left: 30px;' : ''"
                      src="../../assets/images/Occupied_storage_spac.png" alt="" /></div>
                  <div class="img_list_l_lmg_r"
                    :style="['en'].includes(app.language) ? 'width:303px;margin-left: 40px;' : 'width:137px'">
                    {{ truncateString($t('label.TheStorageSpaceIsOccupiedEmptyShelf'), 20) }}</div>
                </div>
              </div>
              <div class="img_list_r" :style="['en',].includes(app.language) ? 'width:516px' : 'width:417px'">
                <div class="img_list_r_lmg" :style="['en',].includes(app.language) ? 'width:518px' : 'width:119px'">
                  <div class="img_list_r_lmg_l"><img src="../../assets/images/moreNoDisable3.png" alt="" /></div>
                  <div class="img_list_r_lmg_r" :style="['en',].includes(app.language) ? 'width:130px' : 'width:62px'">
                    {{
                      truncateString($t('label.DisableEmptyLibraryBits'), 20) }}</div>
                </div>
                <div class="img_list_r_text" :style="['en'].includes(app.language) ? 'width:419px' : 'width:142px'">
                  <div class="img_list_r_lmg_l"><img src="../../assets/images/moreDisable3.png" alt="" /></div>
                  <div class="img_list_r_lmg_r" :style="['en',].includes(app.language) ? 'width:130px' : 'width:110px'">
                    {{
                      truncateString($t('label.TheFullDatabaseBitIsDisabledFullShelf'), 20) }}</div>
                </div>
                <div class="img_list_r_text" :style="['en'].includes(app.language) ? 'width:518px' : 'width:142px'">
                  <div class="img_list_r_lmg_l"><img src="../../assets/images/Disable_full_repository.png" alt="" />
                  </div>
                  <div class="img_list_r_lmg_r" :style="['en',].includes(app.language) ? 'width:125px' : 'width:142px'">
                    {{
                      truncateString($t('label.DisableFullShelfEmptyShelf'), 20) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="el-dialog-top3" ref="container" :style="storageLocationHeiFun()">
          <!-- 座位 -->
          <div class="sm" v-if="showList" :style="storageLocationHeiFun()">
            <div style="display: flex; ">
              <div>
                <div style="display: flex" v-for="(item1, index1) in StorageSarehouseList" :key="index1">
                  <!-- 提示 -->
                  <div class="sm-img" v-for="(item, index) in item1" :key="item?.UNITNAME">
                    <el-dropdown trigger="contextmenu" ref="dropdownRef" :id="item?.UNITNAME"
                      @visible-change="handleVisibleChange($event, item?.UNITNAME)">
                      <template #dropdown>
                        <el-dropdown-menu
                          v-if="((item?.OCCUPIED === 'N' || item?.OCCUPIED === 'Y') && !item?.CARRIERNAME)">
                          <el-dropdown-item @click.native="editShelf(item)">{{ $t('label.modify') }}{{
                            $t('label.StorageLocation') }}</el-dropdown-item>
                        </el-dropdown-menu>
                        <el-dropdown-menu v-else-if="item?.OCCUPIED === 'Y' && item?.CARRIERNAME">
                          <el-dropdown-item @click.native="editShelf(item)">
                            <span>{{ $t('label.modify') }}{{ $t('label.StorageLocation') }}</span>
                          </el-dropdown-item>
                          <el-dropdown-item @click.native="editRack(item)">
                            <span>{{ $t('label.modify') }}{{ $t('label.rack') }}</span>
                          </el-dropdown-item>
                        </el-dropdown-menu>
                      </template>
                      <!-- 右键触发区域，可以是任何元素 -->
                      <TooltipWrapper :item="item">
                        <!-- 下拉菜单内容  添加高亮 -->
                        <div class="sm-text">{{ item?.UNITNAME || "" }}</div>
                        <!-- 空  没禁用 -->
                        <img v-if="item?.OCCUPIED === 'N' && item?.BANNED === 'N'" @click="toggleHighlight(item)"
                          class="o-w o-h" src="../../assets/images/nullNoDisable.png" alt="" :class="{ 'highlight': isHighlighted(item) }"/>
                        <!-- 空  禁用了 -->
                        <img v-if="item?.OCCUPIED === 'N' && item?.BANNED === 'Y'" @click="toggleHighlight(item)"
                          class="o-w o-h" src="../../assets/images/moreNoDisable3.png" alt="" :class="{ 'highlight': isHighlighted(item) }"/>
                        <!--  满   没禁用 满架 -->
                        <img v-if="item?.PRODUCTEMPTY === 'Y' && item?.OCCUPIED === 'Y' && item?.BANNED === 'N'"
                        @click="toggleHighlight(item)" src="../../assets/images/Occupied_storage_spac.png" alt=""
                          class="o-w o-h"  :class="{ 'highlight': isHighlighted(item) }"/>
                        <img v-if="item?.PRODUCTEMPTY === 'N' && item?.OCCUPIED === 'Y' && item?.BANNED === 'N'"
                        @click="toggleHighlight(item)" src="../../assets/images/nullDisable.png" alt="" class="o-w o-h" :class="{ 'highlight': isHighlighted(item) }"/>
                        <img v-if="!item?.PRODUCTEMPTY && item?.OCCUPIED === 'Y' && item?.BANNED === 'N'"
                        @click="toggleHighlight(item)" src="../../assets/images/nullDisable.png" alt="" class="o-w o-h" :class="{ 'highlight': isHighlighted(item) }"/>
                        <!-- 满  禁用  空架-->
                        <img v-if="item?.PRODUCTEMPTY === 'N' && item?.OCCUPIED === 'Y' && item?.BANNED === 'Y'"
                        @click="toggleHighlight(item)" class="o-w o-h" src="../../assets/images/moreDisable3.png" alt="" :class="{ 'highlight': isHighlighted(item) }" />
                        <img v-if="item?.PRODUCTEMPTY === 'Y' && item?.OCCUPIED === 'Y' && item?.BANNED === 'Y'"
                        @click="toggleHighlight(item)" class="o-w o-h" src="../../assets/images/Disable_full_repository.png"
                          alt="" :class="{ 'highlight': selectedImage?.UNITNAME === item?.UNITNAME }" />
                        <img v-if="!item?.PRODUCTEMPTY && item?.OCCUPIED === 'Y' && item?.BANNED === 'Y'"
                        @click="toggleHighlight(item)" class="o-w o-h" src="../../assets/images/moreDisable3.png" alt="" :class="{ 'highlight': isHighlighted(item) }" />
                      </TooltipWrapper>
                    </el-dropdown>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div v-else class="emp_Cls">
            <svg-icon icon-class="noData" width="160px" height="160px" />
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 玻璃信息 -->
    <el-dialog v-model="deatilVisible" :title="$t('label.GlassInformation')" append-to-body="true" :width="dialogWidth3"
      :before-close="handleCloseGlassInformation" z-index="" style="height: 80%">
      <template #header>
        <span class="GlassInformation_cls"> {{
          $t('label.GlassInformation') }}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="GlassInformation_cls"
          v-if="glassInfoSize">{{ $t('label.NumberOfGlassPieces') }} ：{{ glassInfoSize }}{{ $t('label.slice')
          }}</span>&nbsp;&nbsp;&nbsp;&nbsp;
      </template>
      <el-table :data="dataList" style="width: 100%; height: 90%" border>
        <el-table-column :label="$t('label.serialNo')" width="80">
          <template #default="scope">
            {{ scope.$index + 1 }}
          </template>
        </el-table-column>
        <el-table-column prop="width" :label="$t('label.breadth') + '(mm)'" width="110" />
        <el-table-column prop="height" :label="$t('label.Altitude') + '(mm)'" width="110" />
        <el-table-column prop="boxId" :label="$t('label.CaseNumber')" width="150" />
        <el-table-column prop="carrierName" :label="$t('label.VehicleNumber')" width="110" />
        <!-- <el-table-column prop="customer" :label="$t('label.client')" width="80" /> -->
        <el-table-column prop="lotName" :label="$t('label.GlassID')" width="130" />
        <el-table-column prop="orderNo" :label="$t('label.OrderNumber')" width="114" />
        <el-table-column prop="position" :label="$t('label.LayerMark')" width="50" />
        <el-table-column prop="productName" :label="$t('label.ProductName')" width="auto" />
        <el-table-column prop="projectName" :label="$t('label.projectName')" width="220" />
        <el-table-column prop="thickness" :label="$t('label.thickness') + '(mm)'" width="120" />
        <template v-slot:empty>
          <svg-icon icon-class="noData" width="160px" height="160px" />
        </template>
      </el-table>
    </el-dialog>

    <!-- 修改库位 -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="47%" @close="cancelShelf" @opened="dialogOpend"
      append-to-body="true" :top="dialogTop" :left="dialogLeft">
      <el-form ref="formDataRef" :model="formData" :rules="rules" label-position="top">
        <div style="display: flex; justify-content: space-between; flex-wrap: wrap;margin: 0 0 0 40px;"
          class="dialog_div_cls">
          <el-form-item :label="$t('label.DeviceCoding')" prop="machineName">
            <el-select clearable filterable v-model="formData.machineName" size="small" class="select_cls_dialog"
              v-if="['New storage location', '新增库位'].includes(dialog.title)">
              <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
            <el-input v-else v-model="formData.machineName" :placeholder="$t('label.input') + $t('label.DeviceCoding')"
              class="select_cls_dialog" disabled="true" />
          </el-form-item>
          <el-form-item :label="$t('label.TypeOfEquipmentUnit')" prop="unitKind"
            v-if="['New storage location', '新增库位'].includes(dialog.title)">
            <el-input v-model="formData.unitKind" placeholder="Shelf" class="select_cls_dialog" disabled />
          </el-form-item>
          <el-form-item :label="$t('label.AreaCoding')" prop="zoneName"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-input v-model="formData.zoneName" :placeholder="$t('label.input') + $t('label.AreaCoding')"
              class="select_cls_dialog" disabled />
          </el-form-item>
          <el-form-item :label="$t('label.FeedPortAlias')" prop="aliasName"
            v-if="['New storage location', '新增库位'].includes(dialog.title)">
            <el-input v-model="formData.aliasName" :placeholder="$t('label.input') + $t('label.FeedPortAlias')"
              class="select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.LibraryLocationCoding')" prop="unitName"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-input v-model="formData.unitName" :placeholder="$t('label.input') + $t('label.LibraryLocationCoding')"
              class="select_cls_dialog" disabled />
          </el-form-item>
          <el-form-item :label="$t('label.AppointmentStatus')" prop="reserved"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-select clearable filterable v-model="formData.reserved" size="small" class="select_cls_dialog">
              <el-option v-for="item in reservedList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DisabledState')" prop="banned"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-select clearable filterable v-model="formData.banned" size="small" class="select_cls_dialog">
              <el-option v-for="item in bannedList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.OccupiedState')" prop="occupied"
            v-if="['Edit library location', '编辑库位'].includes(dialog.title)">
            <el-select clearable filterable v-model="formData.occupied" size="small" :disabled="selectItem.CARRIERNAME"
              class="select_cls_dialog">
              <el-option v-for="item in occupiedList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="cancelShelf" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="debouncedSubmitForm" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>
    <!-- 修改料架 -->
    <el-dialog v-model="carrierVisible.visible" :title="carrierVisible.title" width="47%" @close="cancelCarrier"
      append-to-body="true" @opened="carrierDialogOpend" class="div_dialog" :top="dialogTop" :left="dialogLeft"
      @click.stop>
      <el-form ref="formDataRefs" :model="carrierFormData" :rules="carrierrules" label-position="top">
        <div :style="getStyleDialog(carrierVisible.title)" @click.stop>
          <el-form-item :label="$t('label.vehicleID')" prop="carrierName">
            <el-input v-model="carrierFormData.carrierName" :placeholder="$t('label.input') + $t('label.vehicleID')"
              class="carrierManagement_select_cls_dialog" />
          </el-form-item>
          <el-form-item :label="$t('label.areaType')" prop="carrierKind">
            <el-select clearable filterable v-model="carrierFormData.carrierKind" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in carrierKindList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.CarryingState')" prop="state">
            <el-select clearable filterable v-model="carrierFormData.state" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in carrierStateList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.ReservationOrNot')" prop="reserved">
            <el-select clearable filterable v-model="carrierFormData.reserved" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in reserveList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DeviceType')" prop="machineKind">
            <el-select clearable filterable v-model="carrierFormData.machineKind" size="small"
              class="carrierManagement_select_cls_dialog" @change="onDeviceBindChange">
              <el-option v-for="item in machineKindList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DeviceCoding')" prop="machineName">
            <el-select clearable filterable v-model="carrierFormData.machineName" size="small"
              class="carrierManagement_select_cls_dialog" @change="destMachineTrigger" @clear="handleClear">
              <el-option v-for="item in machineList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.DeviceUnit')" prop="unitName">
            <el-select clearable filterable v-model="carrierFormData.unitName" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in destunitnameList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.EmptyAndFullState')" prop="productEmpty">
            <el-select clearable filterable v-model="carrierFormData.productEmpty" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in emptyStateList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.FrozenState')" prop="holded">
            <el-select clearable filterable v-model="carrierFormData.holded" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in holdStateList" :key="item.value" :label="getLanguageType(item.label)"
                :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.state')" prop="repairState">
            <el-select clearable filterable v-model="carrierFormData.repairState" size="small"
              class="carrierManagement_select_cls_dialog">
              <el-option v-for="item in maintenanceList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('label.LocationInformationReset')" prop="LocationInformationReset"
            v-has-perm="['sys:carrier:informationReset']" @click.stop.prevent
            v-if="['EditingVehicle', '编辑载具'].includes(carrierVisible.title)">
            <span @click.stop.prevent style="width: 30px;">
              <el-switch v-model="gridLineShow" class="ml-2 carrierManagement_select_cls_dialog" style="width: 30px;"
                v-has-perm="['sys:carrier:informationReset']" @click.native="statusSwitchChange($event)"
                :class="app.colorStyle === 'light' ? 'swicth_color_btn_light' : 'swicth_color_btn_dark'" />
            </span>

          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="cancelCarrier" :class="getButtonStyle(app.colorStyle, 'cancel')">{{ $t('label.Cancel')
          }}</el-button>
        <el-button type="primary" @click="carrierSubmitForms" :class="getButtonStyle(app.colorStyle, 'query')">{{
          $t('label.save') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>
<script>
import _ from 'lodash';
import { getGlassInfoByUnitName, unitModify } from "@/api/machine.js";
import { editCarrier, queryCommon, getCommonList } from "@/api/carrier.js";
import TooltipWrapper from "./TooltipWrapper.vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { getButtonStyle } from '@/utils/btnColor'; // 确保路径正确 
export default {
  emits: ["refresh", "cancels", "handleClose"],
  components: {
    TooltipWrapper,
  },
  data() {
    return {
      getButtonStyle,
      dialogTop: "250px", // 距离顶部100像素
      dialogLeft: "200px",
      StorageSarehouseList: this.seatList,
      intervalId: null, // 用于存储轮询的定时器 ID
      selectedImage: null, // 新增字段，用于保存当前选中的图片标识
      highlightedItems: [], // 存储高亮的 item 对象
      dialogWidth3: "80%",
      deatilVisible: false,
      dataList: [],
      glassInfoSize: '',
      contextMenuVisible: false, // 控制下拉菜单的显示状态: false, //目录右键菜单显隐
      left: 0,
      top: 0,
      menuOffsetX: 0, // 菜单的X轴偏移量  
      menuStep: 10, // 每次移动的步长  
      maxMenuLeft: 0, // 菜单可移动的最大左边界  
      minMenuLeft: 0, // 菜单可移动的最小左边界 
      currentDrop: null,
      dialog: {
        title: "新增摄像头",
        visible: false,
      },
      carrierVisible: {
        title: "新增设备",
        visible: false,
      },
      debouncedSubmitForm: null,
      carrierSubmitForms: null,
      formData: {
        id: '',
        machineName: "",
        aliasName: "",
        unitKind: "Shelf",
        zoneName: "",
        unitName: "",
        reserved: "",
        banned: "",
        occupied: "",
      },
      carrierFormData: {
        id: "",
        carrierName: "",
        type: "",
        machineName: "",
        unitName: "",
        carrierKind: "",
        repairState: "",
        reserved: "",
        machineKind: "",
        state: "",
        emptyState: "",
        holded: "",
        productQuantity: 0,
        productEmpty: "",
      },
      selectItem: {},
      carrierSelectItem: {},
      reservedList: [
        { value: "Y", label: "是" },
        { value: "N", label: "否" },
      ],
      bannedList: [
        { value: "Y", label: "是" },
        { value: "N", label: "否" },
      ],
      occupiedList: [
        { value: "Y", label: "是" },
        { value: "N", label: "否" },
      ],
      gridLineShow: false,
      carrierKindList: [],
      carrierStateList: [],
      reserveList: [],
      machineKindList: [],
      machineList: [],
      destunitnameList: [],
      emptyStateList: [],
      holdStateList: [],
      maintenanceList: [],
      carrierrules: {
        carrierName: [{ required: true, message: this.$t('label.input') + this.$t('label.vehicleID'), trigger: "blur" }],
        productEmpty: [
          // { required: true, message: t('label.PleaseSelect') + t('label.EmptyAndFullState'), trigger: "blur" },
          // { validator: this.validateNotEmptyString(), trigger: "blur" }

        ],
      },
      rules: {
        machineName: [{ required: true, message: "请输入设备编码", trigger: "blur" }],
        cameraId: [{ required: true, message: "请输入摄像头ID", trigger: "blur" }],
        ip: [
          // { required: false, message: "请输入IP", trigger: "blur" },
          // { validator: validateIPAddress, trigger: "blur" },
        ],
      },
    };
  },
  watch: {
    arrList(newVal, oldVal) {
      if (newVal && !null && !undefined) {
        let xIndex = this.CoordinateData?.X || null;
        let yIndex = this.CoordinateData?.Y || null;
        let grid = Array.from({ length: xIndex }, () => Array(yIndex).fill(null)); // 初始化为null，更清晰地表示空位
        let list = []; // 这个list最终将与grid内容相同，但似乎多余，除非有特别用途

        // 假设newVal是一个包含多个具有POSITIONX和POSITIONY属性的对象的数组
        if (newVal && Array.isArray(newVal)) {
          newVal.forEach((item) => {
            let x = parseInt(item.POSITIONX, 10) - 1; // 注意这里使用8进制解析
            let y = parseInt(item.POSITIONY, 10) - 1; // 10进制是默认的，但明确写出更好
            if (x >= 0 && x < xIndex && y >= 0 && y < yIndex) {
              grid[y][x] = item; // 直接赋值，不替换整个数组
            }
          });
        }
        list = JSON.parse(JSON.stringify(grid)); // 深度拷贝grid到list
        // this.StorageSarehouseList = list;
        // grid = list.map((row) => {
        //   return row.filter((item) => {
        //     // 检查item不是null，且对象中没有属性值为null
        //     if (item === null) return false;
        //     for (let key in item) {
        //       if (item.hasOwnProperty(key) && item[key] === null) {
        //         return false; // 如果发现任何属性值为null，则排除该对象
        //       }
        //     }
        //     return true; // 如果没有null属性且对象不是null，则保留该对象
        //   });
        // });

        // 打印grid查看结果
        this.StorageSarehouseList = list;
      }
    },
    gridLineShow: {
      handler(newVal) {
        if (newVal) {
          let strText = this.app.language === 'zh-cn' ? '该操作会清空料架位置信息和绑定玻璃信息，请慎重考虑，确定要重置吗？' : 'This operation will empty the shelf position information and binding glass information, please carefully consider, are you sure to reset?'
          ElMessageBox.confirm(
            strText,
            this.$t('label.Tips'),
            {
              confirmButtonText: this.$t('label.save'),
              cancelButtonText: this.$t('label.cancel'),
              type: 'warning',
              confirmButtonClass: "ExitConfirmButton",
            }
          )
            .then(() => {
              // 用户点击了确定  
              this.resetCarrierFormData();
            })
            .catch(() => {
              this.gridLineShow = false;
            });
        } else {
          // 当 gridLineShow 变为 false 时，根据 carrierSelectItem 来恢复数据  
          this.restoreCarrierFormData();
        }
      },
      deep: true,
      // immediate: true, // 如果希望在组件创建时立即执行一次这个 watcher，可以添加 immediate: true  
    },
    dialogVisible: {
      handler(newVal) {
        if (newVal && newVal?.visible) {
          this.startPolling();
        } else {
          this.stopPolling();
        }
      },
      deep: true,
    },
  },
  computed: {
    showList() {
      return this.arrList && this.arrList.length > 0;
    },
    getmachineNameFun() {
      return Object.keys(this.CoordinateData || {})?.length > 0 ? this.CoordinateData.machineName + "-" + this.CoordinateData.zoneName : "";
    },

  },
  created() {
    this.debouncedSubmitForm = _.debounce(this.submitForm, 300); // 300 毫秒是延迟时间 
    this.carrierSubmitForms = _.debounce(this.transportSubmitForm, 300); // 300 毫秒是延迟时间 
  },
  mounted() {
    this.highlightedItems = []
  },
  onBeforeUnmount() {
    // 在组件销毁前停止轮询
    this.stopPolling();
    if (this.debouncedSubmitForm) {
      this.debouncedSubmitForm.cancel();
    }
    this.highlightedItems = []
  },
  methods: {

    resetCarrierFormData() {
      const UNKNOWN = '未知';
      const NA = 'NA';
      this.carrierFormData.machineName = UNKNOWN;
      this.carrierFormData.unitName = UNKNOWN;
      this.carrierFormData.state = NA;
      this.carrierFormData.productEmpty = 'Y';
      this.carrierFormData.productQuantity = 0;
    },
    restoreCarrierFormData() {
      const UNKNOWN = '未知';
      const NA = 'NA';
      this.carrierFormData.machineName = this.carrierSelectItem?.MACHINENAME === NA || !this.carrierSelectItem?.MACHINENAME ? UNKNOWN : this.carrierSelectItem.MACHINENAME;
      this.carrierFormData.unitName = this.carrierSelectItem?.UNITNAME === NA || !this.carrierSelectItem?.UNITNAME ? UNKNOWN : this.carrierSelectItem.UNITNAME;
      this.carrierFormData.state = this.carrierSelectItem?.STATE || "";
      this.carrierFormData.productEmpty = !this.carrierSelectItem?.productEmpty ? 'Y' : this.carrierSelectItem.productEmpty;
      this.carrierFormData.productQuantity = 0;
      // 注意：productQuantity 在这里不需要再次设置为 0，因为它应该在 resetCarrierFormData 中设置，或者在需要的时候单独设置  
    },
    async handleQuery(data) {
      if (!data) return
      let p = {
        queryName: "GetCarrierList",
        versionCode: "V0002",
        bindMap: {
          ID: data,
          CARRIERKIND: '',
          STATE: '',
          HOLDED: '',
          UNITNAME: '',
          PRODUCTEMPTY: '',
        },
      };

      await getCommonList(p).then((res) => {
        if (res.code === '0') {
          let list = res.data || [];
          this.carrierSelectItem = list[0] || {}
          this.carrierVisible = {
            title: this.app.language === 'zh-cn' ? "编辑载具" : 'EditingVehicle',
            visible: true,
          };
          this.getCarrierKindList()
          this.geCarrierStateList()
          this.getReserveList()
          this.getMachineKindList()
          this.getMachineList()
          this.getEmptyStateList()
          this.getHoldStateList()
          this.getReserveLists()
        }
      });
    },
    getCarrierKindList() {
      let p = {
        queryName: "GetEnumDefValueList",
        versionCode: "V0001",
        bindMap: {
          ENUMNAME: "CarrierKind",
        },
      };
      queryCommon(p).then((res) => {
        this.carrierKindList = res.data.map((item) => {
          return { label: item.DESCRIPTION, value: item.ENUMVALUE };
        });
      })
    },
    geCarrierStateList() {
      let p = {
        queryName: "GetEnumDefValueList",
        versionCode: "V0001",
        bindMap: {
          ENUMNAME: "CarrierState",
        },
      };
      queryCommon(p).then((res) => {
        this.carrierStateList = res.data.map((item) => {
          return { label: item.DESCRIPTION, value: item.ENUMVALUE };
        })
      });
    },
    getReserveList() {
      let p = {
        queryName: "GetEnumDefValueList",
        versionCode: "V0001",
        bindMap: {
          ENUMNAME: "CarrierReserved",
        },
      };

      queryCommon(p).then((res) => {
        this.reserveList = res.data.map((item) => {
          return { label: this.labelTypeName(item.ENUMVALUE), value: item.ENUMVALUE };
        });
      });
    },
    getMachineKindList() {
      let p = {
        queryName: "GetEnumDefValueList",
        versionCode: "V0001",
        bindMap: {
          ENUMNAME: "MachineKind",
        },
      };
      queryCommon(p).then((res) => {
        this.machineKindList = res.data.map((item) => {
          return { label: item.DESCRIPTION, value: item.ENUMVALUE };
        });
      });
    },
    getMachineList(data) {
      let p = {
        queryName: "GetTransferMachineNameList",
        versionCode: "V0001",
        bindMap: {
          MACHINEKIND: data ? data : "",
        },
      };
      queryCommon(p).then((res) => {
        this.machineList = res.data.map((item) => {
          return { label: item.DESCRIPTION, value: item.MACHINENAME };
        });
      });
    },
    destMachineTrigger(val) {
      this.carrierFormData.unitName = ''
      if (val) {
        let p = {
          queryName: "GetDestinationUnitName",
          versionCode: "V0001",
          bindMap: {
            MACHINENAME: val,
          },
        };
        queryCommon(p).then((res) => {
          this.destunitnameList = res.data.map((item) => {
            return { label: item.UNITNAME, value: item.UNITNAME };
          });
        });
      }
    },
    getEmptyStateList() {
      let p = {
        queryName: "GetEnumDefValueList",
        versionCode: "V0001",
        bindMap: {
          ENUMNAME: "CarrierEmptyState",
        },
      };
      queryCommon(p).then((res) => {
        this.emptyStateList = res.data.map((item) => {
          return { label: item.DESCRIPTION, value: item.ENUMVALUE };
        });
      });
    },
    getHoldStateList() {
      let p = {
        queryName: "GetEnumDefValueList",
        versionCode: "V0001",
        bindMap: {
          ENUMNAME: "CarrierHoldState",
        },
      };
      queryCommon(p).then((res) => {

        this.holdStateList = res.data.map((item) => {
          return { label: item.DESCRIPTION, value: item.ENUMVALUE };
        });
      });
    },
    getReserveLists() {
      let p = {
        queryName: "GetEnumDefValueList",
        versionCode: "V0001",
        bindMap: {
          ENUMNAME: "RepairState",
        },
      };

      queryCommon(p).then((res) => {
        this.maintenanceList = res.data.map((item) => {
          return { label: this.labelTypeName(item.ENUMVALUE), value: item.ENUMVALUE };
        });
      });
    },
    labelTypeName(data) {
      return data === 'Y' ? '是' : '否'
    },
    getLanguageType(data) {
      let obj = {
        '搬送中': 'Transfering',
        'T型料架': 'T_Rack',
        "等待搬入": 'WAITIN',
        "等待搬出": 'WAITOUT',
        "搬送完成": 'COMPLETED',
        "安装完成": 'INSTALLED',
        "未知": 'NA',
        "NA": '未知',
        '暂存仓': 'TemporaryStorageBin',
        '工艺设备': 'ProcessEquipment',
        '空': 'emptyValue',
        '满': 'full',
        '冻结': 'Frozen',
        '非冻结': 'nonfreezing'
      }
      return this.$t(`label.${obj[data]}`) || data

    },
    truncateString(str, num) {
      if (str.length > num) {
        return str.slice(0, num > 3 ? num - 3 : num) + "...";
      }
      return str;
    },
    getStyleDialog(data) {

      return {
        display: 'flex',
        justifyContent: data === '注册设备' ? 'space-between' : 'flex-start',
        flexWrap: 'wrap',
        margin: '0 0 0 40px',
        padding: this.app.colorStyle === 'light' ? '10px' : ''
      };
    },
    statusSwitchChange(event) {
      event.stopPropagation();
      //  state.gridLineShow = event
    },
    // customMethod(date) {
    //   if (date) {
    //     return date + '(mm)'
    //   }
    //   return date
    // },

    toggleHighlight(item) {
      const index = this.highlightedItems.findIndex(i => i.UNITNAME === item.UNITNAME);
      if (index === -1) {
        this.highlightedItems.push({ UNITNAME: item.UNITNAME });
      } else {
        this.highlightedItems.splice(index, 1); // 删除当前高亮项
      }
      this.seeDeatil(item); // 原有逻辑
    },
    isHighlighted(item) {
      return this.highlightedItems.some((i) => i.UNITNAME === item?.UNITNAME);
    },
    seeDeatil(data) {
      
      //有架子编号 同时 满架
      if (data.CARRIERNAME && data.PRODUCTEMPTY === "N") {
        let p = {
          carrierName: data.CARRIERNAME,
          // machineName: data.MACHINENAME
        }
        getGlassInfoByUnitName(p).then((res) => {
          if (res.code === '0' && res.data) {
            let dataArr = res?.data || {}
            this.dataList = dataArr?.glassInfoList || []
            this.glassInfoSize = dataArr?.glassInfoSize || ''
            this.deatilVisible = true
          }
        });
      }
    },
    // 修改库位
    editShelf(data) {
      this.selectItem = data
      this.dialog = {
        title: this.app.language === 'zh-cn' ? "编辑库位" : 'Edit library location',
        visible: true,
      };
    },
    transportSubmitForm() {
      this.$refs['formDataRefs'].validate((isValid) => {
        if (isValid) {
          if (this.carrierFormData.machineName === '未知' || !this.carrierFormData.machineName) this.carrierFormData.machineName = 'NA'
          if (this.carrierFormData.unitName === '未知' || !this.carrierFormData.unitName) this.carrierFormData.unitName = 'NA'
          // 编辑
          editCarrier(this.carrierFormData).then((res) => {
            ElMessage({
              message: this.app.language === 'zh-cn' ? '已保存' : 'HaveBeenSaved',
              type: "success",
            });

            this.cancelCarrier();
            this.carrierFormData = {};
            this.refreshDialog();
          });

        }
      });
    },
    submitForm() {
      this.$refs['formDataRef'].validate((valid) => {
        if (valid) {
          unitModify(this.formData).then((res) => {
            ElMessage({
              message: this.app.language === 'zh-cn' ? '已保存' : 'HaveBeenSaved',
              type: "success",
            });
          })

          this.cancelShelf();
          this.refreshDialog();
        } else {
          console.log('表单验证失败!');
          return false;
        }
      });
    },
    // 修改料架
    editRack(data) {
      // console.log(data, '料架料架料架料架料架');
      this.handleQuery(data?.CARRIERNAME)
      // this.carrierSelectItem = data;
    },
    handleCloseGlassInformation() {
      this.deatilVisible = false;
      this.dataList = []
    },
    stopPolling() {
      // 停止轮询
      clearInterval(this.intervalId);
      this.intervalId = null;
    },
    startPolling() {
      // 启动轮询
      this.intervalId = setInterval(() => {
        this.refreshDialog();
      }, 10000);
    },
    getNumTotel(data) {
      return data ? data.total - data.occupiedQuantity : "--";
    },
    storageLocationWidFun() {
      const x = parseInt(this.CoordinateData?.X, 10) || 0;
      const xMin = 10; // 定义 X 坐标的最小值  
      const xMax = 22; // 定义 X 坐标的最大值  
      const widthMin = "53%"; // 当 X = xMin 时的宽度  
      const widthMax = "105%"; // 当 X = xMax 时的宽度（这里只是示例，你可能想要不同的值）  
      // 否则，使用线性插值计算宽度  
      if (x >= xMin && x <= xMax) {
        const widthRange = parseFloat(widthMax.replace('%', '')) - parseFloat(widthMin.replace('%', ''));
        const xRange = xMax - xMin;
        const widthPercent = parseFloat(widthMin.replace('%', '')) + (widthRange * (x - xMin) / xRange);
        return widthPercent.toFixed(2) + '%';
      }

      // 如果 X 不在定义的范围内，则返回默认宽度或进行其他处理  
      return "53%"; // 或者你可以返回一个更合适的默认值或执行其他逻辑  
    },
    storagePositiongHeiFun() {
      const y = parseInt(this.CoordinateData?.Y, 10) || 0; // 确保 Y 是整数，并处理可能的 undefined 或 null  
      const minHeight = '400px'; // 最小高度  
      const maxHeight = '800px'; // 最大高度  
      const minY = 0; // Y 坐标的最小值  
      const maxY = 15; // Y 坐标的最大值（根据您的数据调整）  

      // 线性插值计算高度  
      const height = ((y - minY) / (maxY - minY)) * (parseInt(maxHeight, 10) - parseInt(minHeight, 10)) + parseInt(minHeight, 10);

      // 将计算结果转换为字符串并返回  
      return `${height}px`;
    },
    storageLocationHeiFun() {
      const x = parseInt(this.CoordinateData?.Y, 10) || 0;
      // 使用对象映射来简化条件判断
      const sizeMap = {
        "10": "591px",
        "9": "534px",
        "8": "474px",
        "7": "414px",
        "6": "354px",
        "5": "294px",
        // 可以在这里添加更多的映射关系
      };
      // 构建key
      const key = `${x}`;
      // 返回映射值，如果没有找到则返回'53%'
      return { height: sizeMap[key] || '262px' }


    },
    cancel() {
      this.$emit("cancels", false);
      this.stopPolling();
    },
    setSelectedImage(item) {
      this.selectedImage = item; // 设置当前选中的图片
    },
    cancelShelf() {
      this.dialog.visible = false;
      this.formData = {
        unitKind: "Shelf",
      };
    },
    cancelCarrier() {
      this.carrierVisible.visible = false;
      this.gridLineShow = false;
      this.destunitnameList = []
    },

    handleClear() {
      this.carrierFormData.machineName = ''
      this.carrierFormData.unitName = ''
      this.destunitnameList = []
    },
    handleCloseDialog() {
      this.$emit("handleClose", false);
      this.stopPolling();
      this.highlightedItems = []
    },
    getSomeData(){
      console.log('getSomeData',this.highlightedItems);
    },
    refreshDialog() {
      this.$emit("refresh", this.emchineData);
    },
    handleVisibleChange(visible, name) {
      if (!visible) return
      this.$refs.dropdownRef.forEach((item) => {
        if (item.id === name) return
        item.handleClose()
      })
    },
    dialogOpend() {
      this.$refs.formDataRef.resetFields(); // 正确调用 resetFields 方法 

      this.$nextTick(() => {

        this.formData = {
          id: this.selectItem.ID,
          machineName: this.selectItem.MACHINENAME,
          aliasName: this.selectItem.ALIASNAME,
          unitKind: this.selectItem.UNITKIND || 'Shelf',
          unitName: this.selectItem.UNITNAME,
          zoneName: this.selectItem.ZONENAME,
          reserved: this.selectItem.RESERVED || "N",
          banned: this.selectItem.BANNED || "N",
          occupied: this.selectItem.OCCUPIED || "N",
        };

      });
    },
    carrierDialogOpend() {
      this.$refs.formDataRefs.resetFields(); // 正确调用 resetFields 方法 

      this.$nextTick(() => {
        this.carrierFormData = {
          id: this.carrierSelectItem.ID,
          carrierName: this.carrierSelectItem.CARRIERNAME,
          holded: this.carrierSelectItem.HOLDED,
          this: this.carrierSelectItem.STATE,
          reserved: this.carrierSelectItem.RESERVED,
          carrierKind: this.carrierSelectItem.CARRIERKIND,
          machineName: this.carrierSelectItem.MACHINENAME === 'NA' || !this.carrierSelectItem.MACHINENAME ? '未知' : this.carrierSelectItem.MACHINENAME,
          unitName: this.carrierSelectItem.UNITNAME === 'NA' || !this.carrierSelectItem.UNITNAME ? '未知' : this.carrierSelectItem.UNITNAME,
          repairState: this.carrierSelectItem.REPAIRSTATE,
          machineKind: this.carrierSelectItem.MACHINEKIND || "",
          productEmpty: this.carrierSelectItem.PRODUCTEMPTY ? this.carrierSelectItem.PRODUCTEMPTY : 'Y',
          productQuantity: 0,
        };
      });
    }
  },

  props: ["dialogVisible", "CoordinateData", "kindList", "seatList", "emchineData", "arrList", 'app'],
};
</script>

<style lang="scss" scoped>
// .dialogStocker_cls .el-dialog__body {
//   height: 649px  !important;
//   // background-color: #fff !important;
// }
.dialog-btn-query {
  background-image: linear-gradient(180deg, #3399FF 0%, #0067CC 100%);
  box-shadow: inset 0 -2px 0 0 #00488F;
  border-radius: 4px;
}

.GlassInformation_cls {
  color: var(--txt-color);
}

.custom-tooltip-container {
  position: relative;
}

.select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
}

.carrierManagement_select_cls_dialog {
  width: 220px;
  margin: 20px 40px 10px 0;
}

.swicth_color_btn_dark {
  --el-switch-on-color: #00cfbe;
  --el-switch-off-color: #575d6f;
}

.swicth_color_btn_light {
  --el-switch-on-color: #0067cc;
  --el-switch-off-color: #c8c9cc;
}

.ExitConfirmButton {
  background: red;
  color: #fff !important;
}

.highlight {
  border: 2px solid yellow;
  box-shadow: 0 0 5px rgba(255, 255, 0, 0.7);
  transform: scale(1.05);
}
</style>