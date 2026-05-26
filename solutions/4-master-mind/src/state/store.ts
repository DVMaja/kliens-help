import { configureStore } from "@reduxjs/toolkit";
import masterMindReducer from "./masterMindSlice";

export const store = configureStore({
  reducer: {
    masterMind: masterMindReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
