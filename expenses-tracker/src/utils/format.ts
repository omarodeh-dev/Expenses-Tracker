import type { Period, Priority, SortOption } from "../types/types";

export const PRIORITY_LABELS : Record<Priority,string> = {
    high : "High",
    medium : "Medium",
    low : "Low",
}

export const FREQUENCY_LABELS : Record<Period, string> = {
    daily : "Daily",
    weekly : "Weekly",
    monthly : "Monthly",
    yearly : "Yearly",
}

export const PERIOD_UNITS : Record<Period, string> = {
    daily : "/ day",
    weekly : "/ week",
    monthly : "/ month",
    yearly : "/ year",
}

// used after "x times per ..."
export const PERIOD_NAMES : Record<Period, string> = {
    daily : "day",
    weekly : "week",
    monthly : "month",
    yearly : "year",
}

export const SORT_LABELS : Record<SortOption, string> = {
    default : "Order Added",
    "amount-desc" : "Amount : High to Low",
    "amount-asc" : "Amount : Low to High",
    priority : "Priority"
}

export const CURRENCY = "JOD";

const moneyFormatter = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export const formatMoney = (amount: number) => {
    return moneyFormatter.format(amount);
};

export const formatTimes = (count: number) => {
    if (count === 1) return "once";
    if (count === 2) return "twice";
    return `${count} times`;
};
