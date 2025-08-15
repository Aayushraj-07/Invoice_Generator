import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type LineItem = { name: string; qty: number; rate: number };
type State = { items: LineItem[] };

const initialState: State = { items: [{ name: '', qty: 1, rate: 0 }] };

const slice = createSlice({
  name: 'invoice',
  initialState,
  reducers: {
    setItem(state, action: PayloadAction<{ index: number; item: LineItem }>) {
      state.items[action.payload.index] = action.payload.item;
    },
    addItem(state) {
      state.items.push({ name: '', qty: 1, rate: 0 });
    },
    removeItem(state, action: PayloadAction<number>) {
      state.items.splice(action.payload, 1);
    },
    reset(state) {
      state.items = initialState.items;
    },
  },
});

export const { setItem, addItem, removeItem, reset } = slice.actions;
export default slice.reducer;
