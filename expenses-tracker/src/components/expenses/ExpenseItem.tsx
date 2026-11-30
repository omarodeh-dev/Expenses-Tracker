import type {Expense} from "../../types/types";
import {toMonthly} from "../../utils/calculations";
import {formatDate, formatMoney, PERIOD_UNITS} from "../../utils/format";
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
                    {formatMoney(expense.amount)} {PERIOD_UNITS[expense.frequency]}
                    {expense.frequency === "yearly" && (
                        <span className="muted">
                            {" "}({formatMoney(toMonthly(expense.amount, expense.frequency))} {PERIOD_UNITS.monthly})
                        </span>
                    )}
                </div>
                <div className="muted">
                    Starts {formatDate(expense.date)}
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
