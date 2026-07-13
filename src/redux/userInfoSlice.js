import { createSlice } from "@reduxjs/toolkit";

const userInfoSlice = createSlice({
  name: "userInfo",
  initialState: {
    userInfo: null,
    isLoading: true,
  },
  reducers: {
    setUserInfo: (state, action) => {
      const userInfo = action.payload;
      state.userInfo = userInfo;
      state.isLoading = false;
    },
  },
});

export const { setUserInfo } = userInfoSlice.actions;
export default userInfoSlice.reducer;
