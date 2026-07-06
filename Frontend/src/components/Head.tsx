// src/components/Navbar.tsx
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';


import BookingForm from './Form'; 

export default function Header() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const handleOpenModal = () => {
    setModalOpen(true);
    setMobileOpen(false); // Close mobile drawer if open
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', p: 2 }}>
      <Typography variant="h6" sx={{ my: 2, fontWeight: 700 }}>
        Co-Working
      </Typography>
      <List>
        <ListItem disablePadding>
          <ListItemButton 
            onClick={handleOpenModal} 
            sx={{ textAlign: 'center', backgroundColor: 'primary.main', color: 'white', borderRadius: 1 }}
          >
            <ListItemText primary="Book Room" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          
          <Typography variant="h6" component="div" sx={{ fontWeight: 700, letterSpacing: '.1rem' }}>
            Co-Working
          </Typography>

          {/* Desktop Button */}
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <Button variant="contained" color="primary" onClick={handleOpenModal} disableElevation>
              Book Room
            </Button>
          </Box>

         
          <IconButton color="inherit" aria-label="open drawer" edge="start" onClick={handleDrawerToggle} sx={{ display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>

        </Toolbar>
      </AppBar>

      
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
        }}
      >
        {drawer}
      </Drawer>

     
      <Dialog 
        open={modalOpen} 
        onClose={handleCloseModal}
        maxWidth="sm" 
        fullWidth     
      >
        <DialogContent sx={{ p: 0 }}> 
         
          <BookingForm onSuccess={handleCloseModal} />
        </DialogContent>
      </Dialog>
    </Box>
  );
}
