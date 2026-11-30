import type { UserTotals } from "../../types/types";
import { formatMoney } from "../../utils/format";

interface SalarySummaryProps {
    summary : UserTotals
    periodText : string
}

export function SalarySummary({summary, periodText} : SalarySummaryProps) {
    return (
        <div>
            <div className="cards">
                <div className="card">
                    <span className="card-label">Salary</span>
                    <span className="card-value">{formatMoney(summary.salary)}</span>
                </div>
                <div className="card">
                    <span className="card-label">Expenses</span>
                    <span className="card-value">{formatMoney(summary.totalExpenses)}</span>
                </div>
                <div className={summary.isOverBudget ? "card card-negative" : "card"}>
                    <span className="card-label">Remaining</span>
                    <span className="card-value">{formatMoney(summary.remaining)}</span>
                </div>
            </div>

            {summary.isOverBudget && (
                <p className="warning" role="alert">
                    Your expenses exceed your salary by {formatMoney(Math.abs(summary.remaining))} {periodText}.
                </p>
            )}
        </div>
    )

}
