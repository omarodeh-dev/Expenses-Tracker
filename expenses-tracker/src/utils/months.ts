

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

export function isMonth(value: unknown): value is string {
    return typeof value === "string" && MONTH_PATTERN.test(value);
}

function toMonthString(year: number, monthIndex: number): string {
    return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

export function getCurrentMonth(): string {
    const now = new Date();
    return toMonthString(now.getFullYear(), now.getMonth());
}

// move a month forward (positive) or back (negative), crossing years as needed
export function shiftMonth(month: string, delta: number): string {
    const [year, monthNumber] = month.split("-").map(Number);
    // Date rolls month -1 or 12 over into the previous or next year
    const date = new Date(year, monthNumber - 1 + delta, 1);
    return toMonthString(date.getFullYear(), date.getMonth());
}

// number of months from "from" to "to", counting both ends: Jan–Mar is 3
export function countMonths(from: string, to: string): number {
    const [fromYear, fromMonth] = from.split("-").map(Number);
    const [toYear, toMonth] = to.split("-").map(Number);
    return (toYear - fromYear) * 12 + (toMonth - fromMonth) + 1;
}

// "YYYY-MM" strings sort in date order, so plain string comparison works
export function isMonthInRange(month: string, from: string, to: string): boolean {
    return month >= from && month <= to;
}

// first month of the same year, e.g. "2026-11" -> "2026-01"
export function getStartOfYear(month: string): string {
    return `${month.slice(0, 4)}-01`;
}

export function getDaysInMonth(month: string): number {
    const [year, monthNumber] = month.split("-").map(Number);
    // day 0 of the next month is the last day of this month
    return new Date(year, monthNumber, 0).getDate();
}

const monthFormatter = new Intl.DateTimeFormat(undefined, {month: "long", year: "numeric"});

export function formatMonth(month: string): string {
    const [year, monthNumber] = month.split("-").map(Number);
    return monthFormatter.format(new Date(year, monthNumber - 1, 1));
}
