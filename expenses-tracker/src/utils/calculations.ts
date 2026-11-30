import type {Expense,Frequency,Period,PriorityTotals,User,UserTotals} from "../types/types";
import {countMonths, getDaysInMonth, isMonthInRange} from "./months";

const MONTHS_IN_YEAR = 12;
const DAYS_IN_WEEK = 7;


export function toMonthly(amount: number, frequency: Frequency): number {
    switch (frequency) {
        case "monthly":
            return amount;
        case "yearly":
            return Math.round(amount / MONTHS_IN_YEAR);
        default:
            throw new Error(`Unhandled frequency: ${frequency}`);
    }
}

export function getOccurrencesInMonth(count: number, period: Period, month: string): number {
    switch (period) {
        case "daily":
            return count * getDaysInMonth(month);
        case "weekly":
            return count * getDaysInMonth(month) / DAYS_IN_WEEK;
        case "monthly":
            return count;
        case "yearly":
            return count / MONTHS_IN_YEAR;
        default:
            throw new Error(`Unhandled period: ${period}`);
    }
}

export function getExpenseCost(expense: Expense): number {
    return expense.amount * getOccurrencesInMonth(expense.count, expense.period, expense.month);
}

export function getMonthExpenses(expenses: Expense[], userId: string, month: string): Expense[] {
    return expenses.filter(expense => expense.userId === userId && expense.month === month);
}

export function getTotalCost(expenses: Expense[]): number {
    return expenses.reduce((total, expense) => total + getExpenseCost(expense), 0);
}

export function getPriorityTotals(expenses: Expense[]): PriorityTotals {
    const priorityTotals: PriorityTotals = {
        low: 0,
        medium: 0,
        high: 0,
    }
    for(const e of expenses){
        priorityTotals[e.priority] += getExpenseCost(e);
    }
    return priorityTotals;
}

export function getUserTotals(user: User, expenses: Expense[], from: string, to: string): UserTotals {
    const rangeExpenses = expenses.filter(
        expense => expense.userId === user.id && isMonthInRange(expense.month, from, to),
    );
    const salary = toMonthly(user.salary, user.salaryPeriod) * countMonths(from, to);
    const totalExpenses = getTotalCost(rangeExpenses);
    const remaining = salary - totalExpenses;
    return {
        salary,
        remaining,
        userId: user.id,
        totalExpenses,
        byPriority: getPriorityTotals(rangeExpenses),
        isOverBudget: remaining < 0,
    }
}
