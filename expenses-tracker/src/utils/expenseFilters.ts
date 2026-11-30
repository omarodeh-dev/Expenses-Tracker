import { PRIORITY, type Expense, type ExpenseFilter } from "../types/types";
import { getExpenseCost } from "./calculations";

export const DEFAULT_FILTERS : ExpenseFilter = {
    priority : "all",
    period : "all",
    sortBy : "default",
}

export function applyFilters(expense : Expense[], filters : ExpenseFilter): Expense[] {
    const filtered = expense.filter(e =>
    (filters.priority === "all" || e.priority === filters.priority) &&
    (filters.period === "all" || e.period === filters.period),
    )

    switch(filters.sortBy) {
        case "amount-desc" :
            return filtered.toSorted((a,b) => getExpenseCost(b) - getExpenseCost(a))
        case "amount-asc" :
            return filtered.toSorted((a,b) => getExpenseCost(a) - getExpenseCost(b))
        case "priority" :
            return filtered.toSorted(
                (a,b) => PRIORITY.indexOf(a.priority) - PRIORITY.indexOf(b.priority),
            )
        case "default" :
            return filtered
    }
}
