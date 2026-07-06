export interface FetchBookingsResponse {
  message: string;
  bookings: Booking[];
  metaData: {
    pagination: {
      totalPages: number;
      page: number;
      limit: number;
      total: number;
    };
  };
}

export interface IRoomPopulated {
  id: string;
  name: string;
  isOccupied: boolean;
}

export interface Booking {
  id: string;
  roomId: IRoomPopulated;
  userEmail?: string;
  startTime: string;  
  endTime: string;    
  isDeleted: boolean;
  createdAt: string;  
  updatedAt: string;  
}

export interface RoomItem {
  id: string;
  name: string;
  isOccupied: boolean;
}