import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Rooms from '../models/room.model';

dotenv.config()
const seedRooms = async () => {
  const dbUri = process.env.MONGODB_URI;

  if (!dbUri) {
    console.error('Error: MONGO_URI is missing from environment variables.');
    process.exit(1);
  }

  try {
   
    await mongoose.connect(dbUri);
    console.log('Connected to MongoDB for seeding...');

    
    await Rooms.deleteMany({});
    console.log('Cleaned existing rooms collection.');

    
    const roomsToCreate = [
      { name: 'blue', isDeleted: false, isOccupied: false },
      { name: 'red', isDeleted: false, isOccupied: false },
      { name: 'yellow', isDeleted: false, isOccupied: false },
    ];

   
    const createdRooms = await Rooms.insertMany(roomsToCreate);
    console.log('Successfully seeded 3 rooms:');

    
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB safely.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed with error:', error);
    process.exit(1);
  }
};

seedRooms();
