import {useId, useState, type FormEvent} from "react";
import {useApp} from "../../hooks/useApp";
import {PERIODS, PRIORITY, type Expense, type Period, type Priority} from "../../types/types";
import {createExpense} from "../../utils/creators";
import {PERIOD_NAMES, PRIORITY_LABELS} from "../../utils/format";
import {isPeriod, isPriority} from "../../utils/guards";
import {formatMonth} from "../../utils/months";

interface ExpenseFormProps {
    userId: string
    month: string
    // when passed, the form edits this expense instead of adding a new one
    expense?: Expense
    onDone?: () => void
}

type FormField = "title" | "amount" | "priority" | "count"
type FormErrors = Partial<Record<FormField, string>>

const DEFAULT_PERIOD: Period = "monthly"

export function ExpenseForm({userId, month, expense, onDone}: ExpenseFormProps) {
    const {dispatch} = useApp()

    const [title, setTitle] = useState(expense?.title ?? "")
    const [amount, setAmount] = useState(expense ? String(expense.amount) : "")
    const [priority, setPriority] = useState<Priority | "">(expense?.priority ?? "")
    const [count, setCount] = useState(expense ? String(expense.count) : "1")
    const [period, setPeriod] = useState<Period>(expense?.period ?? DEFAULT_PERIOD)
    const [category, setCategory] = useState(expense?.category ?? "")
    const [note, setNote] = useState(expense?.note ?? "")
    const [errors, setErrors] = useState<FormErrors>({})

    const id = useId()

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const trimmedTitle = title.trim()
        const trimmedCategory = category.trim()
        const trimmedNote = note.trim()
        const amountNumber = Number(amount)
        const countNumber = Number(count)
        const newErrors: FormErrors = {}

        if (!trimmedTitle) newErrors.title = "Title is required"
        if (!amountNumber || amountNumber <= 0) newErrors.amount = "Amount must be greater than 0"
        if (!priority) newErrors.priority = "Please select a priority"
        if (!Number.isInteger(countNumber) || countNumber < 1) newErrors.count = "Enter a whole number of 1 or more"

        setErrors(newErrors)
        if (!priority || Object.keys(newErrors).length > 0) {
            return
        }

        const fields = {
            title: trimmedTitle,
            amount: amountNumber,
            priority,
            count: countNumber,
            period,
            // do not change month when edit an expense
            month: expense?.month ?? month,
            userId,
            category: trimmedCategory || undefined,
            note: trimmedNote || undefined,
        }

        if (expense) {
            dispatch({type: "UPDATE_EXPENSE", payload: {...fields, id: expense.id}})
        } else {
            dispatch({type: "ADD_EXPENSE", payload: createExpense(fields)})
            setTitle("")
            setAmount("")
            setPriority("")
            setCount("1")
            setPeriod(DEFAULT_PERIOD)
            setCategory("")
            setNote("")
        }

        onDone?.()
    }

    return (
        <form onSubmit={handleSubmit} className="form" noValidate>
            {!expense && <p className="muted form-hint">Adding to {formatMonth(month)}</p>}

            <label htmlFor={`${id}-title`}>Title</label>
            <input
                id={`${id}-title`}
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            {errors.title && <p className="error">{errors.title}</p>}

            <label htmlFor={`${id}-amount`}>Amount (each time)</label>
            <input
                id={`${id}-amount`}
                type="number"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            {errors.amount && <p className="error">{errors.amount}</p>}

            <label htmlFor={`${id}-priority`}>Priority</label>
            <select
                id={`${id}-priority`}
                value={priority}
                onChange={(e) => {
                    const value = e.target.value
                    setPriority(isPriority(value) ? value : "")
                }}
            >
                <option value="">Select priority</option>
                {PRIORITY.map(p => (
                    <option key={p} value={p}>
                        {PRIORITY_LABELS[p]}
                    </option>
                ))}
            </select>
            {errors.priority && <p className="error">{errors.priority}</p>}

            <label htmlFor={`${id}-count`}>How often</label>
            <div className="frequency-row">
                <input
                    id={`${id}-count`}
                    type="number"
                    min="1"
                    step="1"
                    value={count}
                    onChange={(e) => setCount(e.target.value)}
                />
                <span className="muted">times per</span>
                <select
                    aria-label="Period"
                    value={period}
                    onChange={(e) => {
                        const value = e.target.value
                        setPeriod(isPeriod(value) ? value : DEFAULT_PERIOD)
                    }}
                >
                    {PERIODS.map(p => (
                        <option key={p} value={p}>
                            {PERIOD_NAMES[p]}
                        </option>
                    ))}
                </select>
            </div>
            {errors.count && <p className="error">{errors.count}</p>}

            <label htmlFor={`${id}-category`}>Category (optional)</label>
            <input
                id={`${id}-category`}
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            />

            <label htmlFor={`${id}-note`}>Note (optional)</label>
            <textarea
                id={`${id}-note`}
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
            />

            <button type="submit">{expense ? "Save Changes" : "Add Expense"}</button>
            {expense && <button type="button" onClick={onDone}>Cancel</button>}
        </form>
    )
}
