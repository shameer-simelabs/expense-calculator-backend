import { Request } from 'express'

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string
  }
}

export interface User {
  id: string
  email: string
  name: string
  password: string
  createdAt: Date
  updatedAt: Date
}

export interface expenseSummary {
  expenses: Expense[]
  totalSum: number
}

export interface RegisterData {
  email: string
  password: string
  name: string
}

export interface LoginData {
  email: string
  password: string
}

export interface ExpensePayload {
  amount: number
  title: string
  expenseDate: Date
}
export interface Expense {
  id: number
  title: string
  amount: number | Decimal
  expenseDate: Date
  categoryId: number
  userId: string
  createdAt: Date
  category: {
    id: number
    title: string
  }
}

export type Decimal = {
  toNumber(): number
}
export interface ExpenseListResponse {
  expenses: Expense[]
  totalSum: number
}