import {getCurrentMonth, isMonth, shiftMonth} from "../../utils/months";

interface MonthPickerProps {
    month: string
    onChange: (month: string) => void
}

export function MonthPicker({month, onChange}: MonthPickerProps) {
    const currentMonth = getCurrentMonth()

    return (
        <div className="month-picker">
            <button type="button" aria-label="Previous month" onClick={() => onChange(shiftMonth(month, -1))}>
                ‹
            </button>
            <input
                type="month"
                aria-label="Month"
                value={month}
                onChange={(e) => {
                    if (isMonth(e.target.value)) onChange(e.target.value)
                }}
            />
            <button type="button" aria-label="Next month" onClick={() => onChange(shiftMonth(month, 1))}>
                ›
            </button>
            <button type="button" disabled={month === currentMonth} onClick={() => onChange(currentMonth)}>
                This month
            </button>
        </div>
    )
}
