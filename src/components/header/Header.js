import React, { useState, useEffect } from 'react'
import { FaRegSun, FaRegMoon } from 'react-icons/fa'
import Myphoto from '../photos/Myphoto.jpeg'

const themes = ["light","dark","cupcake", "bumblebee", "emerald", "corporate", "valentine", "aqua", "forest", "pastel", "dracula", "coffee","business","sunset"];

function Header() {
  const [theme, setTheme] = useState("monthemeperso");

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </div>
          <ul tabIndex={-1} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow">
            {themes.map((t) => (
              <li key={t}>
                <a onClick={() => setTheme(t)}>{t}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="navbar-end flex gap-6">
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <FaRegMoon /> : <FaRegSun />}
        </button>
        <img src={Myphoto} alt="myphoto" className="w-16 h-16 rounded-full object-cover border-2 border-gray-300" />
      </div>
    </div>
  )
}

export default Header