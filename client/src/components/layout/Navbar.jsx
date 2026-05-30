const Navbar = () => {
  return (
    <div className="bg-white shadow-sm px-8 py-4 flex justify-between">

      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">

        <img
          src="https://i.pravatar.cc/40"
          alt="user"
          className="rounded-full"
        />

      </div>

    </div>
  );
};

export default Navbar;