import React from 'react';
import logo from '../../assets/logo.png';
import { Link, NavLink } from 'react-router';

const Header = () => {
    return (
        <div>
            <div className="navbar shadow-sm px-4 sm:px-6 md:px-10 lg:px-20">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} className="btn btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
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
                        </div>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content rounded-box z-10 mt-3 w-52 p-2 shadow"
                        >
                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `font-bold ${isActive ? 'text-primary' : ''}`
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/apps"
                                    className={({ isActive }) =>
                                        `font-bold ${isActive ? 'text-primary' : ''}`
                                    }
                                >
                                    Apps
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/installation"
                                    className={({ isActive }) =>
                                        `font-bold ${isActive ? 'text-primary' : ''}`
                                    }
                                >
                                    Installation
                                </NavLink>
                            </li>
                        </ul>
                    </div>

                    <div className="flex items-center">
                        <Link to="/" className="flex items-center text-lg sm:text-xl cursor-pointer font-bold">
                            <img className="w-7 sm:w-8" src={logo} alt="Hero.IO Logo" />
                            <span className="ml-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Hero.IO</span>
                        </Link>
                    </div>

                </div>


                <div className="navbar-center hidden lg:flex">
                    <nav className='font-bold'>
                        <NavLink to='/'>Home</NavLink>
                        <NavLink className='mx-5 sm:mx-7' to='/apps'>Apps</NavLink>
                        <NavLink to='/installation'>Installation</NavLink>
                    </nav>
                </div>


                <div className="navbar-end">
                    <a
                        href="https://github.com/farhanarexa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden lg:flex items-center justify-center px-3 py-1 border border-gray-300 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:bg-gradient-to-r hover:from-indigo-700 hover:to-purple-700 transition-colors text-white text-sm sm:text-base"
                    >
                        <img className="w-8 sm:w-9" src="https://img.icons8.com/?size=100&id=4Z2nCrz5iPY2&format=png&color=FFFFFF" alt="Contribute" />
                        <span className="ml-2">Contribute</span>
                    </a>

                    <a
                        href="https://github.com/farhanarexa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost lg:hidden"
                    >
                        <img
                            className="w-6"
                            src="https://img.icons8.com/?size=100&id=4Z2nCrz5iPY2&format=png&color=000000"
                            alt="GitHub"
                        />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Header;