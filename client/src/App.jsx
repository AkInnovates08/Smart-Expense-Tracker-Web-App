import { useState } from "react";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";

import Transactions from "./pages/Transactions";

import Sidebar from "./components/Sidebar";

function App() {

  const [isLoggedIn,
    setIsLoggedIn] =
    useState(
      !!sessionStorage.getItem(
        "user"
      )
    );

  const [page,
    setPage] =
    useState(
      "dashboard"
    );

  const logout = () => {

    sessionStorage.removeItem(
      "user"
    );

    setIsLoggedIn(false);

  };

  if (!isLoggedIn) {

    return (
      <Login
        setIsLoggedIn={
          setIsLoggedIn
        }
      />
    );

  }

  return (
    <div>

      <Sidebar
        setPage={setPage}
        logout={logout}
      />

      <div
        style={{
          marginLeft:
            "260px",
        }}
      >
        {page ===
        "dashboard" ? (
          <Dashboard />
        ) : (
          <Transactions />
        )}
      </div>

    </div>
  );
}

export default App;