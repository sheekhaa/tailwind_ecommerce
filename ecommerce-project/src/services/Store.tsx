import { configureStore } from "@reduxjs/toolkit";
import { productService } from "./ProductServiceApi";
import { SignupService } from "./SignupService";
import { LoginService } from "./LoginService";

const store = configureStore({
  reducer: {
    [productService.reducerPath]: productService.reducer,
    [LoginService.reducerPath]: LoginService.reducer,
    [SignupService.reducerPath]: SignupService.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productService.middleware, LoginService.middleware, SignupService.middleware),
})
export default store;
