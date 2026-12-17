import { useNavigate } from "react-router-dom";


function Topbar({ onMenuClick }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-white px-4 sm:px-6">
      {/* Left side */}
      <div className="flex  items-center gap-3">
        <button
          type="button"
          aria-label="Open navigation menu"
         onClick={onMenuClick}
          className="text-xl text-[#05081e] lg:hidden"
        >
          ☰
        </button>

        <h1 className="font-heading text-lg font-semibold">
          Dashboard
        </h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <button className="hidden items-center gap-3 rounded-md border border-border px-3 py-2 text-sm text-[#747686] sm:flex">
          <span>Search anything...</span>
          <span className="rounded border border-border px-1.5 py-0.5 text-xs">
            Ctrl K
          </span>
        </button>

        {/* Profile */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8EDFF] text-sm font-semibold text-primary">
          A
        </div>

        {/* To Logout From Here  ..... */}
        <button
          onClick={handleLogout}
          className="rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-gray-100"
        >
          Logout
        </button>


      </div>
    </header>
  )
}

export default Topbar