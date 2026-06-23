import React, { Suspense } from "react";
const Dashboard = React.lazy(() => import("./pages/Dashboard"))
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import NotFound from './pages/NotFound';
import MainLayout from './layouts/MainLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Forgot from './pages/auth/Forgot';
import Loading from './components/Loading';
import Landing from './pages/LandingPage';
import "./assets/tailwind.css";
import { Route, Routes } from 'react-router-dom';
import Notes from "./pages/Notes";

function App() {
  return (
    <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<MainLayout/>}>
          <Route path='*' element={<NotFound />} />
          <Route path='/orders' element={<Orders/>}/>
          <Route path='/customers' element={<Customers/>}/>
          <Route path='/forgot' element={<Forgot/>}/>
          <Route path="/" element={<Dashboard />} />
          <Route path="/notes" element={<Notes />} />
          </Route>
          <Route path="/landing" element={<Landing/>} />
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
        </Routes>
        </Suspense>
  )
}

export default App
