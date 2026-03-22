import { createSlice } from '@reduxjs/toolkit';
import { loadLogs, saveLogs } from '../utils/storage';

const logsSlice = createSlice({
    name: 'logs',
    initialState: {
        entries: loadLogs(),
    },
    reducers: {
        addOrUpdateLog(state, action) {
            const entry = action.payload;
            const idx = state.entries.findIndex((l) => l.date === entry.date);
            if (idx >= 0) {
                state.entries[idx] = entry;
            } else {
                state.entries.unshift(entry);
            }
            saveLogs(state.entries);
        },
        updateLogAiAnalysis(state, action) {
            const { date, analysis } = action.payload;
            const idx = state.entries.findIndex((l) => l.date === date);
            if (idx >= 0) {
                state.entries[idx].aiAnalysis = analysis;
                saveLogs(state.entries);
            }
        },
        setLogs(state, action) {
            state.entries = action.payload;
            saveLogs(state.entries);
        },
        clearLogs(state) {
            state.entries = [];
            saveLogs([]);
        },
    },
});

export const { addOrUpdateLog, updateLogAiAnalysis, setLogs, clearLogs } = logsSlice.actions;
export default logsSlice.reducer;
