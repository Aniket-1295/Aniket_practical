import mongoose, { model, Schema, Types } from "mongoose";



const bookingSchema = new Schema({
    roomId: {
        type: Schema.Types.ObjectId, 
        ref: 'Room',                
        required: true
    },
    userEmail: {
        type: String
    },
    startTime: {
        type: Date,
        required: true,
    },
    endTime: {
        type: Date,
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
  timestamps: true 
});


export const Booking = model('Booking', bookingSchema); 
