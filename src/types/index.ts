export type SingleTransaction = {
  title: string;
  amount: string;
  category: Category;
  id: string;
  isExpense: boolean;
};
export type Transactions = SingleTransaction[];

export type FormType = Omit<SingleTransaction, "id">;
export type Category = {
  title: string;
  icon: string;
};
export type Account = {
  balance: string;
  income: string;
  expenses: string;
};
