import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../../assets/toy-logo.svg";
import { AuthContext } from "../../../Providers/AuthContext";

const NavBar = () => {
  const { user, logOutUser } = useContext(AuthContext);

  const handleLogOut = () => {
    logOutUser().catch((error) => {
      console.error("Logout failed:", error);
    });
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-[#F79837] font-bold"
      : "hover:text-[#F79837] transition-colors";

  const userInitial = (user?.displayName || user?.email || "U")
    .trim()
    .charAt(0)
    .toUpperCase();

  const avatar = user?.photoURL ? (
    <img
      title={user.displayName || user.email}
      className="w-10 h-10 rounded-full object-cover border border-[#F79837]"
      src={user.photoURL}
      alt={user.displayName || "User avatar"}
      referrerPolicy="no-referrer"
    />
  ) : (
    <div
      title={user?.displayName || user?.email}
      className="w-10 h-10 rounded-full bg-[#F79837] text-white font-bold flex items-center justify-center"
    >
      {userInitial}
    </div>
  );

  const navLinks = (
    <>
      <li>
        <NavLink to="/" end className={navLinkClass}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/allToys" className={navLinkClass}>
          All Toys
        </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to="/myToys" className={navLinkClass}>
              My Toys
            </NavLink>
          </li>
          <li>
            <NavLink to="/addToys" className={navLinkClass}>
              Add Toys
            </NavLink>
          </li>
        </>
      )}
      <li>
        <NavLink to="/blogs" className={navLinkClass}>
          Blogs
        </NavLink>
      </li>
    </>
  );

  return (
    <nav className="navbar bg-[#F5F5F5] px-5 lg:px-16 py-4 lg:py-6">
      <div className="navbar-start gap-2">
        <div className="dropdown lg:hidden">
          <button
            type="button"
            tabIndex={0}
            aria-label="Toggle navigation menu"
            className="btn btn-ghost btn-square"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </button>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-50 p-2 shadow bg-base-100 rounded-box w-48"
          >
            {navLinks}
            <li className="mt-2 border-t pt-2">
              {user ? (
                <div className="flex items-center justify-between gap-2 px-1">
                  {avatar}
                  <button
                    type="button"
                    onClick={handleLogOut}
                    className="px-3 py-1.5 text-sm font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-3 py-1.5 text-sm font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded text-center justify-center hover:bg-transparent hover:text-[#F79837] transition-colors"
                >
                  Login
                </Link>
              )}
            </li>
          </ul>
        </div>
        <Link className="flex items-center gap-2" to="/">
          <img className="h-10 w-10" src={logo} alt="Baby's Toy Out logo" />
          <span className="font-extrabold text-base lg:text-xl whitespace-nowrap">
            Baby&apos;s <span className="text-[#F79837]">Toy Out</span>
          </span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal font-semibold px-1 gap-1">
          {navLinks}
        </ul>
      </div>

      <div className="navbar-end hidden lg:flex items-center gap-3">
        {user ? (
          <>
            {avatar}
            <button
              type="button"
              onClick={handleLogOut}
              className="px-4 py-2 text-lg font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="px-4 py-2 text-lg font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] transition-colors"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
