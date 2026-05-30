function Sidebar({
  setPage,
  logout,
}) {
  return (
    <div
      style={{
        width: "260px",
        background: "#0F172A",
        color: "white",
        height: "100vh",
        padding: "25px",
        position: "fixed",
        left: 0,
        top: 0,
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#60A5FA",
        }}
      >
        Smart Expense
      </h2>

      <button
        onClick={() =>
          setPage("dashboard")
        }
        style={menuBtn}
      >
        📊 Dashboard
      </button>

      <button
        onClick={() =>
          setPage(
            "transactions"
          )
        }
        style={menuBtn}
      >
        💰 Transactions
      </button>

      <button
        onClick={logout}
        style={{
          ...menuBtn,
          background:
            "#EF4444",
        }}
      >
        🚪 Logout
      </button>

      <div
        style={{
          position:
            "absolute",
          bottom: "30px",
          left: "25px",
        }}
      >
        <p
          style={{
            color: "#94A3B8",
          }}
        >
          MERN Stack Project
        </p>
      </div>
    </div>
  );
}

const menuBtn = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  background: "#1E293B",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "15px",
  textAlign: "left",
};

export default Sidebar;