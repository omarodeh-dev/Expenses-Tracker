import type {AppState, Expense, User} from "../types/types";
import {isFrequency, isPeriod, isPriority} from "./guards";
import {isMonth} from "./months";


export const STORAGE_KEY = "expenses-tracker:state";

interface StoredState {
    data: AppState;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isValidNumber(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value);
}

function isUser(value: unknown): value is User {
    return isRecord(value)
        && typeof value.id === "string"
        && typeof value.name === "string"
        && isValidNumber(value.salary)
        && isFrequency(value.salaryPeriod);
}

function isCount(value: unknown): value is number {
    return typeof value === "number" && Number.isInteger(value) && value >= 1;
}


function toExpense(value: unknown): Expense | null {
    if (!isRecord(value)) return null;

    const month = isMonth(value.month)
        ? value.month
        : typeof value.date === "string" ? value.date.slice(0, 7) : undefined;
    const period = isPeriod(value.period) ? value.period : value.frequency;
    const count = value.count === undefined ? 1 : value.count;

    const {id, title, amount, priority, userId, category, note} = value;

    if (typeof id !== "string"
        || typeof title !== "string"
        || !isValidNumber(amount)
        || !isPriority(priority)
        || !isPeriod(period)
        || !isCount(count)
        || !isMonth(month)
        || typeof userId !== "string"
        || (category !== undefined && typeof category !== "string")
        || (note !== undefined && typeof note !== "string")) {
        return null;
    }

    return {id, title, amount, priority, count, period, month, userId, category, note};
}


export function parseStoredState(raw: string | null): AppState | null {
    if (raw === null) return null;

    let parsed: unknown;
    try {
        parsed = JSON.parse(raw);
    } catch {
        return null;
    }

    if (!isRecord(parsed) || !isRecord(parsed.data)) {
        return null;
    }

    const {users, expenses, selectedUserId} = parsed.data;
    if (!Array.isArray(users) || !Array.isArray(expenses)) return null;

    const validUsers = users.filter(isUser);
    const userIds = new Set(validUsers.map(user => user.id));
    const validExpenses = expenses
        .map(toExpense)
        .filter((expense): expense is Expense => expense !== null && userIds.has(expense.userId));

    return {
        users: validUsers,
        expenses: validExpenses,
        selectedUserId: typeof selectedUserId === "string" && userIds.has(selectedUserId)
            ? selectedUserId
            : null,
    };
}

export function loadState(fallback: AppState): AppState {
    try {
        return parseStoredState(localStorage.getItem(STORAGE_KEY)) ?? fallback;
    } catch {
        return fallback;
    }
}

export function saveState(state: AppState): void {
    const stored: StoredState = {data: state};
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch (error) {
        console.warn("Could not save to localStorage:", error);
    }
}
