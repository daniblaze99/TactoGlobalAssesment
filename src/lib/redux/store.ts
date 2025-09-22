import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; 
import sidebarReducer from "./slices/sidebarSlice";

// 1. Define the persistConfig object
const persistConfig = {
  key: "root", // The key to use for storage
  storage,    // The storage engine (e.g., localStorage)
};

const rootReducer = combineReducers({
  sidebar: sidebarReducer,
});

// 2. Create the persisted reducer by wrapping your rootReducer
const persistedRootReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedRootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// 3. Create the persistor object from the store
export const persistor = persistStore(store);

// Export types for Redux hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;