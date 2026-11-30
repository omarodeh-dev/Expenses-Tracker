import { useMemo } from "react";
import type { UserTotals } from "../types/types";
import { getUserTotals } from "../utils/calculations";
import { useApp } from "./useApp";

// totals for the selected user from one month to another (YYYY-MM, both included)
export function useUserSummary(from: string, to: string): UserTotals | null {
    const {state} = useApp()
    const user = state.users.find(u => u.id === state.selectedUserId)


    return useMemo(
        () => (user ? getUserTotals(user, state.expenses, from, to) : null),
        [user, state.expenses, from, to]
    )
}
