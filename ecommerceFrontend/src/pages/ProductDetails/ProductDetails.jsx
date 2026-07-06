import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <h2 className="text-center mt-10">Loading...</h2>;
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      <img
        src={`http://localhost:5000/images/${product.image}`}
        alt={product.title}
        className="w-full h-52 object-contain bg-gray-100 p-2"
      />

      <div className="p-4">

        <h2 className="text-xl font-bold">
          {product.title}
        </h2>

        <p className="text-gray-500">
          {product.category}
        </p>

        <div className="flex items-center mt-2">
          ⭐
          <span className="ml-2">
            {product.rating}
          </span>
        </div>

        <p className="text-2xl font-bold text-green-700 mt-3">
          ₹{product.price}
        </p>

        <div className="flex items-center justify-between mt-5">

          <div className="flex items-center gap-2">


            <button
              className="bg-gray-200 px-3 py-1 rounded"
              onClick={() => {
                if (quantity > 1) {
                  setQuantity(quantity - 1);
                }
              }}
            >
              -
            </button>

            <span>{quantity}</span>

            <button className="bg-gray-200 px-3 py-1 rounded" onClick={() => setQuantity(quantity + 1)}>
              +
            </button>

          </div>

          <button
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
            onClick={() =>
              dispatch(
                addToCart({
                  ...product,
                  quantity,
                })
              )
            }
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;