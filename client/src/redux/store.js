import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import profileReducer from './profileSlice';
import educationReducer from './educationSlice';
import projectReducer from './projectSlice';
import experienceReducer from './experienceSlice';
import extraDetailsReducer from './extraDetailsSlice';
import userReducer from './userSlice';

// Persist config
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['user', 'profileDetails', 'educationDetails', 'projectDetails', 'experienceDetails', 'extraDetails'],
};

// Combine all slices
const rootReducer = combineReducers({
  profileDetails: profileReducer,
  educationDetails: educationReducer,
  projectDetails: projectReducer,
  experienceDetails: experienceReducer,
  extraDetails: extraDetailsReducer,
  user: userReducer,
});

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Needed for redux-persist
    }),
});

export const persistor = persistStore(store);
