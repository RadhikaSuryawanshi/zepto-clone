import Cart from "@/components/cart";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItems {
  id: number;
  title: string;
  price: number;
  image: string;
  count: number;
}

interface CartState {
  items: CartItems[];
}

const initialState: CartState = {
  items: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItemtoCart: (state, action: PayloadAction<CartItems>) => {
      const existing = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existing) {
        existing.count += 1;
      } else {
        state.items.push(action.payload);
      }
    },
    IncreaseCount: (state, action: PayloadAction<number>) => {
      const existing = state.items.find((item) => item.id === action.payload);
      if (existing) {
        existing.count += 1;
      }
    },
    DecreaseCount: (state, action: PayloadAction<number>) => {
      const existing = state.items.find((item) => item.id === action.payload);
      if (existing) {
        existing.count -= 1;
        if (existing.count <= 0) {
          state.items = state.items.filter(
            (item) => item.id !== action.payload,
          );
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
    removeItemfromCart: (state, action: PayloadAction<CartItems>) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
    },
  },
});
export const {
  addItemtoCart,
  IncreaseCount,
  DecreaseCount,
  clearCart,
  removeItemfromCart,
} = cartSlice.actions;
export default cartSlice.reducer;
