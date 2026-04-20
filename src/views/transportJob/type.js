

const fromConfig = {
    lebPosition: 'right',
    lebWidth: '80px',
    lebSize: 'small'
}

const formItems = [
    // 传值的格式 参考如下
    { label: "名称", prop: "name", type: "input", width: "220px", isClearable: true },
    { label: "选择", prop: "select", type: "select", width: "220px", option: [{ label: 1, value: "选项1" }, { label: 2, value: "选项2" }], isFilterable: true },
    { label: "选择", prop: "select", type: "select", width: "220px", option: [{ label: 1, value: "选项1" }, { label: 2, value: "选项2" }], isFilterable: true },
    { label: "选择", prop: "select", type: "select", width: "220px", option: [{ label: 1, value: "选项1" }, { label: 2, value: "选项2" }], isFilterable: true },
    { label: "选择", prop: "select", type: "select", width: "220px", option: [{ label: 1, value: "选项1" }, { label: 2, value: "选项2" }], isFilterable: true },
    // { label: "数字", prop: "number", type: "number", width: "80%" },
    // { label: "单选", prop: "radio", type: "radio", option: [{ label: 1, value: "单选1" }, { label: 2, value: "单选2" }] },
    // { label: "级联选择", prop: "cascader", type: "cascader", width: "80%", isClearable: true, option: [], cascaderProps: {} },
    // { label: "单选", prop: "radio", type: "radio", option: [{ label: 1, value: "单选1" }, { label: 2, value: "单选2" }] },
    // { label: "多选", prop: "checkbox", type: "checkbox", option: ["单选1", "单选2", "单选3"] },
    // { label: "时间选择", prop: "timePicker", type: "timePicker", format: 'HH:mm:ss', width: "80%" },
    // { label: "日期选择", prop: "datePicker", type: "datePicker", dateFormat: 'yyyy-MM-dd', width: "80%" },
    // { label: "备注", prop: "notes", type: "input", width: "80%", isClearable: true, inpType: "textarea", rows: 3 },
]
const ruleForm = {
    name: '',
    select: "",
    cascader: "",
    radio: '',
    checkbox: [],
    timePicker: '',
    datePicker: '',
    notes: ''
}

const rules = {
    name: [
        { required: true, message: '请输入名称', trigger: 'blur' },
    ],
    select: [
        { required: true, message: '请选择', trigger: 'blur' },
    ],
    cascader: [
        { required: true, message: '请选择', trigger: 'blur' },
    ],
}
export default {
    formItems,
    rules,
    fromConfig,
    ruleForm
}