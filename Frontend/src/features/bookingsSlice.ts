import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';
import type { Booking, FetchBookingsResponse } from '../types/apiResponse.types';
import type { BookingInput } from '../schemas/booking.schema';


export const fetchExistingBookings = createAsyncThunk<
  FetchBookingsResponse,   
  void,                    
  { rejectValue: string }  
>(
  'bookings/fetchExistingBookings',
  async (_, { rejectWithValue }) => {
    try {
     
      const response = await api.get<FetchBookingsResponse>('/booking/list');
      
      return response.data; 
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch bookings';
      return rejectWithValue(errorMessage);
    }
  }
);

export const createBookRoom = createAsyncThunk<Booking, BookingInput['body'], { rejectValue: string }>(
  'bookings/createBookRoom',
  async (bookingData, { rejectWithValue }) => {
    try {
      const response = await api.post<{ booking: Booking }>('/booking/create', bookingData);
      return response.data.booking;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create booking');
    }
  }
);


interface BookingsState {
  items: Booking[];
  pagination: FetchBookingsResponse['metaData']['pagination'] | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: BookingsState = {
  items: [],
  pagination: null, 
  status: 'idle', 
  error: null,
};

export const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchExistingBookings.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchExistingBookings.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.bookings;         
        state.pagination = action.payload.metaData.pagination; 
      })
      .addCase(fetchExistingBookings.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'An unknown error occurred'; 
      });
  },
});

export default bookingsSlice.reducer;
