import {
  FaHome,
  FaWallet,
  FaChartPie,
  FaMoneyBillWave
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white fixed">

      <div className="text-2xl font-bold p-6 border-b border-slate-700">
        Expense Tracker
      </div>

      <nav className="mt-8">

        <ul className="space-y-3">

          <li>
            <Link
              to="/"
              className="flex items-center gap-3 px-6 py-3 hover:bg-slate-800"
            >
              <FaHome />
              Dashboard
            </Link>
          </li>

          <li>
            <Link
              to="/transactions"
              className="flex items-center gap-3 px-6 py-3 hover:bg-slate-800"
            >
              <FaWallet />
              Transactions
            </Link>
          </li>

          <li>
            <div className="flex items-center gap-3 px-6 py-3 hover:bg-slate-800 cursor-pointer">
              <FaMoneyBillWave />
              Budget
            </div>
          </li>

          <li>
            <div className="flex items-center gap-3 px-6 py-3 hover:bg-slate-800 cursor-pointer">
              <FaChartPie />
              Analytics
            </div>
          </li>

        </ul>

      </nav>

    </div>
  );
};

export default Sidebar;