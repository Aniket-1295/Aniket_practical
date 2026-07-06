
import express from 'express'
import roomRouter from './room.routes.js';
import bookingRouter from './booking.routes.js';
const router = express.Router();

router.use('/booking',bookingRouter);
router.use('/rooms',roomRouter);


export default router;