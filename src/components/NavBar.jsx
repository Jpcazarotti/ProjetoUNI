import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.svg";

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#0072BC] text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <a
          href="https://oficial.unimar.br/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={logo} alt="Logo Unimar" width={120} />
        </a>
        <ul className="hidden md:flex space-x-4 font-medium">
          <li className="w-22 size-8 rounded-md text-center content-center hover:bg-gray-900/25 hover:shadow-sm duration-400 ease-in-out">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "font-bold" : ""
              }
            >
              Home
            </NavLink>
          </li>
          <li className="w-22 size-8 rounded-md text-center content-center hover:bg-gray-900/25 hover:shadow-sm duration-400 ease-in-out">
            <NavLink
              to="/eventos"
              className={({ isActive }) =>
                isActive ? "font-bold" : ""
              }
            >
              Eventos
            </NavLink>
          </li>
          <li className="w-22 size-8 rounded-md text-center content-center hover:bg-gray-900/25 hover:shadow-sm duration-400 ease-in-out">
            <NavLink
              to="/guia"
              className={({ isActive }) =>
                isActive ? "font-bold" : ""
              }
            >
              Guia
            </NavLink>
          </li>
        </ul>

        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      <div
        className="md:hidden overflow-hidden transition-all duration-400 ease-in-out"
        style={{
          maxHeight: isOpen ? "500px" : "0",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <ul className="flex px-6 pb-4 font-medium text-lg justify-evenly">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "font-bold" : ""
              }
              onClick={() => setIsOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/eventos"
              className={({ isActive }) =>
                isActive ? "font-bold" : ""
              }
              onClick={() => setIsOpen(false)}
            >
              Eventos
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/guia"
              className={({ isActive }) =>
                isActive ? "font-bold" : ""
              }
              onClick={() => setIsOpen(false)}
            >
              Guia
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
