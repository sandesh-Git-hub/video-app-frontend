import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  movies: [],
};

export const favouritesMovieSlice = createSlice({
  name: "favouriteMovies",
  initialState,
  reducers: {
    addFavouriteMovies: (state, action) => {
      const contentId = action.payload;
      state.movies.push(contentId);
    },
    removeFavouriteMovies: (state, action) => {
      const contentId = action.payload;
      const contentIndex = state.movies.indexOf(contentId);
      if (contentIndex !== -1) {
        state.movies.splice(contentIndex, 1);
      }
    },
  },
});

export const { addFavouriteMovies, removeFavouriteMovies } =
  favouritesMovieSlice.actions;

export default favouritesMovieSlice.reducer;
