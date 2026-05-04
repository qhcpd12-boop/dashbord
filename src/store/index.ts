import { configureStore, combineReducers } from '@reduxjs/toolkit';
import settingsReducer from './settingsSlice';
import { persistReducer, persistStore } from 'redux-persist';
import storage from './storage';

const rootReducer = combineReducers({
  settings: settingsReducer,
});

const persistConfig = {
  key: 'root',
  storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
