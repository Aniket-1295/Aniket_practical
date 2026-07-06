import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';
import type { RoomItem } from '../types/apiResponse.types';



interface RoomsState {
  list: RoomItem[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: RoomsState = {
  list: [],
  status: 'idle',
};

export const fetchRoomsList = createAsyncThunk<RoomItem[], void, { rejectValue: string }>(
  'rooms/fetchRoomsList',
  async (_, { rejectWithValue }) => {
    try {
      
      const response = await api.get<{ rooms: RoomItem[] }>('/rooms/list');
      return response.data.rooms;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load rooms');
    }
  }
);

export const roomsSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRoomsList.pending, (state) => { 
        state.status = 'loading'; 
      })
      .addCase(fetchRoomsList.fulfilled, (state, action) => {
        state.status = 'succeeded';
       
        state.list = action.payload; 
      })
      .addCase(fetchRoomsList.rejected, (state) => { 
        state.status = 'failed'; 
      });
  },
});

export default roomsSlice.reducer;
