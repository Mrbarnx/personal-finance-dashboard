<script setup lang="ts">
const props = defineProps<{
  title: string;
  amount: number;
  type?: 'default' | 'income' | 'expense';
}>();

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

const amountClass = {
  default: 'text-gray-900',
  income: 'text-green-600',
  expense: 'text-red-600'
}[props.type || 'default'];
</script>

<template>
  <div class="bg-white px-4 py-5 sm:p-6 rounded-lg shadow">
    <dt class="text-sm font-medium text-gray-500 truncate">
      {{ title }}
    </dt>
    <dd class="mt-1 text-3xl font-semibold" :class="amountClass">
      {{ formatCurrency(amount) }}
    </dd>
  </div>
</template>