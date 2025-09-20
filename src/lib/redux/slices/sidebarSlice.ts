import { SidebarState } from "@/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: SidebarState = {
  isSidebarOpen: true,
};

const sidebarSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    toggleSidebar: (state, action: PayloadAction<{ isOpen?: boolean }>) => {
      if (typeof action.payload.isOpen === "boolean") {
        state.isSidebarOpen = action.payload.isOpen;
      }
    },
  },
});

export const { toggleSidebar } = sidebarSlice.actions;

export default sidebarSlice.reducer;
