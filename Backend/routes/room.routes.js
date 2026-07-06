
import express from 'express'
import { getRoomsList } from '../controllers/rooms.controller.js';
import { getRoomsQuerySchema } from '../validations/booking.validations.js';
import { validateRequest } from '../middleware/validate.middleware.js';

const router = express.Router();

router.get('/list',validateRequest(getRoomsQuerySchema),getRoomsList);


export default router;