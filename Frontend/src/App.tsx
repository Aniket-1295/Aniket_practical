
import MainLayout from './components/Layout'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Head'
import { Container, CssBaseline } from '@mui/material'
import BookingsList from './components/List'

function App() {
  return (
    <>
      <CssBaseline /> 
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout>
                <Header />
                <Container maxWidth="lg" sx={{ pb: 5 }}>
                  <BookingsList />
                </Container>
              </MainLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
