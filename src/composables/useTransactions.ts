import { ref, computed } from 'vue';
import type { Transaction, TransactionType } from '@/types/transaction';

const STORAGE_KEY = 'finance-transactions';

export function useTransactions() {
  // Load transactions from localStorage or use empty array
  const transactions = ref<Transaction[]>(
    JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  );

  // Save transactions to localStorage whenever they change
  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions.value));
  }

  // Add a new transaction
  function addTransaction(transaction: Omit<Transaction, 'id'>) {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    transactions.value.unshift(newTransaction);
    saveToStorage();
  }

  // Delete a transaction by ID
  function deleteTransaction(id: string) {
    transactions.value = transactions.value.filter(t => t.id !== id);
    saveToStorage();
  }

  // Calculate totals
  const totalIncome = computed(() => 
    transactions.value
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const totalExpenses = computed(() => 
    transactions.value
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const balance = computed(() => totalIncome.value - totalExpenses.value);

  return {
    transactions,
    totalIncome,
    totalExpenses,
    balance,
    addTransaction,
    deleteTransaction
  };
}