
import { useState } from "react";

import {
  BriefcaseBusiness,
  Menu,
  X,
  Bookmark,
} from "lucide-react";

import { Link, NavLink } from "react-router-dom";

import useSavedJobs from "../hooks/useSavedJobs";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Find Jobs", path: "/jobs" },
  { name: "Companies", path: "/companies" },
  { name: "About", path: "/about" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const { savedCount } = useSavedJobs();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">

      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >

        <div className="flex items-center justify-between h-18 gap-4">

          {/* ================= LOGO ================= */}

          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 shrink-0"
          >

            <div className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-xl">

              <BriefcaseBusiness size={24} />

            </div>

            <span className="text-xl sm:text-2xl font-bold text-slate-900">

              Job<span className="text-blue-600">Portal</span>

            </span>

          </Link>

          {/* ============ DESKTOP NAVIGATION ============ */}

          <div className="hidden lg:flex items-center gap-2">

            {navLinks.map((link) => (

              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                  }`
                }
              >

                {link.name}

              </NavLink>

            ))}

          </div>

          {/* ============ DESKTOP ACTIONS ============ */}

          <div className="hidden lg:flex items-center gap-3">

            {/* Saved Jobs Button */}

            <NavLink
              to="/saved-jobs"
              title="Saved Jobs"
              aria-label={`Saved jobs: ${savedCount}`}
              className={({ isActive }) =>
                `relative w-11 h-11 flex items-center justify-center rounded-lg transition-colors duration-200 ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >

              <Bookmark size={23} />

              {/* Saved Jobs Counter */}

              {savedCount > 0 && (

                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 flex items-center justify-center bg-blue-600 text-white text-xs font-semibold rounded-full border border-white">

                  {savedCount > 99 ? "99+" : savedCount}

                </span>

              )}

            </NavLink>

            {/* Login Button */}

            <Link
              to="/login"
              className="px-5 py-2.5 text-sm font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200"
            >

              Login

            </Link>

            {/* Register Button */}

            <Link
              to="/register"
              className="px-5 py-2.5 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >

              Register

            </Link>

          </div>

          {/* ============ MOBILE ACTIONS ============ */}

          <div className="flex lg:hidden items-center gap-2 sm:gap-3">

            {/* Mobile Saved Jobs Icon */}

            <NavLink
              to="/saved-jobs"
              onClick={() => setIsOpen(false)}
              aria-label={`Saved jobs: ${savedCount}`}
              title="Saved Jobs"
              className={({ isActive }) =>
                `relative w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >

              <Bookmark size={22} />

              {savedCount > 0 && (

                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 flex items-center justify-center bg-blue-600 text-white text-xs font-semibold rounded-full border border-white">

                  {savedCount > 99 ? "99+" : savedCount}

                </span>

              )}

            </NavLink>

            {/* Mobile Menu Toggle */}

            <button
              type="button"
              onClick={() => setIsOpen((previous) => !previous)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="w-10 h-10 flex items-center justify-center text-slate-700 bg-slate-100 rounded-lg hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors"
            >

              {isOpen ? (
                <X size={25} />
              ) : (
                <Menu size={25} />
              )}

            </button>

          </div>

        </div>

        {/* ============ MOBILE NAVIGATION ============ */}

        {isOpen && (

          <div
            id="mobile-navigation"
            className="lg:hidden border-t border-slate-200 py-4"
          >

            <div className="flex flex-col gap-2">

              {/* Mobile Navigation Links */}

              {navLinks.map((link) => (

                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg font-medium transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    }`
                  }
                >

                  {link.name}

                </NavLink>

              ))}

              {/* Mobile Saved Jobs Link */}

              <NavLink
                to="/saved-jobs"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 rounded-lg font-medium transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
              >

                <span className="flex items-center gap-3">

                  <Bookmark size={20} />

                  Saved Jobs

                </span>

                {savedCount > 0 && (

                  <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">

                    {savedCount > 99 ? "99+" : savedCount}

                  </span>

                )}

              </NavLink>

              {/* Mobile Authentication Buttons */}

              <div className="grid grid-cols-2 gap-3 pt-4 mt-2 border-t border-slate-200">

                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center px-5 py-3 text-blue-600 font-semibold border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                >

                  Login

                </Link>

                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center px-5 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >

                  Register

                </Link>

              </div>

            </div>

          </div>

        )}

      </nav>

    </header>
  );
}

export default Navbar;
