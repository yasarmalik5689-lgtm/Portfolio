import { useState } from "react";
import { Link } from "react-router-dom";
import { RiMenu2Line, RiCloseLine } from "@remixicon/react";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/Projects" },
  { label: "Contact", to: "/Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative flex justify-between items-center px-4 py-2.5 bg-[#0a0a0a]/70 backdrop-blur-md border-b border-[#FDEFE6]/15">
      <div className="leading-tight">
        <Link to="/" onClick={() => setMenuOpen(false)} className="block">
          <h1 className="text-base sm:text-lg font-bold font-sans text-[#FDEFE6] tracking-wide">
            YASAR <span className="text-neutral-400">MALIK</span>
          </h1>
          <p className="text-[11px] text-neutral-400 hover:text-white transition-colors">
            Full Stack Developer
          </p>
        </Link>
      </div>

      <ul
        className={`${
          menuOpen ? "flex" : "hidden"
        } flex-col md:flex md:flex-row items-start md:items-center gap-2 md:gap-5 absolute md:static top-full left-0 w-full md:w-auto [#0a0a0a]/95 md:bg-transparent backdrop-blur-md md:backdrop-blur-none px-4 py-3 md:p-0 border-b md:border-0 border-[#FDEFE6]/15 text-sm`}
      >
        {navItems.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="text-neutral-400 hover:text-white transition-colors duration-200"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden cursor-pointer text-[#9FD3F5] p-1"
        aria-label="Toggle menu"
      >
        {menuOpen ? <RiCloseLine size={20} /> : <RiMenu2Line size={20} />}
      </button>
    </nav>
  );
}

export default Navbar;
