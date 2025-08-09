// redux/store.ts

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';

// For web, import redux-persist's storage which uses localStorage
import storage from 'redux-persist/lib/storage'; 

import { Platform } from 'react-native'; // To detect platform

import authReducer from './slices/authSlice';
import devicesReducer from './slices/devicesSlice';
import settingsReducer from './slices/settingsSlice';

// Use AsyncStorage on native platforms, otherwise web storage
const persistStorage = Platform.OS === 'web' ? storage : AsyncStorage;

const persistConfig = {
  key: 'root',
  storage: persistStorage,
  whitelist: ['devices'], 
};

const rootReducer = combineReducers({
  auth: authReducer,
  devices: devicesReducer,
  settings: settingsReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
