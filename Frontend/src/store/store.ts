import { configureStore } from '@reduxjs/toolkit';
import bookingsReducer from '../features/bookingsSlice'
import roomReducer from '../features/roomsSlice';

export const store = configureStore({
  reducer: {
     bookings:bookingsReducer,
     rooms:roomReducer
  },
});
