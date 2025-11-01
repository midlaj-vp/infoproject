import logo from './logo.svg';
import './App.css';
import { Route, Router, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import About from './pages/About';
import Contact from './pages/Contact';
import Signup from './pages/singup';
import Login from './pages/login';
import Terms from './pages/terms_of_use';
import Privacy from './pages/PrivacyPolicy';
import Images from './pages/Images';
import Live from './pages/LiveCam';
import Navbar from './Components/Navbar';

function App() {
  return (
   
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/terms' element={<Terms/>}/>
        <Route path='/privacy' element={<Privacy/>}/>
        <Route path='/images' element={<Images/>}/>
        <Route path='/livecam' element={<Live/>}/>
        <Route path='/navbar' element={<Navbar/>}/>

      </Routes>

   

  );
}

export default App;

