import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { logout } from '../../features/auth/authSlice';


export default function Header() {
    const cartItems = useSelector((state) => state.cart.items);

    const { user, isLoggedIn } = useSelector(
        (state) => state.auth
    );
    // console.log(cartItems)
    const dispatch = useDispatch();
    return (
        <header className="shadow sticky z-50 top-0">
            <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
                    <Link to="/" className="flex items-center">
                        <span className="mr-3 h-12 flex items-center text-4xl font-bold">
                            <span className="text-white-200">Your </span>
                            <span className="text-orange-500"> Store</span>
                        </span>
                    </Link>
                    <div className="flex items-center lg:order-2">

                        {isLoggedIn ? (

                            <div className="flex items-center gap-4">

                                <span className="font-semibold">
                                    Welcome {user.name}
                                </span>

                                <button
                                    onClick={() => dispatch(logout())}
                                    className="bg-red-600 text-white px-4 py-2 rounded"
                                >
                                    Logout
                                </button>

                            </div>

                        ) : (

                            <div className="flex items-center gap-4">

                                <NavLink
                                    to="/login"
                                    className="text-gray-800 hover:text-orange-700"
                                >
                                    Login
                                </NavLink>

                                <NavLink
                                    to="/register"
                                    className="bg-orange-700 text-white px-4 py-2 rounded"
                                >
                                    Register
                                </NavLink>

                            </div>

                        )}

                    </div>
                    <div
                        className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
                        id="mobile-menu-2"
                    >
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-orange-700" : "text-gray-700"} border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/shop"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-orange-700" : "text-gray-700"} border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    Shop
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/cart"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-orange-700" : "text-gray-700"} border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    Cart ({cartItems.length})
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/login"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 ${isActive ? "text-orange-700" : "text-gray-700"} border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                                    }
                                >
                                    Login
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}



// export default Header
