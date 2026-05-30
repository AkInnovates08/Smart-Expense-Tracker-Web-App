function Navbar({
  setPage,
  logout,
}) {
  return (
    <nav
      style={{
        background: "#111827",
        padding: "15px",
        display: "flex",
        justifyContent:
          "space-between",
      }}
    >
      <h2
        style={{
          color: "white",
          margin: 0,
        }}
      >
        Smart Expense Tracker
      </h2>

      <div>
        <button
          onClick={() =>
            setPage(
              "dashboard"
            )
          }
        >
          Dashboard
        </button>

        <button
          onClick={() =>
            setPage(
              "transactions"
            )
          }
          style={{
            marginLeft:
              "10px",
          }}
        >
          Transactions
        </button>

        <button
          onClick={logout}
          style={{
            marginLeft:
              "10px",
            background:
              "#EF4444",
            color: "white",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;