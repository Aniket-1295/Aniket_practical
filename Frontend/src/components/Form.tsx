import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSelector, useDispatch } from "react-redux";
import { fetchRoomsList } from "../features/roomsSlice";
import { createBookRoom } from "../features/bookingsSlice";
import toast, { Toaster } from "react-hot-toast";
import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  Paper,
  MenuItem,
} from "@mui/material";
import { bookingZodSchema, type BookingInput } from "../schemas/booking.schema";

interface RootState {
  rooms: {
    list: Array<{ id: string; name: string }>;
    status: "idle" | "loading" | "succeeded" | "failed";
  };
}

export default function BookingForm() {
  const dispatch = useDispatch<any>();
  const { list: rooms, status: roomsStatus } = useSelector(
    (state: RootState) => state.rooms,
  );

  
  useEffect(() => {
    if (roomsStatus === "idle" || roomsStatus === "failed") {
      dispatch(fetchRoomsList());
    }
  }, [roomsStatus, dispatch]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingZodSchema),
    defaultValues: {
      body: {
         roomId: rooms[0]?.id || rooms[0]?.id || "",
        userEmail: "",
        startTime: "" as unknown as Date,
        endTime: "" as unknown as Date,
        isDeleted: false,
      },
    },
  });

  const onSubmit = async (data: BookingInput) => {
    const resultAction = await dispatch(createBookRoom(data.body));

    if (createBookRoom.fulfilled.match(resultAction)) {
      toast.success("Booking confirmed successfully!");
      reset();
    } else if (createBookRoom.rejected.match(resultAction)) {
      toast.error(
        resultAction.payload || "An unexpected reservation error occurred.",
      );
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 4, p: 2 }}>
      <Toaster position="top-right" reverseOrder={false} />

      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography
          variant="h5"
          component="h2"
          gutterBottom
          sx={{ fontWeight: 600, mb: 3 }}
        >
          Book a Co-Working Room
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Stack spacing={3}>
            
          
            <Controller
              name="body.roomId"
              control={control}
              render={({ field: { onChange, value, ref } }) => (
                <TextField
                  select
                  inputRef={ref}
                  label="Select Room"
                  variant="outlined"
                  fullWidth
                  value={value || ""}
                  onChange={onChange}
                  error={!!errors.body?.roomId}
                  helperText={errors.body?.roomId?.message}
                >
                  {roomsStatus === "loading" && (
                    <MenuItem value="" disabled>
                      Loading rooms...
                    </MenuItem>
                  )}

                  {roomsStatus === "succeeded" &&
                    rooms.map((room: any) => (
                      <MenuItem
                        key={room.id || room._id}
                        value={room.id || room._id}
                      >
                        {room.name}
                      </MenuItem>
                    ))}

                  {roomsStatus === "succeeded" && rooms.length === 0 && (
                    <MenuItem value="" disabled>
                      No available rooms found
                    </MenuItem>
                  )}
                </TextField>
              )}
            />

          
            <Controller
              name="body.userEmail"
              control={control}
              render={({ field: { onChange, value, ref } }) => (
                <TextField
                  label="Email Address (Optional)"
                  type="email"
                  variant="outlined"
                  fullWidth
                  inputRef={ref}
                  value={value || ""}
                  onChange={onChange}
                  error={!!errors.body?.userEmail}
                  helperText={errors.body?.userEmail?.message}
                />
              )}
            />

           
            <Controller
              name="body.startTime"
              control={control}
              render={({ field: { onChange, value, ref } }) => (
                <TextField
                  label="Start Time"
                  type="datetime-local"
                  variant="outlined"
                  fullWidth
                  inputRef={ref}
                  value={value || ""}
                  onChange={onChange}
                  slotProps={{ inputLabel: { shrink: true } }}
                  error={!!errors.body?.startTime}
                  helperText={errors.body?.startTime?.message}
                />
              )}
            />

         
            <Controller
              name="body.endTime"
              control={control}
              render={({ field: { onChange, value, ref } }) => (
                <TextField
                  label="End Time"
                  type="datetime-local"
                  variant="outlined"
                  fullWidth
                  inputRef={ref}
                  value={value || ""}
                  onChange={onChange}
                  slotProps={{ inputLabel: { shrink: true } }}
                  error={!!errors.body?.endTime}
                  helperText={errors.body?.endTime?.message}
                />
              )}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              disabled={isSubmitting || roomsStatus === "loading"}
              sx={{ py: 1.5, fontWeight: 600 }}
            >
              {isSubmitting ? "Processing..." : "Confirm Booking"}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
