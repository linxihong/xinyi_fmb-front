<template>
  <div>
    <div class="navi-time">{{ time }}</div>
    <div class="navi-date">{{ date }}</div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'naviTime'
};
</script>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { formatDateV2 } from '@/utils/common';

const time = ref('');
const date = ref('');

onMounted(() => {

  formatValue();
  setInterval(() => {
    formatValue();
  }, 1000);
})

function formatValue() {
  let current = new Date();
  time.value = formatDateV2(current, 'hh:mm:ss ') + getWeekDay(current.getDay());
  date.value = formatDateV2(current, 'yyyy/MM/dd');
}

function getWeekDay(week: any) {

  let str = '';
  if (week == 0) {
    str = "Sun";
  } else if (week == 1) {
    str = "Mon";
  } else if (week == 2) {
    str = "Tue";
  } else if (week == 3) {
    str = "Wed";
  } else if (week == 4) {
    str = "Thu";
  } else if (week == 5) {
    str = "Fri";
  } else if (week == 6) {
    str = "Sat";
  }

  return str;
}
</script>

<style lang="scss">
.navi-time {
  padding: 2px;
  color: var(--txt-color) !important;
  font-size: 12px;
}

.navi-date {
  padding: 2px;
  color: var(--txt-color) !important;
  font-size: 12px;
}
</style>
