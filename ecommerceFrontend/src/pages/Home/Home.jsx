import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="mx-auto w-full max-w-7xl">
            <aside className="relative overflow-hidden text-black rounded-lg sm:mx-16 mx-2 sm:py-16">
                <div className="relative z-10 max-w-screen-xl px-4 pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8">
                    <div className="max-w-xl mt-8 sm:mt-1 space-y-6 text-center sm:text-right sm:ml-auto">

                        {/* Headline */}
                        <h2 className="text-4xl font-bold sm:text-5xl text-gray-900">
                            Explore <span className="text-orange-500">YourStore</span>
                        </h2>

                        {/* Subheadline - Properly separated from the h2 */}
                        <p className="hidden sm:block text-lg font-medium text-gray-600">
                            Fruits &bull; Vegetables &bull; Dairy &bull; Bakery &bull; Beverages &bull; Snacks &bull; Rice &bull; Oils
                        </p>

                        {/* CTA Button */}
                        <div className="flex justify-center sm:justify-end">
                            <Link
                                className="inline-flex items-center px-6 py-3 font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700 transition-colors"
                                to="/shop"
                            >
                                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M7 4H3v2h2l2.6 7.59-1.35 2.45A1 1 0 0 0 7.13 18H19v-2H8.42a.25.25 0 0 1-.22-.37L9.1 14h7.45a1 1 0 0 0 .92-.62L21 6H7.42L6.88 4.84A1 1 0 0 0 6 4zm0 16a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm10 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2z" />
                                </svg>
                                Shop Now
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="absolute inset-0 w-full sm:my-20 sm:pt-1 pt-12 h-full ">
                    <img className="w-96" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5MPxLMRZrdczodc23v9IiY2kSDuemIzIz6uK3kZfBUoXVLYqZHN-iulo&s=10" alt="image1" />
                </div>
            </aside>
        </div>
    )
}

export default Home
