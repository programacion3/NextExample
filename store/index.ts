import { configureStore } from "@reduxjs/toolkit";
import { bancosApi } from "./features/bancoSlice";
import { itemsApi } from "./features/itemSlice";
import counterReducer from "@/store/features/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    [bancosApi.reducerPath]: bancosApi.reducer,
    [itemsApi.reducerPath]: itemsApi.reducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
    .concat(bancosApi.middleware)
    .concat(itemsApi.middleware)
  ,
 

});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
