import Rooms from "../models/room.model.js";

export const getRoomsList = async (req, res, next) => {
    try {
       
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

       
        const filter = { isDeleted: false };

      
        if (req.query.name) {
            filter.name = { $regex: req.query.name, $options: 'i' };
        }

        if (req.query.isOccupied !== undefined) {
            filter.isOccupied = req.query.isOccupied === 'true';
        }

        
        const [rooms, totalRoomsCount] = await Promise.all([
            Rooms.find(filter)
                .sort({ name: 1 }) 
                .skip(skip)
                .limit(limit)
                .lean(),            
            Rooms.countDocuments(filter)
        ]);

        
        const totalPages = Math.ceil(totalRoomsCount / limit);

        
        return res.status(200).json({
            message: 'Get rooms list successfully',
            rooms: rooms,
            metaData: {
                pagination: {
                    totalPages: totalPages || 1,
                    page: page,
                    limit: limit,
                    total: totalRoomsCount
                }
            }
        });

    } catch (error) {
        console.log('error while getRoomsList', error);
        next(error); 
    }
};
