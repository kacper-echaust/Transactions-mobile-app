import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Account, FormType, Transactions } from "../types";
const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transactions>([]);
  const [dataAcount, setDataAcount] = useState<Account>({
    balance: "0",
    expenses: "0",
    income: "0",
  });

  useEffect(() => {
    const fetchData = async () => {
      const savedTransactions = await getStorageData<Transactions>(
        "transactions",
        []
      );
      const savedDataAccount = await getStorageData<Account>(
        "cashData",
        dataAcount
      );
      setTransactions(savedTransactions);
      setDataAcount(savedDataAccount);
    };
    fetchData();
  }, []);

  const parseAmount = (value: string): number => {
    return Number(value.trim().replace(",", "."));
  };

  const getStorageData = async <T>(key: string, fallback: T): Promise<T> => {
    try {
      const data = await AsyncStorage.getItem(key);
      if (data != null) {
        return JSON.parse(data) as T;
      }
      return fallback;
    } catch (e) {
      console.error("Błąd przy odczycie transakcji", e);
      return fallback;
    }
  };

  const addTransaction = async (newTransaction: FormType) => {
    const id = Math.floor(Math.random() * 99999).toString();
    const amount = parseAmount(newTransaction.amount);
    const currentExpenses = parseAmount(dataAcount.expenses);
    const currentIncome = parseAmount(dataAcount.income);

    const updatedExpenses = newTransaction.isExpense
      ? currentExpenses + amount
      : currentExpenses;
    const updatedIncome = newTransaction.isExpense
      ? currentIncome
      : currentIncome + amount;
    const updatedBalance = updatedIncome - updatedExpenses;

    const updatedTransactions = [...transactions, { ...newTransaction, id }];
    const updatedDataAcount = {
      expenses: updatedExpenses.toString(),
      income: updatedIncome.toString(),
      balance: updatedBalance.toString(),
    };

    await AsyncStorage.setItem(
      "transactions",
      JSON.stringify(updatedTransactions)
    );
    await AsyncStorage.setItem("cashData", JSON.stringify(updatedDataAcount));

    setDataAcount(updatedDataAcount);
    setTransactions(updatedTransactions);
  };

  return {
    transactions,
    addTransaction,
    dataAcount,
  };
};

export { useTransactions };
