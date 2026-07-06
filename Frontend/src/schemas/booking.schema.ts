import { z } from "zod";

export const bookingZodSchema = z.object({
  body: z.object({
    roomId: z
      .string({ message: "Room ID is required" }),
      
    userEmail: z
      .string()
      .email("Please enter a valid email address")
      .optional(),
      
    
    startTime: z.coerce.date({ message: "Start time is required and must be a valid date" }),
    
   
    endTime: z.coerce.date({ message: "End time is required and must be a valid date" }),
    
    isDeleted: z
      .boolean()
      .default(false),
  }),
});

export type BookingInput = z.infer<typeof bookingZodSchema>;
