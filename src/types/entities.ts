export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Account {
  id: string
  name: string
  type: "checking" | "savings" | "credit" | "investment"
  balance: number
  currency: string
  lastUpdated?: string
}