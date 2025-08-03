import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { authApi } from "./api/authApi";
import { userApi } from "./api/userApi";
import { categoryApi } from "./api/categoryApi";
import { productApi } from "./api/productApi";
import { orderApi } from "./api/orderApi"; // <-- import orderApi
import { profileApi } from "./api/profileApi"; // <-- import profileApi
import { paymentApi } from "./api/paymentApi"; // <-- import paymentApi
import cartReducer from "./cartSlice";
import userReducer from "./userSlice";

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer, // <-- add orderApi reducer
    [profileApi.reducerPath]: profileApi.reducer, // <-- add profileApi reducer
    [paymentApi.reducerPath]: paymentApi.reducer, // <-- add paymentApi reducer
    cart: cartReducer, // <-- add cart reducer
    user: userReducer, // <-- add user reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      userApi.middleware,
      categoryApi.middleware,
      productApi.middleware,
      orderApi.middleware, // <-- add orderApi middleware
      profileApi.middleware, // <-- add profileApi middleware
      paymentApi.middleware // <-- add paymentApi middleware
    ),
});

setupListeners(store.dispatch);