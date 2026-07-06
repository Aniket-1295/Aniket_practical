import express from 'express'
import { createBooking, getExistingRoomBookings } from '../controllers/booking.controller.js';
import { validateRequest } from '../middleware/validate.middleware.js';
import { createBookingSchema, getExistingRoomBookingsSchema, getRoomsQuerySchema } from '../validations/booking.validations.js';

const router = express.Router();

router.get('/list',validateRequest(getExistingRoomBookingsSchema),getExistingRoomBookings);
router.post('/create',validateRequest(createBookingSchema),createBooking);


export default router;