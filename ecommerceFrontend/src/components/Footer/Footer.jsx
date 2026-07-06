import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <div>


            <footer className="bg-neutral-primary-soft rounded-base shadow-xs border border-default m-4">
                <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
                    <div className="sm:flex sm:items-center sm:justify-between">
                         <span className="mr-3 h-12 flex items-center text-4xl font-bold">
                            <span className="text-white-400">Your </span>
                            <span className="text-orange-500"> Store</span>
                        </span>
                        <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0">
                            <li>
                                <Link to="/" className="hover:underline me-4 md:me-6">Home</Link>
                            </li>
                            <li>
                                <a href="/shop" className="hover:underline me-4 md:me-6">Shop</a>
                            </li>
                            <li>
                                <a href="/cart" className="hover:underline me-4 md:me-6">Cart</a>
                            </li>
                            {/* <li>
                                <a href="#" class="hover:underline">Contact</a>
                            </li> */}
                        </ul>
                    </div>
                    <hr className="my-6 border-default sm:mx-auto lg:my-8" />
                    <span className="block text-sm text-body sm:text-center">© 2023 YourStore™. All Rights Reserved.</span>
                </div>
            </footer>


        </div>
    )
}

export default Footer
