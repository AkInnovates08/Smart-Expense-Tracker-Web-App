const EmptyState = () => {
  return (
    <div className="text-center py-10">

      <h2 className="text-xl font-semibold">
        No Transactions Found
      </h2>

      <p className="text-gray-500">
        Add your first transaction.
      </p>

    </div>
  );
};

export default EmptyState;