import { configureStore } from '@reduxjs/toolkit';
import logsReducer from './logsSlice';
import uiReducer from './uiSlice';

const store = configureStore({
    reducer: {
        logs: logsReducer,
        ui: uiReducer,
    },
});

export default store;
