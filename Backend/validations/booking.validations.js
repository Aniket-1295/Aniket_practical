import { z } from 'zod';

export const createBookingSchema = z.object({
  body: z.object({
    
    roomId: z.string({
      message: "Room ID is required",
    }).regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB Object ID format"),
    
    
    userEmail: z.string({
      message: "Email is required",
    }).email("Invalid email format"),
   
    startTime: z.string({
      message: "Start time is required",
    }).datetime({ message: "Start time must be a valid ISO datetime string" }),
    
    
    endTime: z.string({
      message: "End time is required",
    }).datetime({ message: "End time must be a valid ISO datetime string" }),
  }).refine((data) => {
    return new Date(data.startTime) < new Date(data.endTime);
  }, {
    message: "startTime must be chronologically before endTime",
    path: ["endTime"], 
  }),
});



export const getRoomsQuerySchema = z.object({
  query: z.object({
    page: z.string().optional().transform((val) => val ? parseInt(val, 10) : undefined),
    limit: z.string().optional().transform((val) => val ? parseInt(val, 10) : undefined),
    name: z.string().optional(),
    isOccupied: z.enum(['true', 'false']).optional(),
  }),
});


export const getExistingRoomBookingsSchema = z.object({
  query: z.object({
 
    page: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : 1))
      .pipe(z.number().int().positive("Page must be a positive integer")),

    
    limit: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : 10))
      .pipe(z.number().int().positive("Limit must be a positive integer")),

   
    roomId: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB Object ID format")
      .optional(),

    
    userEmail: z
      .string()
      .email("Invalid email format")
      .optional(),
  }),
});
