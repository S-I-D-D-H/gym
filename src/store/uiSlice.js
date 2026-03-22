import { createSlice } from '@reduxjs/toolkit';

let toastTimer = null;

const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        toastMessage: '',
        toastVisible: false,
    },
    reducers: {
        _showToast(state, action) {
            state.toastMessage = action.payload;
            state.toastVisible = true;
        },
        hideToast(state) {
            state.toastVisible = false;
        },
    },
});

export const { _showToast, hideToast } = uiSlice.actions;

// Thunk — auto-hides after 2600ms
export function showToast(message) {
    return (dispatch) => {
        if (toastTimer) clearTimeout(toastTimer);
        dispatch(_showToast(message));
        toastTimer = setTimeout(() => dispatch(hideToast()), 2600);
    };
}

export default uiSlice.reducer;
