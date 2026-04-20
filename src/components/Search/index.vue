<template>
	<div>
		<el-select clearable :disabled="myDisabled" :class="[props.text ? 'header' : '']" :style="props.myStyle" v-model="myValue"
			@change="changeSelect" :placeholder="props.placeholder" suffix-icon="CaretBottom" :clearable="myClearable">
			<template #prefix>{{ props.text }}</template>
			<el-option v-for="item in myOptions" :key="resName(item as propName, 'value')"
				:label="resName(item as propName, 'label')" :value="resName(item as propName, 'value')" />
		</el-select>
	</div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps({
	search: String,
	options: {
		type: Array,
		default: []
	},
	placeholder: String,
	myStyle: {
		type: Object,
		default: {
			width: '200px',
			height: '28px'
		}
	},
	text: {
		type: String,
		default: ''
	},
	propName: {
		type: Object,
		default: {
			value: 'value',
			label: 'label'
		}
	},
  disabled: {
    type: Boolean,
    default: false
  },
  clearable: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['update:search'])

const myValue = ref(props.search)
const myOptions = ref(props.options)
const myDisabled = ref(props.disabled)
const myClearable = ref(props.clearable)

watch(props, (n, l) => {
	myValue.value = n.search
	myOptions.value = n.options
  myDisabled.value = n.disabled
})

interface propName {
	[propName: string]: string
}

const resName = (item: propName, name: string): any => {
	const index = props.propName[name]
	return item[index]
}

const changeSelect = (e: any) => {
  emit('update:search', e)
}
</script>

<style lang="scss" scoped>
.header {
	:deep(.el-input__prefix-inner) {
		>div {
			height: 18px !important;
			border-right: 1px solid #DCDEE0;
			padding-right: 5px;
		}
	}
}
</style>
