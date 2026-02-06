import { createSlice } from "@reduxjs/toolkit";
import data from "../../data";

const getLocalStorage = () => {
    let people = localStorage.getItem("birthday_list");
    if (people) {
        return JSON.parse(localStorage.getItem("birthday_list"));
    } else {
        return data;
    }
};

const initialState = {
    people: getLocalStorage(),
    isLoading: true,
};

const birthdaySlice = createSlice({
    name: "birthday",
    initialState,
    reducers: {
        clearList: (state) => {
            state.people = [];
            localStorage.setItem("birthday_list", JSON.stringify(state.people));
        },
        removePerson: (state, action) => {
            const personId = action.payload;
            state.people = state.people.filter((person) => person.id !== personId);
            localStorage.setItem("birthday_list", JSON.stringify(state.people));
        },
        resetList: (state) => {
            state.people = data;
            localStorage.setItem('birthday_list', JSON.stringify(data));
        },
    }
});

export const { clearList, removePerson, resetList } = birthdaySlice.actions;
export default birthdaySlice.reducer;