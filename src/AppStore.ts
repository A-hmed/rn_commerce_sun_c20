import {configureStore, createStore} from "@reduxjs/toolkit";
import cartSlice from "@/features/cart/cart_slice/CartSlice.ts";
import {useDispatch, useSelector} from "react-redux";

export const appStore = configureStore({
    reducer: {
        cart: cartSlice,
    }
});

export type RootState = ReturnType<typeof appStore.getState>;


export const useAppSelector = useSelector.withTypes<RootState>()
export const useAppDispatch = useDispatch.withTypes<typeof appStore.dispatch>()