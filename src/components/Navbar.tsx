"use client";
import { Search } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Select, SelectTrigger, SelectValue } from "./ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { useSelector } from "react-redux";
import { RootState } from "@/app/redux/store";
import Cart from "./cart";

export default function Navbar() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalCount = cartItems.reduce((sum, item) => sum + item.count, 0);
  return (
    <nav className="w-full py-4 px-7 border border-neutral-200 flex justify-between dark:border-neutral-800  ">
      <div className="flex gap-1 justify-center items-center">
        <img
          src="	https://cdn.zeptonow.com/web-static-assets-prod/artifacts/14.16.0/images/header/primary-logo.svg"
          alt="logo"
          className=""
        />
        <div>
          <Select>
            <SelectTrigger className=" border-none shadow-none dark:bg-transparent dark:hover:bg-transparent dark:text-white ">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
          </Select>
        </div>
      </div>

      <div className="hidden  md:w-[60%] lg:w-[60%] px-4 border border-neutral-200 rounded-md md:flex lg:flex items-center gap-4 dark:border-neutral-600 ">
        <Search width={19} className=" lg:text-neutral-700 dark:text-white" />
        <p className=" lg:text-neutral-700 text-[16px] dark:text-white">
          Search for...
        </p>
      </div>
      <div className="md:flex flex gap-3 ">
        <div className="hidden px-1  lg:flex flex-col justify-center items-center  ">
          <svg
            fill="none"
            height="24"
            viewBox="0 0 26 26"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {" "}
            <title>Login</title>
            <circle
              cx="12.5"
              cy="11.168"
              r="3.5"
              stroke="#000000"
              stroke-linecap="round"
              stroke-width="1.6"
            ></circle>
            <circle
              cx="12.5"
              cy="13.5"
              r="10.5"
              stroke="#000000"
              stroke-width="1.6"
            ></circle>
            <path
              d="M19.5 21.3236C19.0871 20.0832 18.1773 18.9872 16.9117 18.2054C15.646 17.4237 14.0953 17 12.5 17C10.9047 17 9.35398 17.4237 8.08835 18.2054C6.82271 18.9872 5.91289 20.0832 5.5 21.3236"
              stroke="#000000"
              stroke-linecap="round"
              stroke-width="1.6"
            ></path>
          </svg>
          <span className="text-[0.8rem]">Login</span>
        </div>
        <div className=" px-1 py-2 flex flex-col justify-center items-center relative">
          <Sheet>
            <SheetTrigger asChild>
              <button type="button" className="relative">
                <svg
                  color="#000000"
                  fill="none"
                  height="24"
                  viewBox="0 0 24 24"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {" "}
                  <title>Cart</title>
                  <path
                    d="M10.5586 22C11.387 22 12.0586 21.317 12.0586 20.4746C12.0586 19.6321 11.387 18.9492 10.5586 18.9492C9.73017 18.9492 9.05859 19.6321 9.05859 20.4746C9.05859 21.317 9.73017 22 10.5586 22Z"
                    fill="#000000"
                  ></path>
                  <path
                    d="M17.6177 22C18.4461 22 19.1177 21.317 19.1177 20.4746C19.1177 19.6321 18.4461 18.9492 17.6177 18.9492C16.7892 18.9492 16.1177 19.6321 16.1177 20.4746C16.1177 21.317 16.7892 22 17.6177 22Z"
                    fill="#000000"
                  ></path>
                  <path
                    d="M2 2.06277C3.76471 2.0629 4.94118 1.4978 6.11765 3.75768M6.11765 3.75768H19.2461C20.6051 3.75768 21.5684 5.0841 21.1479 6.37649L19.5082 11.416C19.2402 12.2397 18.4725 12.7972 17.6064 12.7972H9.05882M6.11765 3.75768L9.05882 12.7972M20.8235 16.752H9.27151C8.17943 16.752 7.29412 15.8667 7.29412 14.7746V14.5619C7.29412 13.5873 8.0842 12.7972 9.05882 12.7972V12.7972"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-width="1.8"
                  ></path>
                </svg>{" "}
                {totalCount > 0 && (
                  <span className="absolute top-[-60%] right-[-50%] bg-red-400 text-white   px-1.5  flex justify-center items-center rounded-full text-[0.8rem]">
                    {totalCount}
                  </span>
                )}
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-96">
              <SheetHeader>
                <SheetTitle>Your Cart</SheetTitle>
                <SheetDescription>
                  Items you have added to your cart
                </SheetDescription>
              </SheetHeader>

              <Cart />
            </SheetContent>
          </Sheet>

          <span className="hidden lg:text-[0.8rem]">Cart </span>
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
