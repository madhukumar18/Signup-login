
import { Route, Routes } from 'react-router'
import './App.css'
import Login from './pages/auth/Login/Login'
import Signup from './pages/auth/Signup/Signup'
import Dashboard from './pages/dashboard/Dashboard'
import Header from './pages/header/Header'

function App() {


  return (
    <>
      <h1 className='text-center text-3xl font-bold '>React application</h1>
      <Header />



      <Routes>
        <Route path='/login' element={<Login />} ></Route>
         <Route path='/sign-up' element={<Signup />} ></Route>
          <Route path='/dashboard' element={<Dashboard />} ></Route>

      </Routes>


    </>
  )
}

export default App
