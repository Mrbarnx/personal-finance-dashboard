<script setup lang="ts">
import type { Transaction } from '../types/transaction';

const props = defineProps<{
  transactions: Transaction[];
  onDelete: (id: string) => void;
}>();

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}
</script>

<template>
  <div class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
    <table class="min-w-full divide-y divide-gray-300">
      <thead class="bg-gray-50">
        <tr>
          <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Date</th>
          <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Description</th>
          <th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Category</th>
          <th scope="col" class="px-3 py-3.5 text-right text-sm font-semibold text-gray-900">Amount</th>
          <th scope="col" class="relative py-3.5 pl-3 pr-4 sm:pr-6">
            <span class="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200 bg-white">
        <tr v-for="transaction in transactions" :key="transaction.id">
          <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
            {{ new Date(transaction.date).toLocaleDateString() }}
          </td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
            {{ transaction.description || 'No description' }}
          </td>
          <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
            {{ transaction.category }}
          </td>
          <td 
            class="whitespace-nowrap px-3 py-4 text-sm font-medium text-right"
            :class="transaction.type === 'income' ? 'text-green-600' : 'text-red-600'"
          >
            {{ transaction.type === 'income' ? '+' : '-' }}{{ formatCurrency(transaction.amount) }}
          </td>
          <td class="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
            <button
              @click="onDelete(transaction.id)"
              class="text-red-600 hover:text-red-900"
            >
              Delete
            </button>
          </td>
        </tr>
        <tr v-if="transactions.length === 0">
          <td colspan="5" class="px-3 py-4 text-sm text-center text-gray-500">
            No transactions yet. Add one to get started!
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>