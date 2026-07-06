import { Booking } from "../models/booking.model.js";
import Rooms from "../models/room.model.js";

const getExistingRoomBookings = async (req, res, next) => {
    try {
        
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

       
        const filter = { isDeleted: false };
        
        if (req.query.userEmail) {
            filter.userEmail = req.query.userEmail;
        }
        if (req.query.roomId) {
            filter.roomId = req.query.roomId;
        }

       
        const [bookings, totalBookingsCount] = await Promise.all([
            Booking.find(filter)
                .populate('roomId', 'name isOccupied') 
                .sort({ startTime: -1 })
                .skip(skip)
                .limit(limit)
                .lean(), 
            Booking.countDocuments(filter)
        ]);

       
        const formattedBookings = bookings.map((booking) => {
           
            const { _id, __v, roomId, ...rest } = booking;

           
            let formattedRoom = null;
            if (roomId && typeof roomId === 'object') {
                const { _id: roomIdAttr, __v: roomV, ...roomRest } = roomId;
                formattedRoom = {
                    id: roomIdAttr,
                    ...roomRest
                };
            } else {
                formattedRoom = roomId; 
            }

            return {
                id: _id,            
                roomId: formattedRoom, 
                ...rest,           
            };
        });

     
        const totalPages = Math.ceil(totalBookingsCount / limit);

       
        res.status(200).json({
            message: 'Get existing bookings successfully',
            bookings: formattedBookings, 
            metaData: {
                pagination: {
                    totalPages: totalPages || 1,
                    page: page,
                    limit: limit,
                    total: totalBookingsCount
                }
            }
        });
    } catch (error) {
        next(error); 
    }
};

const createBooking = async (req, res, next) => {
    try {
        const { roomId, userEmail, startTime, endTime } = req.body;
        
        const start = new Date(startTime);
        const end = new Date(endTime);

       
        if (start >= end) {
            return res.status(400).json({ message: 'startTime must be before endTime.' });
        }

      
        const room = await Rooms.findOne({ _id: roomId, isDeleted: false });
        if (!room) {
            return next(new Error('Room not found or has been deleted.'));
        }

        
        const overlappingBooking = await Booking.findOne({
            roomId,
            isDeleted: false,
            $or: [
                { startTime: { $lt: end }, endTime: { $gt: start } }
            ]
        });

        if (overlappingBooking) {
            return next(new Error('This room is already booked during the selected time period.'));
        }

        
        const newBooking = await Booking.create({
            roomId,
            userEmail,
            startTime: start,
            endTime: end
        });

     
        room.isOccupied = true;
        await room.save();

       
        return res.status(201).json({
            message: 'Room booked successfully',
            booking: newBooking
        });

    } catch (error) {
      
        next(error); 
    }
};

export {
    getExistingRoomBookings,
    createBooking
};
