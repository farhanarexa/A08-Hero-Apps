import React from 'react';
import logo from '../../assets/logo.png';
import { Link, NavLink } from 'react-router';

const Header = () => {
    return (
        <div>
            <div className="navbar shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a>Home</a></li>
                            <li><a>Apps</a></li>
                            <li><a>Installation</a></li>
                        </ul>
                    </div>
                    <div className="flex items-center">
                        
                        <a className="btn btn-ghost text-xl"><img className='w-8' src={logo} alt="" /> Hero.IO</a>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <nav className='font-bold'>
                        <NavLink to='/'>Home</NavLink>
                        <NavLink className='mx-7' to='/apps'>Apps</NavLink>
                        <NavLink to='/installation'>Installation</NavLink>
                    </nav>
                </div>
                <div className="navbar-end">
                    <a className="btn bg-gradient-to-r from-[#c084fc] to-[#8b5cf6] text-white">Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default Header;