import { Routes , Route } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import PageNotFound from './pages/PageNotFound'
import Header from './components/Header'
import Footer from './components/Footer'
import Register from './pages/Register'
import Login from './pages/Login'
import HabitTracker from './pages/HabitTracker'
import HabitDetails from './pages/HabitDetails'



function App() {
  

  return (
    <>
    {/* <Header/> */}
     <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/habit' element={<HabitTracker/>}/>
        <Route path='/habit-details' element={<HabitDetails/>}/>
        <Route path="*" element={<PageNotFound />} />
    </Routes>
    {/* <Footer/> */}
    </>
  )
}

export default App
