"use client";
import useProducts from "@/hooks/product.hook";
import { Skeleton } from "./ui/skeleton";
import {
  addItemtoCart,
  CartItems,
  DecreaseCount,
  IncreaseCount,
} from "@/app/redux/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/redux/store";

import { ProductData } from "@/Types/ProductData";

export default function AllProducts() {
  const { data, isLoading } = useProducts();
  const dispatch = useDispatch<AppDispatch>();
  const handleAddtoCart = (product: ProductData) => {
    const item: CartItems = {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      count: 1,
    };
    dispatch(addItemtoCart(item));
  };
  const cartItems = useSelector((state: RootState) => state.cart.items);

  return (
    <div className="w-full px-6 mt-4  ">
      <div className=" grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {isLoading
          ? Array.from({ length: 6 }).map((product: any) => (
              <Skeleton key={product} className="h-50 w-80 lg:w-90" />
            ))
          : data?.map((product: ProductData) => {
              const CartItem = cartItems.find((item) => item.id === product.id);
              return (
                <div
                  key={product.id}
                  className="border border-neutral-200 rounded-md py-2 flex flex-col gap-2 items-center justify-center"
                >
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-40 h-40 object-contain mx-auto rounded-lg p-2 border border-neutral-200 dark:border-neutral-600 "
                    />
                    {!CartItem ? (
                      <button
                        type="button"
                        onClick={() => handleAddtoCart(product)}
                        className="absolute bottom-2 text-pink-600 font-semibold right-3 px-2 py-1 bg-white shadow-md shadow-pink-700 rounded-sm"
                      >
                        ADD
                      </button>
                    ) : (
                      <div className="absolute bottom-2 text-pink-600 font-semibold right-3 px-2 py-1 bg-white shadow-md shadow-pink-700 rounded-sm flex gap-3">
                        <button
                          type="button"
                          onClick={() => dispatch(DecreaseCount(product.id))}
                        >
                          -
                        </button>
                        <span>{CartItem.count}</span>
                        <button
                          type="button"
                          onClick={() => dispatch(IncreaseCount(product.id))}
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="w-full px-4  flex flex-col gap-1">
                    <div className="w-[44%] bg-green-600 text-white font-semibold px-1 py-1  rounded-sm shadow-md shadow-black flex items-center justify-center">
                      ${product.price}
                    </div>
                    <hr />
                    <p className="text-[0.8rem] font-semibold line-clamp-1">
                      {product.title}
                    </p>
                  </div>
                </div>
              );
            })}
      </div>
    </div>
  );
}
