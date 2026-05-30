import StatCard from "./StatCard";

const SummaryCards = () => {

  return (

    <div className="grid md:grid-cols-3 gap-6">

      <StatCard
        title="Total Income"
        value="50,000"
        color="green"
      />

      <StatCard
        title="Total Expense"
        value="18,500"
        color="red"
      />

      <StatCard
        title="Savings"
        value="31,500"
        color="blue"
      />

    </div>
  );
};

export default SummaryCards;