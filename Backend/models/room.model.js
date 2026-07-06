import { model, Schema, Types } from "mongoose";



const roomSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
    },
    isOccupied: {
        type: Boolean,
        default: false
    }
}, {
  timestamps: true 
});

const Rooms = model('Room', roomSchema); 

export default Rooms;
