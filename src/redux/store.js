import { configureStore } from "@reduxjs/toolkit";
import favouriteMoviesReducer from "./favouriteMoviesSlice";
import userInfoReducer from "./userInfoSlice";

const loadState = () => {
  try {
    const serializedState = localStorage.getItem("videoAppState");
    return serializedState ? JSON.parse(serializedState) : undefined;
  } catch (error) {
    console.error("Failed to load state from localStorage", error);
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("videoAppState", serializedState);
  } catch (error) {
    console.error("Failed to save state to localStorage", error);
  }
};

export const store = configureStore({
  reducer: {
    favouriteMovies: favouriteMoviesReducer,
    userAuthInfo: userInfoReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  saveState({
    favouriteMovies: store.getState().favouriteMovies,
  });
});
