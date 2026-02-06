import { configureStore } from "@reduxjs/toolkit";
import birthdayReducer from "../features/birthday/birthdaySlice";

export const store = configureStore({
    reducer: {
        birthday: birthdayReducer,
    },
});