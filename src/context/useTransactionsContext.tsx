import { createContext, ReactNode, useContext } from "react";
import { useTransactions } from "../hooks/useTransactions";
import { Account, FormType, Transactions } from "../types";

type TransactionsContextType = {
  transactions: Transactions;
  addTransaction: (newTransaction: FormType) => void;
  dataAcount: Account;
};

export const TransactionContext = createContext<
  TransactionsContextType | undefined
>(undefined);

const TransactionProvider = ({ children }: { children: ReactNode }) => {
  const { transactions, addTransaction, dataAcount } = useTransactions();

  return (
    <TransactionContext.Provider
      value={{ transactions, addTransaction, dataAcount }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

const useTransactionsContext = () => {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error("useExpenses must be used within ExpensesProvider");
  }
  return context;
};
export { TransactionProvider, useTransactionsContext };
