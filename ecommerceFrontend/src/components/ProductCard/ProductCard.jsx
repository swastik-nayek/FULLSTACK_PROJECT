import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      // Floating effect: added shadow-lg, hover:shadow-2xl, and transition-all
      className="group flex flex-col items-center bg-gray-50 p-5 border border-gray-100 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 ease-in-out md:flex-row md:max-w-xl hover:-translate-y-1"
    >
      <img
        src={`http://localhost:5000/images/${product.image}`}
        alt={product.title}
        className="w-full h-48 object-cover rounded-xl md:w-48 md:h-48"
      />

      <div className="flex flex-col justify-between w-full p-4 leading-normal">
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
          {product.title}
        </h5>

        <p className="mb-4 text-gray-600 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-gray-800">
            ₹{product.price}
          </p>

          <button
            type="button"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300"
          >
            Read More
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 12H5m14 0-4 4m4-4-4-4"
              />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;