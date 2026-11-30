import { useState } from "react";
import { ExpenseForm } from "./components/expenses/ExpenseForm";
import { ExpenseList } from "./components/expenses/ExpenseList";
import { Summary } from "./components/summary/Summary";
import { MonthPicker } from "./components/ui/MonthPicker";
import { UserForm } from "./components/users/UserForm";
import { UserList } from "./components/users/UserList";
import { useApp } from "./hooks/useApp";
import { getCurrentMonth } from "./utils/months";


function App() {
  const {state} = useApp()
  const selectedUser = state.users.find(user => user.id === state.selectedUserId)
  // the month being viewed (YYYY-MM), shared by the summary, the expense form and the expense list
  const [month, setMonth] = useState(getCurrentMonth)

  return (
    <main className ="app">
      <header className="app-header">
        <h1>Expenses Tracker</h1>
        <p className={selectedUser ? "status status-active" : "status"}>
          {selectedUser ? `Selected user: ${selectedUser.name}` : "No user selected"}
        </p>
      </header>

      <div className="layout">
        <section className="panel">
          <h2>Add User</h2>
          <UserForm />
        </section>

        <section className="panel panel-scroll">
          <h2>Users</h2>
          <UserList />
        </section>

        {selectedUser && (
          <>
            <section className="panel panel-wide">
              <div className="panel-header">
                <h2>Summary</h2>
                <MonthPicker month={month} onChange={setMonth} />
              </div>
              <Summary month={month} />
            </section>

            <section className="panel">
              <h2>Add Expense</h2>
              <ExpenseForm key={selectedUser.id} userId={selectedUser.id} month={month} />
            </section>

            <section className="panel panel-scroll">
              <h2>Expenses</h2>
              <ExpenseList key={selectedUser.id} userId={selectedUser.id} month={month} />
            </section>
          </>
        )}
      </div>
    </main>
  )
}

export default App
