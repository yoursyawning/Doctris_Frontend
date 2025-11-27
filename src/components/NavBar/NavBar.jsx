import logoLight from "../../assets/logoDoctris.png";
import logoDark from "../../assets/logo-dark.png";
import { useEffect, useState } from "react";
import { Settings, Search, LogOut } from "lucide-react";
import navprofile from "../../assets/NavProfile.jpg";
import { NavLink, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../Auth/Redux/slice/LoginSlice";

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const { pathname } = useLocation();

  // routes where scroll effect is disabled (navbar should stay white)
  const noScrollBgRoutes = ["/doctorDetail", "/appointment", "/appointment-confirmation/:id"];

  useEffect(() => {
    if (noScrollBgRoutes.includes(pathname)) {
      setIsScrolled(false);
      return;
    }

    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/sign-in";
  };

  // desktop nav links
  const navLinkClass = ({ isActive }) => {
    const isWhiteNavbar = isScrolled || noScrollBgRoutes.includes(pathname);
    return `
      cursor-pointer transition
      ${
        isWhiteNavbar
          ? isActive
            ? "text-blue-600 font-semibold"
            : "text-[#212529] hover:text-black"
          : isActive
            ? "text-white font-semibold"
            : "text-[#FFFFFF80] hover:text-white"
      }
    `;
  };

  // mobile nav links
  const mobileNavClass = ({ isActive }) =>
    `cursor-pointer transition text-black ${isActive ? "font-semibold text-blue-600" : ""}`;

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full py-5 z-50 transition-all duration-300 tracking-wider
        ${
          noScrollBgRoutes.includes(pathname)
            ? "bg-white shadow-md border-b border-[#e5e7eb]"
            : isScrolled
              ? "bg-white shadow-md border-b border-[#e5e7eb]"
              : "bg-transparent"
        }
      `}
    >
      <div className="flex items-center justify-between md:justify-evenly max-w-7xl mx-auto px-6">

        {/* LOGO */}
        <NavLink to="/">
          <img
            src={logoDark}
            alt="logo"
            className="w-28 cursor-pointer transition-all duration-300 md:hidden"
          />

          <img
            src={
              noScrollBgRoutes.includes(pathname)
                ? logoDark
                : isScrolled
                  ? logoDark
                  : logoLight
            }
            alt="logo"
            className="w-28 cursor-pointer transition-all duration-300 hidden md:block"
          />
        </NavLink>

        {/* DESKTOP NAV LINKS */}
        <ul className="hidden md:flex items-center gap-10 text-sm font-medium">
          <NavLink to="/" className={navLinkClass}>HOME</NavLink>
          <NavLink to="/doctorDetail" className={navLinkClass}>DOCTORS</NavLink>
          <NavLink to="/patients" className={navLinkClass}>PATIENTS</NavLink>
          <NavLink to="/departmentComp" className={navLinkClass}>DEPARTMENT</NavLink>
          <NavLink to="/contact-us" className={navLinkClass}>CONTACT US</NavLink>
          <NavLink to="/admin" className={navLinkClass}>ADMIN</NavLink>
        </ul>

        {/* RIGHT SIDE BUTTONS */}
        <div className="flex items-center gap-4">
          <button className="w-9 h-9 bg-[#396cf0] rounded-full flex items-center justify-center hover:bg-blue-600 transition">
            <Settings className="text-white w-4 h-4" />
          </button>

          <button className="w-9 h-9 bg-[#396cf0] rounded-full flex items-center justify-center hover:bg-blue-600 transition">
            <Search className="text-white w-4 h-4" />
          </button>

          {/* PROFILE DROPDOWN */}
          <div className="relative">
            <img
              src={navprofile}
              alt="profile"
              className="w-10 h-10 rounded-full border-2 border-transparent hover:border-blue-400 cursor-pointer transition"
              onClick={() => setShowMenu(!showMenu)}
            />
            {showMenu && (
              <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-lg w-40 p-3 text-sm z-50">
                <p className="font-semibold text-gray-700 mb-2">{user?.name || "User"}</p>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full text-left text-red-500 hover:text-red-700 transition mt-2"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>

          {/* MOBILE HAMBURGER MENU */}
          <button
            className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center group"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className={`block w-8 h-[2px] bg-black rounded transition-all duration-500 ${
              mobileOpen ? "translate-y-[10px] rotate-[135deg]" : "group-hover:translate-y-[10px] group-hover:rotate-[135deg]"
            }`}></span>
            <span className={`block w-8 h-[3px] bg-black rounded transition-all duration-500 my-[6px] ${
              mobileOpen ? "scale-0" : "group-hover:scale-0"
            }`}></span>
            <span className={`block w-8 h-[3px] bg-black rounded transition-all duration-500 ${
              mobileOpen ? "-translate-y-[10px] rotate-[-135deg]" : "group-hover:-translate-y-[10px] group-hover:rotate-[-135deg]"
            }`}></span>
          </button>
        </div>
      </div>

      {/* MOBILE NAV DROPDOWN */}
      {mobileOpen && (
        <div className="md:hidden mt-4 px-6 pb-4 bg-white text-black border-t">
          <ul className="flex flex-col gap-5 text-sm">
            <NavLink onClick={() => setMobileOpen(false)} to="/" className={mobileNavClass}>HOME</NavLink>
            <NavLink onClick={() => setMobileOpen(false)} to="/doctorDetail" className={mobileNavClass}>DOCTORS</NavLink>
            <NavLink onClick={() => setMobileOpen(false)} to="/patients" className={mobileNavClass}>PATIENTS</NavLink>
            <NavLink onClick={() => setMobileOpen(false)} to="/departmentComp" className={mobileNavClass}>DEPARTMENT</NavLink>
            <NavLink onClick={() => setMobileOpen(false)} to="/contact-us" className={mobileNavClass}>CONTACT US</NavLink>
            <NavLink onClick={() => setMobileOpen(false)} to="/admin" className={mobileNavClass}>ADMIN</NavLink>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
