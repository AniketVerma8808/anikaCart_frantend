import { createSlice } from "@reduxjs/toolkit";
import { CATEGORY_DATA } from "../../utils/constants";

const categorySlice = createSlice({
  name: "category",
  initialState: {
    items: CATEGORY_DATA,
    loading: false,
  },
  reducers: {},
});

export default categorySlice.reducer;
