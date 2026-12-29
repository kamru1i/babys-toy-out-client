import { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaHeart,
  FaMoon,
  FaShoppingCart,
  FaSun,
  FaBoxOpen,
} from "react-icons/fa";
import logo from "../../../assets/toy-logo.svg";
import { AuthContext } from "../../../Providers/AuthContext";
import { ShopContext } from "../../../Providers/ShopContext";

const NavBar = () => {
  const { user, logOutUser } = useContext(AuthContext);
  const { cartCount, wishlistCount } = useContext(ShopContext);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("bto-theme") === "mytheme-dark"
        ? "mytheme-dark"
        : "mytheme";
    } catch {
      return "mytheme";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("bto-theme", theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "mytheme-dark" ? "mytheme" : "mytheme-dark"));
  };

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
      className="w-9 h-9 rounded-full object-cover border-2 border-[#F79837]"
      src={user.photoURL}
      alt={user.displayName || "User avatar"}
      referrerPolicy="no-referrer"
    />
  ) : (
    <div
      title={user?.displayName || user?.email}
      className="w-9 h-9 rounded-full bg-[#F79837] text-white font-bold flex items-center justify-center"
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
          <li>
            <NavLink to="/orders" className={navLinkClass}>
              <FaBoxOpen className="inline mr-1" aria-hidden="true" />
              Orders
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
    <nav className="navbar min-h-[74px] bg-base-200/95 backdrop-blur border-b border-base-300 sticky top-0 z-40 px-4 lg:px-14 py-3">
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
            className="menu menu-sm dropdown-content mt-3 z-50 p-2 shadow-lg bg-base-100 border border-base-300 rounded-box w-52"
          >
            {navLinks}
            <li className="mt-2 border-t border-base-300 pt-2">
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

      <div className="navbar-end flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "mytheme-dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "mytheme-dark" ? "light" : "dark"} mode`}
          className="btn btn-ghost btn-circle btn-sm sm:btn-md"
        >
          {theme === "mytheme-dark" ? (
            <FaSun className="h-5 w-5 text-warning" aria-hidden="true" />
          ) : (
            <FaMoon className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <Link
          to="/wishlist"
          aria-label={`Wishlist (${wishlistCount})`}
          className="btn btn-ghost btn-circle btn-sm sm:btn-md relative"
        >
          <FaHeart className="h-5 w-5 text-rose-500" aria-hidden="true" />
          {wishlistCount > 0 && (
            <span className="badge badge-xs badge-accent font-bold absolute top-1 right-1">
              {wishlistCount}
            </span>
          )}
        </Link>

        <Link
          to="/cart"
          aria-label={`Cart (${cartCount})`}
          className="btn btn-ghost btn-circle btn-sm sm:btn-md relative"
        >
          <FaShoppingCart className="h-5 w-5" aria-hidden="true" />
          {cartCount > 0 && (
            <span className="badge badge-xs bg-[#F79837] text-white border-0 font-bold absolute top-1 right-1">
              {cartCount}
            </span>
          )}
        </Link>

        <div className="hidden lg:flex items-center gap-3 ml-2">
          {user ? (
            <>
              {avatar}
              <button
                type="button"
                onClick={handleLogOut}
                className="px-4 py-1.5 text-base font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] transition-colors cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1.5 text-base font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
