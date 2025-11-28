<script setup lang="ts">
import TransactionForm from '@/components/TransactionForm.vue';
import TransactionList from '@/components/TransactionList.vue';
import SummaryCard from '@/components/SummaryCard.vue';
import { useTransactions } from '@/composables/useTransactions';

const { 
  transactions, 
  totalIncome, 
  totalExpenses, 
  balance, 
  addTransaction, 
  deleteTransaction 
} = useTransactions();

function handleAddTransaction(transaction: any) {
  addTransaction(transaction);
}

function handleDeleteTransaction(id: string) {
  if (confirm('Are you sure you want to delete this transaction?')) {
    deleteTransaction(id);
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-4">
    <div class="max-w-6xl mx-auto">
      <h1 class="text-3xl font-bold text-center my-8">Personal Finance Dashboard</h1>
      
      <!-- Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <SummaryCard 
          title="Balance" 
          :amount="balance" 
          :type="balance >= 0 ? 'income' : 'expense'" 
        />
        <SummaryCard title="Income" :amount="totalIncome" type="income" />
        <SummaryCard title="Expenses" :amount="totalExpenses" type="expense" />
      </div>

      <div class="space-y-6">
        <!-- Add Transaction Form -->
        <div class="bg-white p-6 rounded-lg shadow">
          <h2 class="text-xl font-semibold mb-4">Add Transaction</h2>
          <TransactionForm @submit="handleAddTransaction" />
        </div>
        
        <!-- Transaction List -->
        <div class="bg-white p-6 rounded-lg shadow">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-semibold">Recent Transactions</h2>
            <span class="text-sm text-gray-500">
              {{ transactions.length }} transaction{{ transactions.length !== 1 ? 's' : '' }}
            </span>
          </div>
          <TransactionList 
            :transactions="transactions" 
            @delete="handleDeleteTransaction" 
          />
        </div>
      </div>
    </div>
  </div>
</template>