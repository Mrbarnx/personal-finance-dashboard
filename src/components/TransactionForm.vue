<script setup lang="ts">
import { ref } from 'vue';
import type { TransactionType } from '../types/transaction';

const props = defineProps<{
  onSubmit: (transaction: {
    amount: number;
    category: string;
    date: string;
    description: string;
    type: TransactionType;
  }) => void;
}>();

const transactionType = ref<TransactionType>('expense');
const amount = ref('');
const category = ref('');
const date = ref(new Date().toISOString().split('T')[0]);
const description = ref('');

const categories = [
  'Food', 'Transportation', 'Housing', 'Utilities', 
  'Entertainment', 'Shopping', 'Salary', 'Other'
];

function handleSubmit() {
  if (!amount.value || !category.value) return;
  
  props.onSubmit({
    amount: parseFloat(amount.value),
    category: category.value,
    date: date.value,
    description: description.value || '',
    type: transactionType.value,
  });

  // Reset form
  amount.value = '';
  description.value = '';
  category.value = '';
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div class="flex space-x-4">
      <div class="flex-1">
        <label class="block text-sm font-medium text-gray-700">Type</label>
        <select 
          v-model="transactionType" 
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>
      <div class="flex-1">
        <label class="block text-sm font-medium text-gray-700">Amount</label>
        <div class="mt-1 relative rounded-md shadow-sm">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span class="text-gray-500 sm:text-sm">$</span>
          </div>
          <input
            v-model="amount"
            type="number"
            step="0.01"
            required
            class="block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
            placeholder="0.00"
          />
        </div>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700">Category</label>
        <select 
          v-model="category" 
          required 
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        >
          <option value="" disabled>Select a category</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Date</label>
        <input
          v-model="date"
          type="date"
          required
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        />
      </div>
    </div>

    <div>
      <label class="block text-sm font-medium text-gray-700">Description</label>
      <input
        v-model="description"
        type="text"
        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        placeholder="Optional description"
      />
    </div>

    <button
      type="submit"
      class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
    >
      Add {{ transactionType === 'income' ? 'Income' : 'Expense' }}
    </button>
  </form>
</template>