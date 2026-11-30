import {useState} from "react";
import {useApp} from "../../hooks/useApp";
import type {Expense, ExpenseFilter} from "../../types/types";
import {getMonthExpenses} from "../../utils/calculations";
import {applyFilters, DEFAULT_FILTERS} from "../../utils/expenseFilters";
import {formatMonth} from "../../utils/months";
import {ExpenseForm} from "./ExpenseForm";
import {ExpenseItem} from "./ExpenseItem";
import {ExpenseFilterBar} from "./ExpensesFilterBar";

interface ExpenseListProps {
    userId: string
    month: string
}

export function ExpenseList({userId, month}: ExpenseListProps) {
    const {state, dispatch} = useApp()
    const [filters, setFilters] = useState<ExpenseFilter>(DEFAULT_FILTERS)
    const [editingId, setEditingId] = useState<string | null>(null)

    function handleDelete(expense: Expense) {
        if (window.confirm(`Delete the expense "${expense.title}"?`)) {
            dispatch({type: "DELETE_EXPENSE", payload: {id: expense.id}})
        }
    }

    const monthExpenses = getMonthExpenses(state.expenses, userId, month)

    if (monthExpenses.length === 0) {
        return <p className="empty">No expenses in {formatMonth(month)} yet. Add one using the form.</p>
    }

    const visibleExpenses = applyFilters(monthExpenses, filters)

    return (
        <div className="list-body">
            <ExpenseFilterBar filters={filters} onChange={setFilters} />

            {visibleExpenses.length === 0 ? (
                <p className="empty">No expenses match these filters.</p>
            ) : (
                <ul className="expense-list scroll-area">
                    {visibleExpenses.map(expense =>
                        expense.id === editingId ? (
                            <li key={expense.id} className="expense-item">
                                <ExpenseForm
                                    userId={userId}
                                    month={month}
                                    expense={expense}
                                    onDone={() => setEditingId(null)}
                                />
                            </li>
                        ) : (
                            <ExpenseItem
                                key={expense.id}
                                expense={expense}
                                onEdit={() => setEditingId(expense.id)}
                                onDelete={() => handleDelete(expense)}
                            />
                        ),
                    )}
                </ul>
            )}
        </div>
    )
}
