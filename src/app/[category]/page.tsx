"use client";

import { Skeleton } from "@/components/ui/skeleton";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  addItemtoCart,
  CartItems,
  DecreaseCount,
  IncreaseCount,
} from "../redux/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { ProductData } from "@/Types/ProductData";

export default function products() {
  const params = useParams();
  const category = params.category;
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (!category) return;
    async function fetchProducts() {
      try {
        const res = await fetch(
          `https://fakestoreapi.com/products/category/${category}`,
        );
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, [category]);

  const handleAddtoCart = (product: any) => {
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
    <div className="w-full px-4 md:px-30 lg:px-40 mt-4 ">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 4 }).map((product: any) => (
              <Skeleton key={product} className="h-50 w-80 lg:w-90" />
            ))
          : products?.map((product: ProductData) => {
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
