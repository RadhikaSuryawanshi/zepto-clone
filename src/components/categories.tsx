"use client";
import useCategories from "@/hooks/categories.hook";
import Link from "next/link";

export default function Categories() {
  const { data } = useCategories();
  return (
    <div className="w-full px-6 py-3 border-b border-neutral-200 dark:border-neutral-600 ">
      <div className="flex gap-4 ">
        {data?.map((category: any) => (
          <Link
            key={category.id}
            href={`/${encodeURIComponent(category)}`}
            className=" text-[0.9rem] md:text-[1rem] lg:text-[1.1rem] "
          >
            {category}
          </Link>
        ))}
      </div>
      <div></div>
    </div>
  );
}
