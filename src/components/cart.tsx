"use client";

import {
  CartItems,
  clearCart,
  DecreaseCount,
  IncreaseCount,
  removeItemfromCart,
} from "@/app/redux/cartSlice";
import { useAppDispatch, useAppSelector } from "@/app/redux/store";

export default function Cart() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();
  const totalCount = cartItems.reduce((sum, item) => sum + item.count, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.count * item.price,
    0,
  );

  return (
    <div className="p-4 border border-gray-200 rounded-md max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {cartItems.map((item: CartItems) => (
            <li key={item.id} className="flex items-center gap-4 border-b pb-2">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 object-contain"
              />
              <div className="flex-1">
                <h3 className="font-semibold line-clamp-1">{item.title}</h3>
                <p className="flex gap-1">
                  <button
                    type="button"
                    className="px-2  border border-neutral-400 rounded-md"
                    onClick={() => dispatch(DecreaseCount(item.id))}
                  >
                    -
                  </button>
                  <p className="font-semibold text-red-400"> {item.count}</p>
                  <button
                    className="px-2  border border-neutral-400 rounded-md"
                    type="button"
                    onClick={() => dispatch(IncreaseCount(item.id))}
                  >
                    +
                  </button>
                  = ${item.price * item.count}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dispatch(removeItemfromCart(item))}
                className="text-red-500 font-semibold"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {cartItems.length > 0 && (
        <div className="mt-4 flex flex-col gap-2">
          <p className="font-semibold">Total Items: {totalCount}</p>
          <p className="font-semibold">Total Price: ${totalPrice.toFixed(2)}</p>
          <button
            type="button"
            onClick={() => dispatch(clearCart())}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
}
