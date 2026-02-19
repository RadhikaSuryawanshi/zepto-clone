"use client";
import { useQuery } from "@tanstack/react-query";
import getProducts from "./product.function";

export default function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
}
