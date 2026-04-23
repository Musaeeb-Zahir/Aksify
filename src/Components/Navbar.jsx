import { useDispatch, useSelector } from "react-redux";
import { IoIosLogOut } from "react-icons/io";
import { removeLoginUser } from "../redux/slices/loginFormSlice";
import { setSearchImg } from "../redux/slices/searchSlice";
import { IoSearchOutline } from "react-icons/io5";
import { RiImageAiLine } from "react-icons/ri";
import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
const accessKey = import.meta.env.VITE_UNSPLASH_API_KEY;

function Navbar() {
  const loginState = useSelector((state) => state.loginFormState);
  const categoryState = useSelector((state) => state.category);
  const { pathname } = useLocation();
  const userIsLogin = loginState.length > 0;
  const loggedInUserName =
    userIsLogin && loginState[0]?.email
      ? loginState[0].email.split("@")[0]
      : "";

  const [query, setQuery] = useState("nature");
  const [search, setSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleLogOut() {
    navigate("/login");
    dispatch(removeLoginUser(null));
  }

  const handleSearch = () => {
    if (pathname === "/about") {
      navigate("/");
    }
    if (search.trim()) {
      setQuery(search.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const fetchSearchedPhotos = useCallback(
    async (signal) => {
      if (pathname == "/login" || pathname == "/registeration") return;
      try {
        const response = await fetch(
          `https://api.unsplash.com/search/photos?query=${query}&per_page=12&auto=format&fit=crop&w=500&q=70&client_id=${accessKey}`,
          { signal },
        );
        if (!response.ok) throw new Error("failed to fetch data");
        const data = await response.json();
        dispatch(setSearchImg(data));
      } catch (error) {
        if (error.name === "AbortError") return;
        console.error("Error fetching photos:", error);
      }
    },
    [query, dispatch, pathname],
  );
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    fetchSearchedPhotos(signal);
    return () => {
      console.log("abi abort has");
      controller.abort();
    };
  }, [fetchSearchedPhotos]);

  useEffect(() => {
    if (categoryState.query.length > 0) {
      setQuery(categoryState.query);
    }
  }, [categoryState.query]);

  if (!userIsLogin) return null;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-dark-800/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/5"
          : "bg-dark-800/80 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-purple-500 rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-shadow">
              <RiImageAiLine className="text-white text-lg" />
            </div>
            <span className="font-display text-xl font-bold text-gradient hidden sm:block">
              Aksify
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive
                  ? "bg-white/5 px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
                  : "px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
              }
            >
              Explore
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "bg-white/5 px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
                  : "px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
              }
            >
              About
            </NavLink>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-md hidden sm:flex items-center gap-0">
            <input
              type="search"
              className="flex-1 bg-dark-700 border border-white/8 text-slate-200 text-sm rounded-l-xl px-4 py-2.5 placeholder-slate-500 focus:outline-none focus:border-brand-500/60 focus:bg-dark-600 transition-all"
              placeholder="Search stunning photos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              onClick={handleSearch}
              className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2.5 rounded-r-xl transition-colors border border-brand-600 hover:border-brand-500 flex items-center gap-1.5"
            >
              <IoSearchOutline className="text-lg" />
            </button>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden lg:block text-sm text-slate-400 font-medium">
              @{loggedInUserName}
            </span>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 p-1 rounded-xl hover:bg-white/5 transition-colors"
              >
                <img
                  src="https://images.unsplash.com/placeholder-avatars/extra-large.jpg?w=36&h=36&dpr=1&crop=faces&bg=%23fff&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
                  alt="Profile"
                  className="w-8 h-8 rounded-full ring-2 ring-brand-500/30"
                />
              </button>

              {dropdownOpen && (
                <div
                  className="absolute right-0 top-12 w-44 glass-light rounded-xl overflow-hidden shadow-xl border border-white/10 animate-slide-down"
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link
                    to="/profile"
                    className="flex items-center gap-2.5 px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <span>👤</span> Profile
                  </Link>
                  <div className="h-px bg-white/8 mx-3" />
                  <button
                    onClick={handleLogOut}
                    className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                  >
                    <IoIosLogOut className="text-base" /> Log Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <HiX className="text-xl" />
              ) : (
                <HiMenuAlt3 className="text-xl" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="sm:hidden pb-3 flex gap-2">
          <input
            type="search"
            className="flex-1 bg-dark-700 border border-white/8 text-slate-200 text-sm rounded-xl px-4 py-2.5 placeholder-slate-500 focus:outline-none focus:border-brand-500/60 transition-all"
            placeholder="Search photos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={handleSearch}
            className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2.5 rounded-xl transition-colors"
          >
            <IoSearchOutline className="text-lg" />
          </button>
        </div>

        {/* Mobile Nav Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 py-3 animate-slide-down">
            <Link
              to="/home"
              className="block px-4 py-2.5 text-sm text-slate-400 hover:text-white hover:bg-white/5 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Explore
            </Link>
            <Link
              to="/about"
              className="block px-4 py-2.5 text-sm text-slate-400 hover:text-white hover:bg-white/5 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
