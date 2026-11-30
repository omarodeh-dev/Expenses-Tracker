import type {Expense} from "../../types/types";
import {getExpenseCost} from "../../utils/calculations";
import {formatMoney, formatTimes, PERIOD_NAMES} from "../../utils/format";
import {PriorityBadge} from "../ui/PriorityBadge";

interface ExpenseItemProps {
    expense: Expense
    onEdit: () => void
    onDelete: () => void
}

export function ExpenseItem({expense, onEdit, onDelete}: ExpenseItemProps) {
    return (
        <li className="expense-item">
            <div className="expense-details">
                <div className="expense-title">
                    <strong>{expense.title}</strong>
                    <PriorityBadge priority={expense.priority} />
                </div>
                <div className="expense-amount">
                    {formatMoney(getExpenseCost(expense))}
                    <span className="muted"> this month</span>
                </div>
                <div className="muted">
                    {formatMoney(expense.amount)}, {formatTimes(expense.count)} per {PERIOD_NAMES[expense.period]}
                    {expense.category && ` · ${expense.category}`}
                </div>
                {expense.note && <div className="muted">{expense.note}</div>}
            </div>

            <div className="actions">
                <button type="button" onClick={onEdit}>Edit</button>
                <button type="button" className="btn-danger" onClick={onDelete}>Delete</button>
            </div>
        </li>
    )
}
