import { useId, useState } from "react";
import { useUserSummary } from "../../hooks/useUserSummary";
import { countMonths, formatMonth, isMonth } from "../../utils/months";
import { PriorityBreakdown } from "./PriorityDetails";
import { SalarySummary } from "./SalaryDetails";

type PeriodMode = "month" | "range"

interface SummaryProps {
    month: string
}

export function Summary({month}: SummaryProps) {
    const [mode, setMode] = useState<PeriodMode>("month")
    const [rangeStart, setRangeStart] = useState(month)
    const [rangeEnd, setRangeEnd] = useState(month)
    const id = useId()

    const from = mode === "month" ? month : (rangeStart)
    const to = mode === "month" ? month : (rangeEnd)
    const monthCount = countMonths(from, to)

    const summary = useUserSummary(from, to)

    function chooseRange() {
        setRangeStart(month)
        setRangeEnd(month)
        setMode("range")
    }

    if(summary === null) {
        return null
    }

    const periodText = monthCount === 1
        ? formatMonth(from)
        : `${formatMonth(from)} – ${formatMonth(to)} (${monthCount} months)`

    return (
        <div className="summary">
            <div className="period-picker">
                <div className="segmented" role="group" aria-label="Summary period">
                    <button type="button" aria-pressed={mode === "month"} onClick={() => setMode("month")}>
                        Selected month
                    </button>
                    <button type="button" aria-pressed={mode === "range"} onClick={chooseRange}>
                        Custom range
                    </button>
                </div>

                {mode === "range" && (
                    <div className="range-inputs">
                        <label htmlFor={`${id}-from`}>From</label>
                        <input
                            id={`${id}-from`}
                            type="month"
                            value={rangeStart}
                            onChange={(e) => {
                                if (isMonth(e.target.value)) setRangeStart(e.target.value)
                            }}
                        />
                        <label htmlFor={`${id}-to`}>To</label>
                        <input
                            id={`${id}-to`}
                            type="month"
                            value={rangeEnd}
                            onChange={(e) => {
                                if (isMonth(e.target.value)) setRangeEnd(e.target.value)
                            }}
                        />
                    </div>
                )}
            </div>

            <p className="muted period-text">Showing {periodText}</p>

            <SalarySummary summary={summary} periodText={monthCount === 1 ? "this month" : "in this period"} />

            <h3>By Priority</h3>
            <PriorityBreakdown byPriority={summary.byPriority} />
        </div>
    )
}
