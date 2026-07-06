
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchExistingBookings } from '../features/bookingsSlice';
import type { Booking } from '../types/apiResponse.types'; 
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Skeleton, 
  Alert, 
  AlertTitle,
  Stack 
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EmailIcon from '@mui/icons-material/Email';


interface RootState {
  bookings: {
    items: Booking[]; 
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
  };
}

export default function BookingsList() {
  const dispatch = useDispatch<any>();
  
  const bookings = useSelector((state: RootState) => state.bookings.items);
  const status = useSelector((state: RootState) => state.bookings.status);
  const error = useSelector((state: RootState) => state.bookings.error);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchExistingBookings());
    }
  }, [status, dispatch]);

  
  const formatDateTime = (isoString: string) => {
    return new Date(isoString).toLocaleString([], {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

 
  if (status === 'loading') {
    return (
      <Box sx={{ mt: 4 }}>
        <Skeleton variant="text" width={250} height={40} sx={{ mb: 3 }} />
        <Grid container spacing={3}>
          {[1, 2, 3].map((num) => (
            <Grid item xs={12} sm={6} md={4} key={num}>
              <Card variant="outlined">
                <CardContent>
                  <Skeleton variant="rectangular" height={24} width="70%" sx={{ mb: 1.5 }} />
                  <Skeleton variant="rectangular" height={16} width="90%" sx={{ mb: 1 }} />
                  <Skeleton variant="rectangular" height={16} width="50%" />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

 
  if (status === 'failed') {
    return (
      <Box sx={{ mt: 4 }}>
        <Alert severity="error">
          <AlertTitle>Error Loading Records</AlertTitle>
          {error || "An unexpected error occurred while compiling your booking records."}
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 4, textAlign: 'left' }}>
      <Typography 
        variant="h5" 
        component="h2" 
        gutterBottom 
        sx={{ fontWeight: 600, mb: 3 }}
      >
        Existing Bookings
      </Typography>

      {bookings.length === 0 ? (
        <Alert severity="info">No reservations found at this time.</Alert>
      ) : (
        <Grid container spacing={3}>
          {bookings.map((booking) => (
            <Grid item xs={12} sm={6} md={4} key={booking.id}>
              <Card 
                variant="outlined" 
                sx={{ 
                  height: '100%', 
                  transition: 'transform 0.2s, box-shadow 0.2s', 
                  '&:hover': { 
                    transform: 'translateY(-4px)', 
                    boxShadow: 3 
                  } 
                }}
              >
                <CardContent>
                 
                  <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 1.5 }} noWrap>
                    {booking.roomId?.name || "Unknown Room"}
                  </Typography>

                  <Stack spacing={1.5}>
                    
                    {booking.userEmail && (
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary' }}>
                        <EmailIcon fontSize="small" />
                        <Typography variant="body2" noWrap>
                          {booking.userEmail}
                        </Typography>
                      </Stack>
                    )}

                   
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary' }}>
                      <CalendarTodayIcon fontSize="small" />
                      <Typography variant="body2">
                        <strong>Starts:</strong> {formatDateTime(booking.startTime)}
                      </Typography>
                    </Stack>

                    
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary' }}>
                      <AccessTimeIcon fontSize="small" />
                      <Typography variant="body2">
                        <strong>Ends:</strong> {formatDateTime(booking.endTime)}
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
